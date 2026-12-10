# Guia da API Headless

> Execute o SmartReports 100% sem interface usando execução única de presets, webhooks assíncronos e polling, receitas personalizadas e tratamento completo de erros.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/headless-api-guide/

Você pode automatizar o **SmartReports** 100% a partir do seu backend, fila de workers ou pipeline de CI sem precisar abrir a interface web do Smart-Agent. Todas as operações são expostas via HTTPS tanto em `https://api.verifik.co` quanto em `https://ai.verifik.co`, usando caminhos `/v2/...` idênticos.

> **WARNING: Bearer JWT por cliente obrigatório**
Todas as requisições deste guia exigem o token da sua própria conta Verifik:

```text
Authorization: Bearer <VERIFIK_JWT>
```

Nunca exponha `VERIFIK_JWT` no navegador ou em código client-side. Requisições enviadas sem um Bearer JWT por cliente através de `https://ai.verifik.co` são rejeitadas por `smartReportAuthGuard` com `403 Forbidden`.

---

## Escolhendo um fluxo de trabalho

| Fluxo de trabalho | Endpoint de entrada | Limite de linhas | Ideal para |
| --- | --- | --- | --- |
| **1. Execução única de preset (Sync)** | `POST /v2/smart-reports/run` (`mode: "sync"`) | `1–5` linhas | Verificação imediata + PDF + Verification Score em uma única requisição HTTP (prazo limite de `90s` com fallback assíncrono automático). |
| **2. Execução assíncrona + Webhooks / Polling** | `POST /v2/smart-reports/run` (`mode: "async"`) | `1–500` linhas | Lotes com múltiplos registros (`> 5` linhas) ou fontes governamentais lentas orientados por webhooks `smart_batch_*` ou polling. |
| **3. Receita reutilizável personalizada** | `POST /v2/smart-batch-presets/{systemKey}/clone` ou `POST /v2/batch-configurations` + `/v2/smart-batches` | Até `20.000` linhas (`SMART_BATCH_MAX_ROWS`) | Identidade visual/layouts personalizados, seções geradas por IA, upload de arquivos CSV/XLSX/JSONL e geração de relatório por linha. |

---

## Fluxo 1: Execução única de preset (caminho mais rápido)

A forma mais rápida de integrar o SmartReports é executar um preset integrado da Verifik pelo seu `systemKey`. `POST /v2/smart-reports/run` clona ou reutiliza automaticamente a configuração do preset do seu cliente, valida as entradas obrigatórias, executa as etapas encadeadas de verificação no servidor, calcula o `verificationScore`, renderiza o PDF, envia e-mail opcionalmente aos destinatários e dispara webhooks.

### Etapa 1: Descobrir presets e entradas obrigatórias

Consulte `GET /v2/smart-batch-presets` (custo zero de créditos) para inspecionar presets disponíveis, contagem de etapas, disponibilidade e o `inputSchema` derivado:

```http
GET https://api.verifik.co/v2/smart-batch-presets?country=CO&category=citizen
Authorization: Bearer <VERIFIK_JWT>
```

Principais campos retornados por preset:

- `systemKey`: Identificador estável para enviar em `POST /v2/smart-reports/run` (por exemplo `"co.citizen.comprehensive"`).
- `available` e `unavailableFeatureCodes`: Confirma que todos os endpoints do preset estão disponíveis no ambiente.
- `inputSchema`:
  - `stepCount` e `estimatedCreditsPerRow`: Total de etapas de verificação e gasto estimado de créditos por linha de entrada.
  - `requiredFields` e `optionalFields`: Nomes exatos dos campos, tipos, enums, padrões e condições `requiredWhen`.
  - `jsonSchema` e `exampleInput`: JSON Schema pronto para uso e objeto de entrada de exemplo.

### Etapa 2: Executar de forma síncrona (`mode: "sync"`)

Envie `POST /v2/smart-reports/run` com `systemKey`, `inputs` e `mode: "sync"` (padrão ao enviar `1–5` linhas):

