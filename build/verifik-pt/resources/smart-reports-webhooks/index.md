# Webhooks do SmartReports

> Catálogo de eventos de webhook, resolução da URL de destino, cronograma de tentativas e esquemas de payload para callbacks do ciclo de vida do SmartReports e SmartBatch.

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/smart-reports-webhooks/
### Visão geral

O SmartReports e o SmartBatch entregam notificações de ciclo de vida por meio do pipeline compartilhado de **Webhook** e **Smart Monitor** da Verifik (`WebhookEvents`). Sempre que uma linha de lote é concluída, um lote termina, a renderização de PDF de um relatório é finalizada (ou falha) ou o envio por e-mail é bem-sucedido (ou devolvido), a Verifik envia um evento tipado `smart_batch_*` via HTTP `POST`.

> **INFO: Formato de entrega HTTP e segurança**

Toda entrega é uma requisição HTTP **`POST`** para a sua URL de destino com timeout de **`5000 ms` (`5` segundos)** e envelope JSON:

```json
{
  "type": "smart_batch_report_generated",
  "object": { }
}
```

- **`type`** — Identificador exato do evento `smart_batch_*` (`smart_batch_report_generated`, `smart_batch_report_sent`, etc.).
- **`object`** — Payload específico do evento. Campos internos sensíveis (`encryptedOcr` e `prompt`) são removidos se presentes.
- **Sem cabeçalho de assinatura HMAC**: As entregas de produto `smart_batch_*` atualmente **não** enviam um cabeçalho `x-verifik-signature`. Use sempre **HTTPS**, proteja sua URL de escuta com um token secreto no caminho ou segredo de query/cabeçalho na URL configurada e valide `object.reportId` / `object.batchId` e `object.externalRefId` contra `GET https://api.verifik.co/v2/smart-reports/{id}` (usando `Authorization: Bearer `) antes de disparar ações irreversíveis em sistemas posteriores.

Trate novos campos opcionais em `object` como aditivos.

---

### Como a URL de destino é escolhida

A resolução da URL de destino depende de o evento ter origem em uma operação do **SmartReport** ou em uma execução do **SmartBatch**:

> **TIP: Ordem de resolução da URL de destino**

1. **Eventos de relatório** (`smart_batch_report_generated`, `smart_batch_report_generation_failed`, `smart_batch_report_sent`, `smart_batch_report_delivery_failed`):
   1. Substituição por relatório / por execução **`report.webhookUrl`** (informada em `POST /v2/smart-reports/run` ou `POST /v2/smart-reports`).
   2. **`batchConfiguration.notification.webhookUrl`** na `BatchConfiguration` do lote.
   3. Se nenhum dos dois existir, **nenhum webhook é enviado**.
2. **Eventos de execução de lote e linha** (`smart_batch_row_completed`, `smart_batch_batch_completed`):
   - Usa `options.webhookUrl` quando passado explicitamente, ou **`batchConfiguration.notification.webhook`** / **`batchConfiguration.notification.webhookUrl`**.
   - *Observação*: Execuções assíncronas do `FeatureRunner` (`smart-batch-run-sync`) emitem `smart_batch_batch_completed` usando **`batchConfiguration.notification.webhookUrl`** e incluem `runId` e `creditsSpent` em `object`.

Quando uma `webhookUrl` é resolvida, a Verifik localiza ou cria automaticamente um registro `Webhook` ativo do cliente (`Smart Batch — <name>`) e vincula a `BatchConfiguration` para que o histórico de entregas apareça no **Smart Monitor**.

---

### Garantias de entrega e cronograma de tentativas

- **Critério de sucesso**: Seu endpoint deve retornar uma resposta HTTP **`2xx`** em até **`5000 ms`**. Retorne `200 OK` imediatamente e delegue downloads de PDF ou gravações em banco de dados para um worker em segundo plano.
- **Cronograma de tentativas**: Em respostas diferentes de 2xx, timeouts ou erros de conexão, a Verifik agenda até **`6` tentativas** usando os intervalos de espera **`[60, 60, 120, 120, 360, 720]` minutos** (1h, 1h, 2h, 2h, 6h, 12h), arredondados para a fronteira de 10 minutos mais próxima.
- **E-mails opcionais de notificação de falha/sucesso**: Se o registro `Webhook` vinculado configurar `notification.email` e habilitar `notification.success` ou `notification.fail`, a Verifik envia um alerta por e-mail na **tentativa 1**.