```json
{
  "systemKey": "co.citizen.comprehensive",
  "inputs": {
    "documentType": "CC",
    "documentNumber": "123456789"
  },
  "mode": "sync",
  "generatePdf": true,
  "includePdfBase64": false,
  "score": true,
  "emailTo": ["compliance@yourcompany.com"],
  "emailLanguage": "en",
  "externalRefId": "applicant-9841"
}
```

#### Execução síncrona e fallback automático para `202`

- **Limite de linhas**: A execução síncrona aceita no máximo **`5` linhas** (`MAX_SYNC_ROWS = 5`). Enviar mais de `5` linhas com `mode: "sync"` retorna `409 Conflict` (`sync_row_limit_exceeded`).
- **Prazo limite de execução de `90s`**: A execução síncrona aguarda até **`90` segundos** (`SYNC_DEADLINE_MS = 90000`) até que os registros externos respondam. Se alguma fonte externa ainda estiver em execução quando `90s` se esgotarem, a Verifik marca o relatório para finalização em segundo plano (`asyncFinalize: true`) e retorna perfeitamente **HTTP `202 Accepted`** (`mode: "async"`) com `pollUrl`, `downloadUrl` e `htmlUrl` — sua execução e o progresso já processado nunca são perdidos.
- **Incorporar bytes do PDF**: Defina `"includePdfBase64": true` para incluir `data.pdf.buffer` (bytes do PDF em base64) diretamente na resposta JSON `200 OK`. Deixe como `false` (padrão) para manter os payloads leves e buscar o PDF binário em `downloadUrl`.

### Etapa 3: Inspecionar a resposta `200 OK`

```json
{
  "data": {
    "mode": "sync",
    "report": {
      "_id": "6740a1b2c3d4e5f678901234",
      "name": "Colombia Citizen Comprehensive — 2026-11-24",
      "status": "sent",
      "smartBatch": "6740a1b2c3d4e5f678901111",
      "template": "6740a1b2c3d4e5f678902222",
      "pdfSize": 184320,
      "pdfEngine": "puppeteer",
      "externalRefId": "applicant-9841",
      "createdByChannel": "api",
      "verificationScoreSummary": {
        "score": 0.9625,
        "verdict": "approve",
        "coverage": 1,
        "profile": "cabify_driver"
      }
    },
    "batch": {
      "_id": "6740a1b2c3d4e5f678901111",
      "status": "completed",
      "totalRows": 1,
      "completedRows": 1,
      "failedRows": 0,
      "partialRows": 0,
      "creditsSpent": 6,
      "rows": [
        {
          "rowIndex": 0,
          "status": "completed",
          "inputData": {
            "documentType": "CC",
            "documentNumber": "123456789"
          },
          "results": {},
          "errors": []
        }
      ]
    },
    "verificationScore": {
      "version": "1.1.0",
      "profile": "cabify_driver",
      "score": 0.9625,
      "score100": 96,
      "decision": "approve",
      "coverage": 1
    },
    "pdf": {
      "size": 184320,
      "engine": "puppeteer",
      "generationDurationMs": 1420,
      "downloadUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/download",
      "htmlUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/html"
    },
    "email": {
      "success": true,
      "recipients": ["compliance@yourcompany.com"],
      "subject": "SmartReport: Colombia Citizen Comprehensive — 2026-11-24",
      "messageId": "<msg-123@verifik.co>"
    }
  }
}
```

---

## Fluxo 2: Execução headless assíncrona + Webhooks + Polling

Use `mode: "async"` sempre que enviar **mais de `5` linhas** (até **`500` linhas** por chamada `POST /v2/smart-reports/run`), ou sempre que preferir enfileiramento imediato com `202 Accepted` mesmo para `1–5` linhas.

### Etapa 1: Enfileirar com `mode: "async"`

Passe `mode: "async"`, uma substituição opcional de `webhookUrl` por execução, `externalRefId` para correlação e `emailTo` opcional:

```json
{
  "systemKey": "co.citizen.comprehensive",
  "inputs": [
    { "documentType": "CC", "documentNumber": "123456789" },
    { "documentType": "CC", "documentNumber": "987654321" }
  ],
  "mode": "async",
  "webhookUrl": "https://api.yourcompany.com/webhooks/verifik-reports",
  "externalRefId": "onboarding-batch-42",
  "emailTo": ["ops@yourcompany.com"],
  "emailLanguage": "en"
}
```

A Verifik retorna imediatamente **HTTP `202 Accepted`**:

```json
{
  "data": {
    "mode": "async",
    "report": {
      "_id": "6740a1b2c3d4e5f678909999",
      "status": "generating",
      "smartBatch": "6740a1b2c3d4e5f678908888",
      "externalRefId": "onboarding-batch-42",
      "webhookUrl": "https://api.yourcompany.com/webhooks/verifik-reports"
    },
    "batch": {
      "_id": "6740a1b2c3d4e5f678908888",
      "status": "processing",
      "totalRows": 2,
      "completedRows": 0,
      "failedRows": 0,
      "partialRows": 0
    },
    "pollUrl": "/v2/smart-reports/6740a1b2c3d4e5f678909999",
    "downloadUrl": "/v2/smart-reports/6740a1b2c3d4e5f678909999/download",
    "htmlUrl": "/v2/smart-reports/6740a1b2c3d4e5f678909999/html"
  }
}
```

### Etapa 2: Receber webhooks ou fazer polling de status

Assim que o `FeatureRunner` concluir o lote em segundo plano, a Verifik renderiza automaticamente o PDF, calcula o `verificationScore`, envia para `emailTo` (se fornecido) e entrega os eventos de webhook tipados:

- **Orientado a webhooks (recomendado)**: Escute `smart_batch_report_generated` (PDF pronto), `smart_batch_report_generation_failed`, `smart_batch_report_sent` e `smart_batch_report_delivery_failed` na sua `webhookUrl` (ou em `batchConfiguration.notification.webhookUrl`). Veja [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks) para consultar payloads exatos e regras de novas tentativas.
- **Fallback por polling**: Consulte `GET /v2/smart-reports/{id}` (a `pollUrl` retornada no `202`) até que `data.status` saia de `"generating"` (`"generated"`, `"sent"` ou `"failed"`).

### Etapa 3: Baixar PDF ou obter HTML + pontuação

- **Download de PDF binário**:

```http
GET https://api.verifik.co/v2/smart-reports/{id}/download
Authorization: Bearer <VERIFIK_JWT>
```

Retorna `application/pdf` com `Content-Disposition: attachment; filename="Consulta_1.pdf"`. Passe `?rowIndex=1` para renderizar e baixar uma linha específica de um lote com múltiplas linhas.

- **JSON estruturado de HTML + Verification Score (sem iniciar o Chromium)**:

```http
GET https://api.verifik.co/v2/smart-reports/{id}/html?rowIndex=0&preview=false&score=true
Authorization: Bearer <VERIFIK_JWT>
```

Retorna `{ data: { reportId, batchId, templateId, rowIndex, html, verificationScore, row } }`.

---

## Fluxo 3: Receita reutilizável personalizada

Quando você precisa de identidade visual própria, seções de layout personalizadas, cadeias de etapas editadas ou ingestão de planilhas acima de `500` linhas, gerencie explicitamente os recursos de configuração, template e lote.

### Etapa 1: Clonar um preset ou criar uma configuração

- **Clonar um preset (idempotente)**:

```http
POST https://api.verifik.co/v2/smart-batch-presets/{systemKey}/clone
Authorization: Bearer <VERIFIK_JWT>
```

Retorna `{ data: { batchConfiguration, template, reused } }`. Se o seu cliente já possuir um clone ativo para esse `systemKey` (sem etapas extras adicionadas pelo cliente além do preset), a Verifik o reutiliza e alinha (`reused: true`) em vez de duplicar configurações.

- **Ou criar uma configuração personalizada**:

```http
POST https://api.verifik.co/v2/batch-configurations
Authorization: Bearer <VERIFIK_JWT>
Content-Type: application/json
```

Especifique `name`, `country`, `steps[]` (`sequence` ordenada, `appFeature`, `parameterDefaults` opcionais, `queryMode`, `inputFieldMapping`), `mergeStrategy`, `preferredReportTemplate` e `notification` (`webhookUrl`, `emailOnCompletion`).

### Etapa 2: Inspecionar o esquema exato de entrada