---

### Ciclo de vida dos eventos

```mermaid
flowchart TD
    B["Lote em execução"] -->|"smart_batch_row_completed\n(modo linha a linha)"| R["Linhas finalizadas"]
    B -->|"smart_batch_batch_completed"| F["Lote concluído"]
    R --> F
    F -->|"Renderizar PDF + pontuação"| G{"Resultado do PDF"}
    G -->|"sucesso"| EV1["smart_batch_report_generated"]
    G -->|"erro"| EV2["smart_batch_report_generation_failed"]
    EV1 -->|"emailTo / send-email opcional"| E{"Resultado do e-mail"}
    E -->|"enviado"| EV3["smart_batch_report_sent"]
    E -->|"falhou"| EV4["smart_batch_report_delivery_failed"]
```

---

### Catálogo de eventos

Clique em qualquer evento `smart_batch_*` abaixo para inspecionar o payload JSON completo, o contrato de entrega e tentativas, o esquema de campos e exemplos de receptor prontos para copiar:

| Tipo de evento | Quando dispara | Referência (.md) |
| --- | --- | --- |
| `smart_batch_report_generated` | Fired when a SmartReport PDF finishes rendering (`status: "generated"`), providing download paths and optional `verificationScore`. | [smart_batch_report_generated](https://docs.verifik.co/verifik-pt/resources/webhooks/events/smart-batch-report-generated.md) |
| `smart_batch_report_generation_failed` | Fired when SmartReport PDF rendering aborts (`status: "failed"`), including the failure reason in `object.error`. | [smart_batch_report_generation_failed](https://docs.verifik.co/verifik-pt/resources/webhooks/events/smart-batch-report-generation-failed.md) |
| `smart_batch_report_sent` | Fired when email delivery of a generated SmartReport PDF succeeds (`status: "sent"`). | [smart_batch_report_sent](https://docs.verifik.co/verifik-pt/resources/webhooks/events/smart-batch-report-sent.md) |
| `smart_batch_report_delivery_failed` | Fired when email delivery of a SmartReport PDF fails or bounces (`status: "failed"`). | [smart_batch_report_delivery_failed](https://docs.verifik.co/verifik-pt/resources/webhooks/events/smart-batch-report-delivery-failed.md) |
| `smart_batch_batch_completed` | Fired once when all rows in a `SmartBatch` reach a terminal state (`completed` or `failed`), including aggregate row stats and credits spent. | [smart_batch_batch_completed](https://docs.verifik.co/verifik-pt/resources/webhooks/events/smart-batch-batch-completed.md) |
| `smart_batch_row_completed` | Fired in row-by-row batch mode when an individual row reaches a terminal state (`completed`, `failed`, or `partial`). | [smart_batch_row_completed](https://docs.verifik.co/verifik-pt/resources/webhooks/events/smart-batch-row-completed.md) |

---

### Esquemas de eventos e exemplos de payload

#### 1. `smart_batch_report_generated`

Disparado quando a renderização do PDF de um SmartReport é concluída (`status: "generated"`).

| Campo | Tipo | Descrição |
| --- | --- | --- |
| `object.event` | string | Sempre `"report.generated"`. |
| `object.reportId` | string | ObjectId do SmartReport. |
| `object.batchId` | string | ObjectId do SmartBatch associado. |
| `object.templateId` | string | ObjectId do SmartReportTemplate usado para renderizar o PDF. |
| `object.status` | string | `"generated"`. |
| `object.rowIndex` | number | Índice da linha do lote em base zero renderizado no relatório. |
| `object.pdfSize` | number | Tamanho do arquivo PDF renderizado em bytes. |
| `object.pdfEngine` | string | Motor utilizado (`"puppeteer"` ou `"pdfkit"`). |
| `object.generationDurationMs` | number | Duração da renderização do PDF em milissegundos. |
| `object.downloadUrl` | string | Caminho relativo da API `/v2/smart-reports/{reportId}/download` para buscar o binário do PDF. |
| `object.htmlUrl` | string | Caminho relativo da API `/v2/smart-reports/{reportId}/html` para buscar JSON de HTML + Verification Score. |
| `object.verificationScore` | object *(opcional)* | Resumo da pontuação (`score`, `verdict`, `coverage`, `profile`) quando a pontuação está habilitada. |
| `object.externalRefId` | string *(opcional)* | ID de correlação do chamador informado em `/run` ou na criação do relatório. |
| `object.generatedAt` | string (ISO 8601) | Carimbo de data/hora quando a geração foi concluída. |

```json
{
  "type": "smart_batch_report_generated",
  "object": {
    "event": "report.generated",
    "reportId": "6740a1b2c3d4e5f678901234",
    "batchId": "6740a1b2c3d4e5f678901111",
    "templateId": "6740a1b2c3d4e5f678902222",
    "status": "generated",
    "rowIndex": 0,
    "pdfSize": 184320,
    "pdfEngine": "puppeteer",
    "generationDurationMs": 1420,
    "downloadUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/download",
    "htmlUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/html",
    "verificationScore": {
      "score": 0.9625,
      "verdict": "approve",
      "coverage": 1,
      "profile": "cabify_driver"
    },
    "externalRefId": "case-12345",
    "generatedAt": "2026-11-24T20:15:30.120Z"
  }
}
```

#### 2. `smart_batch_report_generation_failed`

Disparado quando a geração de PDF falha (`status: "failed"`).

| Campo | Tipo | Descrição |
| --- | --- | --- |
| `object.event` | string | Sempre `"report.generation_failed"`. |
| `object.reportId` | string | ObjectId do SmartReport. |
| `object.batchId` | string | ObjectId do SmartBatch associado. |
| `object.templateId` | string | ObjectId do SmartReportTemplate. |
| `object.status` | string | `"failed"`. |
| `object.error` | string | Mensagem de falha descrevendo por que a renderização foi interrompida. |
| `object.externalRefId` | string *(opcional)* | ID de correlação do chamador se presente no relatório. |
| `object.failedAt` | string (ISO 8601) | Carimbo de data/hora quando a falha ocorreu. |

```json
{
  "type": "smart_batch_report_generation_failed",
  "object": {
    "event": "report.generation_failed",
    "reportId": "6740a1b2c3d4e5f678901234",
    "batchId": "6740a1b2c3d4e5f678901111",
    "templateId": "6740a1b2c3d4e5f678902222",
    "status": "failed",
    "error": "Chromium page timeout while rendering custom font asset",
    "externalRefId": "case-12345",
    "failedAt": "2026-11-24T20:16:02.450Z"
  }
}
```

#### 3. `smart_batch_report_sent`

Disparado quando o envio por e-mail do relatório é bem-sucedido (`status: "sent"`).

| Campo | Tipo | Descrição |
| --- | --- | --- |
| `object.event` | string | Sempre `"report.sent"`. |
| `object.reportId` | string | ObjectId do SmartReport. |
| `object.batchId` | string | ObjectId do SmartBatch associado. |
| `object.templateId` | string | ObjectId do SmartReportTemplate. |
| `object.status` | string | `"sent"`. |
| `object.recipients` | string[] | Endereços de e-mail dos destinatários. |
| `object.subject` | string | Linha de assunto do e-mail enviado. |
| `object.messageId` | string | ID da mensagem do provedor de e-mail. |
| `object.downloadUrl` | string | Caminho relativo da API `/v2/smart-reports/{reportId}/download`. |
| `object.htmlUrl` | string | Caminho relativo da API `/v2/smart-reports/{reportId}/html`. |
| `object.externalRefId` | string *(opcional)* | ID de correlação do chamador se presente no relatório. |
| `object.sentAt` | string (ISO 8601) | Carimbo de data/hora quando o envio do e-mail foi concluído. |

```json
{
  "type": "smart_batch_report_sent",
  "object": {
    "event": "report.sent",
    "reportId": "6740a1b2c3d4e5f678901234",
    "batchId": "6740a1b2c3d4e5f678901111",
    "templateId": "6740a1b2c3d4e5f678902222",
    "status": "sent",
    "recipients": ["compliance@yourcompany.com"],
    "subject": "SmartReport: Colombia Citizen Comprehensive — 2026-11-24",
    "messageId": "<20261124201535.1.abc123@mg.verifik.co>",
    "downloadUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/download",
    "htmlUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/html",
    "externalRefId": "case-12345",
    "sentAt": "2026-11-24T20:15:35.800Z"
  }
}
```

#### 4. `smart_batch_report_delivery_failed`

Disparado quando o envio por e-mail do relatório falha (`status: "failed"`), permitindo que sua integração distinga um envio que falhou de um que nunca foi tentado.

| Campo | Tipo | Descrição |
| --- | --- | --- |
| `object.event` | string | Sempre `"report.delivery_failed"`. |
| `object.reportId` | string | ObjectId do SmartReport. |
| `object.batchId` | string | ObjectId do SmartBatch associado. |
| `object.templateId` | string | ObjectId do SmartReportTemplate. |
| `object.status` | string | `"failed"`. |
| `object.recipients` | string[] | Endereços de e-mail dos destinatários. |
| `object.subject` | string | Linha de assunto do e-mail tentada. |
| `object.messageId` | string *(opcional)* | ID da mensagem do provedor de e-mail, se emitido antes da falha. |
| `object.error` | string | Mensagem de erro de entrega do e-mail. |
| `object.downloadUrl` | string | Caminho relativo da API `/v2/smart-reports/{reportId}/download`. |
| `object.htmlUrl` | string | Caminho relativo da API `/v2/smart-reports/{reportId}/html`. |
| `object.externalRefId` | string *(opcional)* | ID de correlação do chamador se presente no relatório. |
| `object.sentAt` | string (ISO 8601) | Carimbo de data/hora quando a tentativa de envio com falha terminou. |

```json
{
  "type": "smart_batch_report_delivery_failed",
  "object": {
    "event": "report.delivery_failed",
    "reportId": "6740a1b2c3d4e5f678901234",
    "batchId": "6740a1b2c3d4e5f678901111",
    "templateId": "6740a1b2c3d4e5f678902222",
    "status": "failed",
    "recipients": ["invalid@nonexistent-domain.test"],
    "subject": "SmartReport: Colombia Citizen Comprehensive — 2026-11-24",
    "messageId": null,
    "error": "Email delivery error 400: invalid recipient domain",
    "downloadUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/download",
    "htmlUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/html",
    "externalRefId": "case-12345",
    "sentAt": "2026-11-24T20:15:36.210Z"
  }
}
```

#### 5. `smart_batch_batch_completed`

Disparado uma vez quando um `SmartBatch` faz a transição para um estado terminal (`"completed"` ou `"failed"`).

| Campo | Tipo | Descrição |
| --- | --- | --- |
| `object.event` | string | Sempre `"batch.completed"`. |
| `object.batchId` | string | ObjectId do SmartBatch. |
| `object.runId` | string *(opcional)* | ObjectId de execução do `FeatureRunner` (presente em sincronizações assíncronas do `FeatureRunner`). |
| `object.status` | string | `"completed"` ou `"failed"`. |
| `object.creditsSpent` | number *(opcional)* | Total de créditos Verifik gastos na execução (presente em sincronizações assíncronas do `FeatureRunner`). |
| `object.stats` | object | Contagens agregadas: `{ totalRows, completedRows, failedRows, partialRows }`. |

```json
{
  "type": "smart_batch_batch_completed",
  "object": {
    "event": "batch.completed",
    "batchId": "6740a1b2c3d4e5f678901111",
    "runId": "6740a1b2c3d4e5f678903333",
    "status": "completed",
    "creditsSpent": 12,
    "stats": {
      "totalRows": 2,
      "completedRows": 2,
      "failedRows": 0,
      "partialRows": 0
    }
  }
}
```

#### 6. `smart_batch_row_completed`

Disparado em fluxos de atualização de lote linha a linha quando uma linha atinge um estado terminal (`"completed"`, `"failed"` ou `"partial"`) antes que todas as linhas do lote tenham sido concluídas.

| Campo | Tipo | Descrição |
| --- | --- | --- |
| `object.event` | string | Sempre `"row.completed"`. |
| `object.batchId` | string | ObjectId do SmartBatch. |
| `object.rowIndex` | number | Índice da linha em base zero dentro do lote. |
| `object.status` | string | `"completed"`, `"failed"` ou `"partial"`. |
| `object.results` | object | Mapa das saídas das etapas de verificação indexado pela sequência da etapa. |
| `object.errors` | array | Lista de erros `{ step, message, code }` registrados para etapas que falharam. |

```json
{
  "type": "smart_batch_row_completed",
  "object": {
    "event": "row.completed",
    "batchId": "6740a1b2c3d4e5f678901111",
    "rowIndex": 0,
    "status": "completed",
    "results": {
      "1": {
        "fullName": "JUAN CARLOS PEREZ GOMEZ",
        "documentNumber": "123456789"
      }
    },
    "errors": []
  }
}
```

---

### Exemplos de receptores de webhook

As implementações de receptor abaixo confirmam as requisições imediatamente em menos de `5` segundos (`200 OK`), deduplicam entregas repetidas de forma idempotente, verificam o relatório via `GET /v2/smart-reports/{id}` e baixam o PDF usando `Authorization: Bearer `.

#### Node.js (Express)

```javascript
import express from 'express';
import fs from 'node:fs/promises';

const app = express();
app.use(express.json({ limit: '2mb' }));

const VERIFIK_API_URL = 'https://api.verifik.co';
const VERIFIK_JWT = process.env.VERIFIK_JWT;

// Substitua por Redis ou um índice único de banco de dados em produção
const processedEvents = new Set();

async function verifyAndDownloadPdf(obj) {
  // Verifique o evento diretamente contra a API da Verifik antes de confiar nos campos do payload
  const metaRes = await fetch(`${VERIFIK_API_URL}/v2/smart-reports/${obj.reportId}`, {
    headers: { Authorization: `Bearer ${VERIFIK_JWT}` },
  });
  if (!metaRes.ok) {
    throw new Error(`Report lookup failed: HTTP ${metaRes.status}`);
  }
  const { data: report } = await metaRes.json();

  const pdfRes = await fetch(`${VERIFIK_API_URL}${obj.downloadUrl}`, {
    headers: { Authorization: `Bearer ${VERIFIK_JWT}` },
  });
  if (!pdfRes.ok) {
    throw new Error(`PDF download failed: HTTP ${pdfRes.status}`);
  }

  const pdfBuffer = Buffer.from(await pdfRes.arrayBuffer());
  const outPath = `./reports/${report.externalRefId || obj.reportId}.pdf`;
  await fs.mkdir('./reports', { recursive: true });
  await fs.writeFile(outPath, pdfBuffer);
  console.log(`Saved ${outPath} (${pdfBuffer.length} bytes), score:`, report.verificationScoreSummary);
}

app.post('/webhooks/verifik-reports', (req, res) => {
  const { type, object: obj } = req.body ?? {};
  if (!type || !obj) {
    return res.status(400).json({ error: 'Invalid webhook payload' });
  }

  const idempotencyKey = `${type}:${obj.reportId || obj.batchId}:${obj.rowIndex ?? ''}:${obj.status || ''}`;
  if (processedEvents.has(idempotencyKey)) {
    return res.status(200).json({ received: true, duplicate: true });
  }
  processedEvents.add(idempotencyKey);

  // Confirme em até 5 segundos antes de baixar PDFs ou atualizar sistemas posteriores
  res.status(200).json({ received: true });

  setImmediate(async () => {
    try {
      switch (type) {
        case 'smart_batch_report_generated':
          await verifyAndDownloadPdf(obj);
          break;
        case 'smart_batch_report_generation_failed':
          console.error('Report generation failed:', obj.reportId, obj.externalRefId, obj.error);
          break;
        case 'smart_batch_report_sent':
          console.log('Report emailed:', obj.reportId, obj.recipients, obj.messageId);
          break;
        case 'smart_batch_report_delivery_failed':
          console.error('Email delivery failed:', obj.reportId, obj.recipients, obj.error);
          break;
        case 'smart_batch_batch_completed':
          console.log('Batch settled:', obj.batchId, obj.status, obj.stats, 'credits:', obj.creditsSpent);
          break;
        case 'smart_batch_row_completed':
          console.log('Row completed:', obj.batchId, obj.rowIndex, obj.status);
          break;
        default:
          console.log('Unhandled SmartBatch event:', type);
      }
    } catch (err) {
      console.error('Async webhook handler failed:', err);
    }
  });
});

app.listen(3000, () => console.log('SmartReports webhook listener on :3000'));
```

#### Python (FastAPI)

```python
import os
from pathlib import Path
import requests
from fastapi import BackgroundTasks, FastAPI, HTTPException, Request

app = FastAPI()

VERIFIK_API_URL = "https://api.verifik.co"
VERIFIK_JWT = os.environ["VERIFIK_JWT"]
PROCESSED_EVENTS: set[str] = set()

def process_smart_report_event(event_type: str, obj: dict) -> None:
    headers = {"Authorization": f"Bearer {VERIFIK_JWT}"}

    if event_type == "smart_batch_report_generated":
        report_id = obj["reportId"]
        # Confirmar o estado autêntico do relatório via API
        meta = requests.get(f"{VERIFIK_API_URL}/v2/smart-reports/{report_id}", headers=headers, timeout=30)
        meta.raise_for_status()
        report = meta.json()["data"]

        pdf_resp = requests.get(f"{VERIFIK_API_URL}{obj['downloadUrl']}", headers=headers, timeout=60)
        pdf_resp.raise_for_status()

        out_dir = Path("./reports")
        out_dir.mkdir(parents=True, exist_ok=True)
        filename = f"{report.get('externalRefId') or report_id}.pdf"
        (out_dir / filename).write_bytes(pdf_resp.content)
        print(f"Downloaded {filename} ({len(pdf_resp.content)} bytes)")
    elif event_type == "smart_batch_report_generation_failed":
        print(f"Generation failed for {obj.get('reportId')}: {obj.get('error')}")
    elif event_type == "smart_batch_report_sent":
        print(f"Report {obj.get('reportId')} emailed to {obj.get('recipients')}")
    elif event_type == "smart_batch_report_delivery_failed":
        print(f"Email delivery failed for {obj.get('reportId')}: {obj.get('error')}")
    elif event_type == "smart_batch_batch_completed":
        print(f"Batch {obj.get('batchId')} {obj.get('status')}: {obj.get('stats')}")
    elif event_type == "smart_batch_row_completed":
        print(f"Batch {obj.get('batchId')} row {obj.get('rowIndex')}: {obj.get('status')}")

@app.post("/webhooks/verifik-reports")
async def receive_webhook(request: Request, background_tasks: BackgroundTasks):
    payload = await request.json()
    event_type = payload.get("type")
    obj = payload.get("object")
    if not event_type or not isinstance(obj, dict):
        raise HTTPException(status_code=400, detail="Invalid webhook envelope")

    key = f"{event_type}:{obj.get('reportId') or obj.get('batchId')}:{obj.get('rowIndex', '')}:{obj.get('status', '')}"
    if key in PROCESSED_EVENTS:
        return {"received": True, "duplicate": True}

    PROCESSED_EVENTS.add(key)
    background_tasks.add_task(process_smart_report_event, event_type, obj)
    return {"received": True}
```

#### PHP

```php
<?php
// webhook-verifik-reports.php
declare(strict_types=1);

$rawBody = file_get_contents('php://input');
$payload = json_decode($rawBody ?: '', true);

if (!is_array($payload) || empty($payload['type']) || !is_array($payload['object'] ?? null)) {
    http_response_code(400);
    header('Content-Type: application/json');
    echo json_encode(['error' => 'Invalid webhook payload']);
    exit;
}

$type = (string) $payload['type'];
$obj = $payload['object'];

// Deduplicar usando Redis/banco de dados em produção
$idempotencyKey = implode(':', [
    $type,
    $obj['reportId'] ?? $obj['batchId'] ?? 'unknown',
    $obj['rowIndex'] ?? '',
    $obj['status'] ?? '',
]);
$lockFile = sys_get_temp_dir() . '/verifik_evt_' . sha1($idempotencyKey) . '.lock';
if (file_exists($lockFile)) {
    http_response_code(200);
    header('Content-Type: application/json');
    echo json_encode(['received' => true, 'duplicate' => true]);
    exit;
}
file_put_contents($lockFile, (string) time());

// Retornar 200 OK rapidamente (menos de 5s) antes de baixar arquivos
http_response_code(200);
header('Content-Type: application/json');
echo json_encode(['received' => true]);
if (function_exists('fastcgi_finish_request')) {
    fastcgi_finish_request();
}

$jwt = getenv('VERIFIK_JWT') ?: '';
$apiUrl = 'https://api.verifik.co';

if ($type === 'smart_batch_report_generated' && !empty($obj['downloadUrl']) && $jwt !== '') {
    $ch = curl_init($apiUrl . $obj['downloadUrl']);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_HTTPHEADER => ["Authorization: Bearer {$jwt}"],
    ]);
    $pdfBytes = curl_exec($ch);
    $statusCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($statusCode === 200 && $pdfBytes !== false) {
        $ref = preg_replace('/[^a-zA-Z0-9_-]/', '_', (string) ($obj['externalRefId'] ?? $obj['reportId']));
        file_put_contents(__DIR__ . "/report_{$ref}.pdf", $pdfBytes);
    }
}
```

#### Go

```go
package main

import (
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"sync"
	"time"
)

type WebhookEnvelope struct {
	Type   string                 `json:"type"`
	Object map[string]interface{} `json:"object"`
}

var (
	seenMu sync.Mutex
	seen   = map[string]bool{}
)

func stringField(m map[string]interface{}, key string) string {
	if v, ok := m[key].(string); ok {
		return v
	}
	return ""
}

func downloadReportPDF(reportID, downloadPath, externalRefID string) {
	jwt := os.Getenv("VERIFIK_JWT")
	client := &http.Client{Timeout: 45 * time.Second}

	req, err := http.NewRequest(http.MethodGet, "https://api.verifik.co"+downloadPath, nil)
	if err != nil {
		log.Printf("request error: %v", err)
		return
	}
	req.Header.Set("Authorization", "Bearer "+jwt)

	resp, err := client.Do(req)
	if err != nil {
		log.Printf("download failed for %s: %v", reportID, err)
		return
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		log.Printf("unexpected download status %d for %s", resp.StatusCode, reportID)
		return
	}

	pdfBytes, err := io.ReadAll(resp.Body)
	if err != nil {
		log.Printf("read error for %s: %v", reportID, err)
		return
	}

	name := externalRefID
	if name == "" {
		name = reportID
	}
	outPath := fmt.Sprintf("report-%s.pdf", name)
	if err := os.WriteFile(outPath, pdfBytes, 0o600); err != nil {
		log.Printf("write error: %v", err)
		return
	}
	log.Printf("saved %s (%d bytes)", outPath, len(pdfBytes))
}

func webhookHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var env WebhookEnvelope
	if err := json.NewDecoder(r.Body).Decode(&env); err != nil || env.Type == "" || env.Object == nil {
		http.Error(w, "invalid payload", http.StatusBadRequest)
		return
	}

	id := stringField(env.Object, "reportId")
	if id == "" {
		id = stringField(env.Object, "batchId")
	}
	key := fmt.Sprintf("%s:%s:%v:%s", env.Type, id, env.Object["rowIndex"], stringField(env.Object, "status"))

	seenMu.Lock()
	if seen[key] {
		seenMu.Unlock()
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte(`{"received":true,"duplicate":true}`))
		return
	}
	seen[key] = true
	seenMu.Unlock()

	// Responder 200 OK imediatamente em menos de 5 segundos
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write([]byte(`{"received":true}`))

	go func(evt WebhookEnvelope) {
		switch evt.Type {
		case "smart_batch_report_generated":
			downloadReportPDF(
				stringField(evt.Object, "reportId"),
				stringField(evt.Object, "downloadUrl"),
				stringField(evt.Object, "externalRefId"),
			)
		case "smart_batch_report_generation_failed":
			log.Printf("generation failed: report=%s err=%s", stringField(evt.Object, "reportId"), stringField(evt.Object, "error"))
		case "smart_batch_report_sent":
			log.Printf("email sent: report=%s msg=%s", stringField(evt.Object, "reportId"), stringField(evt.Object, "messageId"))
		case "smart_batch_report_delivery_failed":
			log.Printf("email failed: report=%s err=%s", stringField(evt.Object, "reportId"), stringField(evt.Object, "error"))
		case "smart_batch_batch_completed":
			log.Printf("batch completed: batch=%s status=%s", stringField(evt.Object, "batchId"), stringField(evt.Object, "status"))
		case "smart_batch_row_completed":
			log.Printf("row completed: batch=%s row=%v status=%s", stringField(evt.Object, "batchId"), evt.Object["rowIndex"], stringField(evt.Object, "status"))
		}
	}(env)
}

func main() {
	http.HandleFunc("/webhooks/verifik-reports", webhookHandler)
	log.Fatal(http.ListenAndServe(":3000", nil))
}
```

---

### Relacionados

- [Eventos suportados](/resources/supported-events)
- [Visão geral de Webhooks](/resources/webhooks)
- [Integração de Webhooks](/resources/webhook-integration)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Executar um SmartReport](/verifik-pt/smart-reports/run-a-smart-report)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