Antes de montar cabeçalhos CSV ou enviar linhas, consulte:

```http
GET https://api.verifik.co/v2/batch-configurations/{id}/input-schema
Authorization: Bearer <VERIFIK_JWT>
```

Isso retorna os valores exatos de `requiredFields`, `optionalFields`, `estimatedCreditsPerRow`, `jsonSchema` e `exampleInput` resolvidos em todas as etapas habilitadas (excluindo campos já fornecidos via `parameterDefaults` ou encadeamentos de etapas `{{results.N.*}}`).

### Etapa 3: Pré-visualizar e personalizar o template de relatório

Templates pertencentes ao cliente (`type: "client"`) podem ser inspecionados, gerados, pré-visualizados sem custo de créditos e atualizados via API:

1. **Descobrir caminhos de dados disponíveis**: `POST /v2/smart-report-templates/introspect` com `{ "sampleData": { ... } }` retorna a paleta de campos planos e aninhados (`dot paths`) para vinculação no template.
2. **Gerar ou editar seções de layout com IA**: `POST /v2/smart-report-templates/generate-layout` com `{ "prompt": "...", "previewData": { ... }, "mode": "create" | "edit" | "append" }` gera `sections[]` (ou modifica uma única `selectedSection`).
3. **Renderizar pré-visualização rápida em HTML ao vivo**: `POST /v2/smart-report-templates/preview-html` renderiza um template não salvo + `sampleData` em memória sem abrir o Chromium nem persistir no MongoDB, retornando `{ data: { html, verificationScore } }`.
4. **Persistir atualizações**: `PUT /v2/smart-report-templates/{id}` salva `sections`, `reportTheme`, `logo`, `watermark`, `signature`, `security` (senha do PDF) ou `pdfEngine` no seu template de cliente.

> **NOTE: Templates de sistema integrados são somente leitura**
Tentar executar `PUT` ou `DELETE` em um template `"System"` integrado falha com `403 Forbidden` (`system_template_readonly`). Clone um preset primeiro (`POST /v2/smart-batch-presets/{systemKey}/clone`) ou crie um novo template (`POST /v2/smart-report-templates`).

### Etapa 4: Criar e executar lotes grandes (até `20.000` linhas)

Para lotes grandes além do limite de `500` linhas de `/v2/smart-reports/run`:

- **A partir de linhas JSON**: `POST /v2/smart-batches` com `{ "batchConfiguration": "", "name": "Monthly Onboarding", "rows": [ ... ] }` e, em seguida, inicie a execução com `POST /v2/smart-batches/{id}/start`.
- **A partir de arquivos CSV / XLSX / JSONL**: `POST /v2/smart-batches/from-file` analisa texto bruto ou data URLs em base64 no servidor e valida cada linha contra as dependências das etapas antes de gastar créditos (limite padrão `SMART_BATCH_MAX_ROWS = 20000` linhas):

```json
{
  "batchConfiguration": "6740a1b2c3d4e5f678901111",
  "name": "Q4 Driver Screening",
  "format": "csv",
  "autoStart": true,
  "content": "documentType,documentNumber\nCC,123456789\nCC,987654321"
}
```

### Etapa 5: Gerar, enviar por e-mail e baixar relatórios por linha

Quando o lote for concluído (`GET /v2/smart-batches/{id}/progress` ou webhook `smart_batch_batch_completed`):

1. Inspecione o modelo de dados composto do relatório de uma única linha: `GET /v2/smart-batches/{id}/rows/{rowIndex}/report`.
2. Crie um registro SmartReport vinculado ao seu template e lote: `POST /v2/smart-reports` com `{ "template": "", "smartBatch": "", "rowIndex": 0, "externalRefId": "row-0", "webhookUrl": "https://..." }`.
3. Renderize o PDF e o Verification Score: `POST /v2/smart-reports/{id}/generate` (aceita `rowIndex`, `engine`, `score`, `scoreProfile`).
4. Envie por e-mail uma linha ou até `50` linhas como anexos PDF separados: `POST /v2/smart-reports/{id}/send-email` (`{ "recipients": ["client@example.com"], "language": "en", "rowIndex": 0 }` ou `"sendAll": true`).
5. Baixe o PDF: `GET /v2/smart-reports/{id}/download` (com `?rowIndex=0` opcional).

---

## Exemplos completos de ponta a ponta

Os exemplos abaixo listam presets, executam `POST /v2/smart-reports/run`, tratam tanto respostas síncronas `200` quanto assíncronas `202` (fazendo polling em `GET /v2/smart-reports/{id}` até concluir), inspecionam `verificationScore` e baixam o PDF final.

#### Node.js

```javascript
import fs from 'node:fs/promises';

const BASE_URL = 'https://api.verifik.co';
const JWT = process.env.VERIFIK_JWT;

if (!JWT) {
  throw new Error('Set VERIFIK_JWT in your server environment');
}

const headers = {
  Authorization: `Bearer ${JWT}`,
  'Content-Type': 'application/json',
  Accept: 'application/json',
};

async function apiFetch(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { ...headers, ...(options.headers || {}) },
  });
  const payload = await res.json();
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} (${payload.code}): ${payload.message}`);
  }
  return { status: res.status, data: payload.data };
}

async function runHeadlessReport() {
  // 1. Descobrir presets e esquema de entrada obrigatório
  const { data: presets } = await apiFetch('/v2/smart-batch-presets?country=CO&category=citizen');
  const preset = presets.find((p) => p.systemKey === 'co.citizen.comprehensive' && p.available);
  if (!preset) throw new Error('Preset co.citizen.comprehensive is not available');

  console.log('Estimated credits/row:', preset.inputSchema.estimatedCreditsPerRow);
  console.log('Required fields:', preset.inputSchema.requiredFields.map((f) => f.field));

  // 2. Executar verificação + pontuação + geração de PDF em uma chamada
  const runRes = await apiFetch('/v2/smart-reports/run', {
    method: 'POST',
    body: JSON.stringify({
      systemKey: preset.systemKey,
      inputs: {
        documentType: 'CC',
        documentNumber: '123456789',
      },
      mode: 'sync',
      generatePdf: true,
      score: true,
      externalRefId: 'case-12345',
      // Substituição opcional de webhook por execução:
      // webhookUrl: 'https://api.yourcompany.com/webhooks/verifik-reports',
    }),
  });

  let report = runRes.data.report;
  const reportId = report._id;

  // 3. Se retornar 202 async (ou fallback >90s), fazer polling em GET /v2/smart-reports/{id}
  if (runRes.status === 202 || runRes.data.mode === 'async') {
    console.log('Queued async report, polling:', runRes.data.pollUrl);
    for (let attempt = 0; attempt < 30; attempt += 1) {
      await new Promise((resolve) => setTimeout(resolve, 4000));
      const polled = await apiFetch(`/v2/smart-reports/${reportId}`);
      report = polled.data;
      if (['generated', 'sent', 'failed'].includes(report.status)) break;
    }
    if (report.status === 'failed') {
      throw new Error(`Report failed: ${report.error?.message}`);
    }
  }

  console.log('Report ID:', reportId);
  console.log('Verification Score:', report.verificationScoreSummary);

  // 4. Baixar o binário do PDF renderizado
  const pdfRes = await fetch(`${BASE_URL}/v2/smart-reports/${reportId}/download`, {
    headers: { Authorization: `Bearer ${JWT}` },
  });
  if (!pdfRes.ok) throw new Error(`Download failed: HTTP ${pdfRes.status}`);

  const pdfBuffer = Buffer.from(await pdfRes.arrayBuffer());
  await fs.writeFile(`smart-report-${reportId}.pdf`, pdfBuffer);
  console.log(`Saved smart-report-${reportId}.pdf (${pdfBuffer.length} bytes)`);
}

runHeadlessReport().catch((err) => {
  console.error(err);
  process.exit(1);
});
```

#### Python

```python
import os
import time
import requests

BASE_URL = "https://api.verifik.co"
JWT = os.environ["VERIFIK_JWT"]

HEADERS = {
    "Authorization": f"Bearer {JWT}",
    "Content-Type": "application/json",
    "Accept": "application/json",
}

def run_headless_report() -> None:
    # 1. Descobrir presets e campos obrigatórios
    presets_resp = requests.get(
        f"{BASE_URL}/v2/smart-batch-presets",
        params={"country": "CO", "category": "citizen"},
        headers=HEADERS,
        timeout=30,
    )
    presets_resp.raise_for_status()
    presets = presets_resp.json()["data"]
    preset = next((p for p in presets if p["systemKey"] == "co.citizen.comprehensive" and p["available"]), None)
    if not preset:
        raise RuntimeError("Preset co.citizen.comprehensive is not available")

    print("Estimated credits/row:", preset["inputSchema"]["estimatedCreditsPerRow"])

    # 2. Executar relatório em modo headless
    run_resp = requests.post(
        f"{BASE_URL}/v2/smart-reports/run",
        headers=HEADERS,
        json={
            "systemKey": preset["systemKey"],
            "inputs": {
                "documentType": "CC",
                "documentNumber": "123456789",
            },
            "mode": "sync",
            "generatePdf": True,
            "score": True,
            "externalRefId": "case-12345",
        },
        timeout=120,
    )
    if run_resp.status_code >= 400:
        raise RuntimeError(f"Run error {run_resp.status_code}: {run_resp.text}")

    payload = run_resp.json()["data"]
    report = payload["report"]
    report_id = report["_id"]

    # 3. Fazer polling se retornar 202 Accepted (modo async ou fallback >90s)
    if run_resp.status_code == 202 or payload.get("mode") == "async":
        print("Polling async report:", payload["pollUrl"])
        for _ in range(30):
            time.sleep(4)
            poll_resp = requests.get(f"{BASE_URL}/v2/smart-reports/{report_id}", headers=HEADERS, timeout=30)
            poll_resp.raise_for_status()
            report = poll_resp.json()["data"]
            if report["status"] in ("generated", "sent", "failed"):
                break
        if report["status"] == "failed":
            raise RuntimeError(f"Report generation failed: {report.get('error')}")

    print("Report ID:", report_id)
    print("Verification Score Summary:", report.get("verificationScoreSummary"))

    # 4. Baixar o arquivo PDF
    pdf_resp = requests.get(
        f"{BASE_URL}/v2/smart-reports/{report_id}/download",
        headers={"Authorization": f"Bearer {JWT}"},
        timeout=60,
    )
    pdf_resp.raise_for_status()
    filename = f"smart-report-{report_id}.pdf"
    with open(filename, "wb") as f:
        f.write(pdf_resp.content)
    print(f"Saved {filename} ({len(pdf_resp.content)} bytes)")

if __name__ == "__main__":
    run_headless_report()
```

#### cURL

```bash
# 1) Listar presets e inspecionar campos obrigatórios
curl -sS "https://api.verifik.co/v2/smart-batch-presets?country=CO&category=citizen" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Accept: application/json"

# 2) Executar SmartReport em modo headless (síncrono para 1-5 linhas)
curl -sS -X POST "https://api.verifik.co/v2/smart-reports/run" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "systemKey": "co.citizen.comprehensive",
    "inputs": {
      "documentType": "CC",
      "documentNumber": "123456789"
    },
    "mode": "sync",
    "generatePdf": true,
    "score": true,
    "externalRefId": "case-12345"
  }'

# 3) Consultar status caso HTTP 202 (async) seja retornado
curl -sS "https://api.verifik.co/v2/smart-reports/<REPORT_ID>" \
  -H "Authorization: Bearer $VERIFIK_JWT"

# 4) Obter JSON estruturado de HTML + Verification Score
curl -sS "https://api.verifik.co/v2/smart-reports/<REPORT_ID>/html" \
  -H "Authorization: Bearer $VERIFIK_JWT"

# 5) Baixar binário do PDF
curl -sS -L "https://api.verifik.co/v2/smart-reports/<REPORT_ID>/download" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  --output smart-report.pdf

# 6) Enviar o PDF por e-mail aos destinatários
curl -sS -X POST "https://api.verifik.co/v2/smart-reports/<REPORT_ID>/send-email" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{"recipients":["client@example.com"],"language":"en"}'
```

---

## Guia de tratamento de erros

Os endpoints do SmartReports validam os esquemas de requisição com Joi antes da execução e aplicam propriedade de locatário e invariantes de tempo de execução durante o processamento. Os erros seguem o formato `{ "message": "...", "code": "..." }`.

### Tabela de referência de erros

| Status HTTP | `code` | `message` / Causa | Solução |
| --- | --- | --- | --- |
| `401` | `Unauthorized` | Cabeçalho `Authorization: Bearer ` ausente, expirado ou inválido. | Renove ou emita um JWT por cliente válido (`POST /v2/auth/...`). |
| `403` | `Forbidden` | Retornado por `smartReportAuthGuard` do Smart-Agent quando uma rota de SmartReports/Batch/Template/Preset é chamada sem um Bearer JWT por cliente (a execução compartilhada x402 é bloqueada). | Envie o seu próprio `Authorization: Bearer ` de cliente. |
| `403` | `Forbidden` | `system_template_readonly` — tentativa de `PUT`, `DELETE` ou escrita com `type: "System"` em um template de sistema integrado. | Clone um preset (`POST /v2/smart-batch-presets/{systemKey}/clone`) ou crie um template de cliente (`POST /v2/smart-report-templates`). |
| `404` | `NotFound` | `batch_configuration_not_found`, `preset_not_found`, `template_not_found`, `batch_not_found` ou `not_found`. | Verifique se o ID ou `systemKey` pertence à sua conta de cliente (ou é um preset/template `"System"` ativo). |
| `409` | `MissingParameter` | Falha na validação de esquema Joi (`systemKey`/`batchConfigurationId` ausente, `inputs`/`rows` ausente, `mode` inválido ou `> 500` linhas em `POST /v2/smart-reports/run`). | Ajuste a estrutura da requisição para corresponder ao esquema do endpoint. |
| `409` | `Conflict` | `client_context_required` — o token não possui contexto `clientId` de locatário. | Autentique-se com um JWT de conta de cliente Verifik. |
| `409` | `Conflict` | `sync_row_limit_exceeded` — `mode: "sync"` solicitado com `> 5` linhas. | Altere para `"mode": "async"` ou use `/v2/smart-batches`. |
| `409` | `Conflict` | `missing_required_inputs (<fields>)` — uma ou mais linhas de entrada omitem campos obrigatórios de `inputSchema.requiredFields`. | Inspecione `GET /v2/smart-batch-presets` ou `GET /v2/batch-configurations/{id}/input-schema` e forneça todos os campos obrigatórios. |
| `409` | `Conflict` | `endpoints_not_in_account <codes>` — uma ou mais etapas na configuração/preset não estão habilitadas na sua conta de cliente. | Habilite os códigos de recurso listados na sua conta de cliente Verifik ou remova-os da sua configuração personalizada. |
| `409` | `Conflict` | `send_all_limit` ou `no_pdf_attachments` em `POST /v2/smart-reports/{id}/send-email`. | `sendAll: true` aceita no máximo `50` linhas por e-mail; especifique `rowIndex` para lotes maiores. |
| `422` | `UnprocessableEntity` | Falha de validação do Mongoose ou de unicidade ao persistir um template, configuração, lote ou relatório. | Verifique as restrições de tamanho/enum dos campos na `message` retornada. |

### Exemplos de respostas de erro

#### 403 Proteção do Proxy

```json
{
  "code": "Forbidden",
  "message": "SmartReports, SmartReportTemplates, BatchConfigurations, and SmartBatches require your own per-client Verifik Bearer JWT. They are not available through the shared x402 account."
}
```

#### 403 Template de Sistema

```json
{
  "message": "system_template_readonly",
  "code": "Forbidden"
}
```

#### 409 MissingParameter

```json
{
  "message": "\"value\" must contain at least one of [systemKey, batchConfigurationId]",
  "code": "MissingParameter"
}
```

#### 409 Conflict (Execução)

```json
{
  "message": "missing_required_inputs (documentType, documentNumber)",
  "code": "Conflict"
}
```

---

## Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um SmartReport](/verifik-pt/smart-reports/run-a-smart-report)
- [Listar templates de relatório](/verifik-pt/smart-reports/list-report-templates)
- [SmartBatch](/verifik-pt/smart-batch)
