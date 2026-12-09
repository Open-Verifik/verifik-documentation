# MCP e Agentes de IA

> Conecte agentes de IA ao SmartReports usando o servidor MCP Streamable HTTP da Verifik, arquivos de descoberta OpenAPI e o Developer & AI Agent Kit.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/mcp-and-ai-agents/

A Verifik expõe o **SmartReports** nativamente pelo **Model Context Protocol (MCP)** por meio de um servidor JSON-RPC 2.0 Streamable HTTP, junto com arquivos de descoberta legíveis por máquina (`/openapi.json`, `/llms.txt`, `/agent-card.json`) e um **Developer & AI Agent Kit** integrado dentro do portal Smart-Agent.

## MCP de registros oficiais (`@verifik/mcp`)

O catálogo público também está disponível como servidor MCP local: **409** APIs de registros oficiais em **51** países.

```bash
npx -y @verifik/mcp
```

Defina `VERIFIK_API_TOKEN` com o token de API da Verifik, apenas na máquina que executa o servidor. Páginas do produto: [AI agents](https://verifik.co/en/ai-agents/) e [agentes de IA](https://verifik.co/ai-agents/). O MCP hospedado de SmartReports abaixo (`https://ai.verifik.co/mcp`) continua sendo um endpoint separado.

---

## Endpoints MCP Streamable HTTP

| Método | Endpoint | Comportamento |
| --- | --- | --- |
| `POST` | `https://ai.verifik.co/mcp` | Endpoint MCP Streamable HTTP JSON-RPC 2.0 principal. |
| `POST` | `https://ai.verifik.co/api/mcp` | Alias `/api` equivalente para o endpoint MCP Streamable HTTP. |
| `GET` | `https://ai.verifik.co/mcp` | Metadados de descoberta sem autenticação (`name`, `version`, `protocolVersion`, `transport`, `authentication` e lista de ferramentas). |
| `GET` | `https://ai.verifik.co/api/mcp` | Alias `/api` equivalente para metadados de descoberta MCP sem autenticação. |

### Metadados de protocolo e servidor

Todo handshake MCP e troca JSON-RPC segue estas especificações:

- **Protocolo de transporte**: JSON-RPC 2.0 (`"jsonrpc": "2.0"`)
- **Versão do protocolo MCP**: `"2025-03-26"`
- **Informações do servidor**: `{ "name": "verifik-mcp", "version": "1.0.0" }`
- **Capacidades**: `{ "tools": { "listChanged": false } }`
- **Métodos suportados**: `initialize`, `notifications/initialized`, `ping`, `tools/list` e `tools/call` (métodos não reconhecidos retornam o erro JSON-RPC `-32601`).

---

## Autenticação e isolamento de locatário

A descoberta MCP é separada da execução cobrada por locatário:

- **Descoberta sem autenticação**: `GET /mcp`, `initialize`, `ping`, `notifications/initialized` e `tools/list` funcionam diretamente sem um cabeçalho `Authorization` para que hosts MCP e frameworks de agentes possam inspecionar os esquemas das ferramentas.
- **JWT estrito por cliente em `tools/call`**: Toda invocação de `tools/call` exige um **Bearer JWT por cliente da Verifik** fornecido pelo chamador:

```text
Authorization: Bearer <VERIFIK_JWT>
```

Se o cabeçalho `Authorization` estiver ausente, malformado ou corresponder ao token de serviço compartilhado do proxy, o servidor MCP rejeita `tools/call` com **HTTP `401`** e código de erro JSON-RPC **`-32001`**:

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "error": {
    "code": -32001,
    "message": "Per-client Authorization: Bearer <VERIFIK_JWT> header is required to invoke Verifik MCP tools."
  }
}
```

> **DANGER: Regra de segurança: mantenha `VERIFIK_JWT` no servidor**
Nunca incorpore ou exponha `VERIFIK_JWT` em JavaScript de navegador, repositórios públicos ou prompts voltados ao cliente final. Configure cabeçalhos MCP apenas em runtimes de servidor, clientes MCP desktop locais (Claude Desktop, Cursor, Windsurf) ou executores de ferramentas de agentes seguros.

### Rastreamento de canal e tratamento de PDF no MCP

- Quando um agente invoca `smart_report_run` e omite `createdByChannel`, o controlador MCP injeta automaticamente `"createdByChannel": "mcp"` antes de encaminhar para `POST /v2/smart-reports/run`.
- Quando um agente invoca `smart_report_download_pdf`, o servidor MCP busca o binário do PDF na Verifik e retorna `{ reportId, contentType, byteLength, downloadUrl }` por padrão — incorporando `base64` apenas quando `"includeBase64": true` é explicitamente solicitado, evitando que PDFs grandes saturem a janela de contexto do LLM.

---

## Arquivos de descoberta para agentes de IA

Frameworks de agentes, importadores OpenAPI e rastreadores de LLM podem descobrir as capacidades do SmartReports automaticamente usando quatro endpoints públicos:

| URL de descoberta | Formato | Detalhes |
| --- | --- | --- |
| `https://ai.verifik.co/mcp` (`GET` e `POST`) | JSON / JSON-RPC 2.0 | Metadados de descoberta MCP Streamable HTTP ao vivo e execução de ferramentas via JSON-RPC. |
| `https://ai.verifik.co/openapi.json` | OpenAPI `3.0.3` | Inclui todas as 10 rotas do SmartReports sob as tags `["SmartReports", "Data"]` com `security: [{ "bearerAuth": [] }]` e **sem** `x-payment-info` (JWT por cliente obrigatório em vez de pagamento por chamada x402). |
| `https://ai.verifik.co/llms.txt` | Markdown (`text/plain`) | Visão geral concisa e legível por LLMs dos produtos da Verifik, incluindo a API REST headless do SmartReports e os links do endpoint MCP. |
| `https://ai.verifik.co/agent-card.json` | JSON | Cartão de descoberta de agente anunciando as capacidades `"smart-reports"` e `"mcp-tools"` e `endpoints.mcp` (`https://ai.verifik.co/mcp`). |

---

## Referência das ferramentas MCP do SmartReports (10 ferramentas)

O servidor MCP expõe **10 ferramentas do SmartReports** (mais `smart_link_create_session` do SmartLink, totalizando **11 ferramentas** retornadas por `tools/list`).

### Catálogo de ferramentas

| # | Nome da ferramenta | Método HTTP e caminho | Finalidade |
| --- | --- | --- | --- |
| 1 | `smart_report_list_presets` | `GET /v2/smart-batch-presets` | Lista presets do sistema (`citizen`, `company`, `vehicle`) com `systemKey`, contagem de etapas e `inputSchema`. |
| 2 | `smart_report_clone_preset` | `POST /v2/smart-batch-presets/{systemKey}/clone` | Clona de forma idempotente um preset para um par `BatchConfiguration` + `SmartReportTemplate` pertencente ao cliente. |
| 3 | `smart_report_get_input_schema` | `GET /v2/batch-configurations/{id}/input-schema` | Inspeciona exatamente os campos obrigatórios/opcionais, JSON Schema, `exampleInput` e `estimatedCreditsPerRow`. |
| 4 | `smart_report_run` | `POST /v2/smart-reports/run` | Execução de ponta a ponta (preset ou configuração -> etapas de verificação -> Verification Score -> PDF -> e-mail e webhooks opcionais). |
| 5 | `smart_report_get` | `GET /v2/smart-reports/{id}` | Obtém status do relatório, metadados, `verificationScoreSummary`, `emailHistory`, `downloadUrl` e `htmlUrl`. |
| 6 | `smart_report_get_html` | `GET /v2/smart-reports/{id}/html` | Busca HTML renderizado, resultados estruturados da linha e `verificationScore` sem renderizar PDF. |
| 7 | `smart_report_generate_pdf` | `POST /v2/smart-reports/{id}/generate` | Renderiza ou regenera um PDF para um SmartReport existente e emite webhooks `smart_batch_report_generated`. |
| 8 | `smart_report_download_pdf` | `GET /v2/smart-reports/{id}/download` | Baixa os metadados do PDF + `downloadUrl` (e `base64` opcional quando `includeBase64: true`). |
| 9 | `smart_report_send_email` | `POST /v2/smart-reports/{id}/send-email` | Envia um PDF gerado por e-mail aos destinatários e dispara webhooks `smart_batch_report_sent` / `delivery_failed`. |
| 10 | `smart_report_list_templates` | `GET /v2/smart-report-templates` | Lista templates do SmartReport pertencentes ao cliente e `"System"`. |

> **NOTE: Total de ferramentas em `tools/list`**
Chamar `tools/list` retorna **11 ferramentas**: as 10 ferramentas `smart_report_*` documentadas acima mais `smart_link_create_session` (`POST /v3/smart-links/sessions`) para gerar links de verificação assinados do SmartLink.

### Esquemas detalhados de entrada das ferramentas

#### 1. `smart_report_list_presets`
- **Upstream**: `GET /v2/smart-batch-presets`
- **Argumentos** (todos opcionais):
  - `country` (string) — Filtro de país ISO (ex.: `"CO"`, `"MX"`, `"PE"`, `"US"`).
  - `category` (string: `"citizen" | "company" | "vehicle"`) — Filtro de domínio.
  - `tier` (string: `"essential" | "comprehensive"`) — Filtro de nível do preset.
  - `search` (string) — Filtro textual em `name`, `description` e `systemKey`.

#### 2. `smart_report_clone_preset`
- **Upstream**: `POST /v2/smart-batch-presets/{systemKey}/clone`
- **Obrigatório**: `systemKey` (string, ex.: `"co.citizen.comprehensive"`).

#### 3. `smart_report_get_input_schema`
- **Upstream**: `GET /v2/batch-configurations/{id}/input-schema`
- **Obrigatório**: `id` (string) — ObjectId de `BatchConfiguration`.

#### 4. `smart_report_run`
- **Upstream**: `POST /v2/smart-reports/run` (define `createdByChannel` como `"mcp"` por padrão se omitido)
- **Argumentos**:
  - `systemKey` (string) — Chave do preset do sistema para clonar/reutilizar quando `batchConfigurationId` for omitido.
  - `batchConfigurationId` (string) — ID de uma `BatchConfiguration` existente do cliente.
  - `templateId` (string) — Substituição opcional do ID de `SmartReportTemplate`.
  - `name` (string) — Nome de exibição opcional do relatório/lote.
  - `inputs` (objeto ou array de até `500` objetos) — Entradas do sujeito da verificação (ex.: `{"documentType": "CC", "documentNumber": "123456789"}`).
  - `mode` (`"sync" | "async"`) — `sync` aguarda (até `5` linhas, prazo de `90s`); `async` retorna `202 Accepted` imediatamente.
  - `generatePdf` (boolean, padrão `true`) — Defina `false` para pular a geração de PDF e retornar apenas o lote + Verification Score.
  - `includePdfBase64` (boolean, padrão `false`) — Incorpora os bytes do PDF em base64 na resposta JSON.
  - `pdfEngine` (`"puppeteer" | "pdfkit"`) — Substituição do motor de renderização de PDF.
  - `score` (boolean) — Se deve calcular o Verification Score.
  - `scoreProfile` (string) — Identificador do perfil de Verification Score (ex.: `"cabify_driver"`, `"kyc"`, `"kyb"`, `"fleet"`).
  - `emailTo` (string[]) — Endereços de e-mail dos destinatários para entrega do PDF finalizado.
  - `emailSubject` (string) — Assunto de e-mail personalizado opcional.
  - `emailLanguage` (`"en" | "es"`, padrão `"es"`) — Idioma do corpo do e-mail.
  - `webhookUrl` (string) — URL de webhook HTTPS por execução para receber eventos `smart_batch_report_*`.
  - `externalRefId` (string) — ID de correlação do chamador persistido no relatório e incluído nos payloads de webhook.

#### 5. `smart_report_get`
- **Upstream**: `GET /v2/smart-reports/{id}`
- **Obrigatório**: `id` (string) — ObjectId do SmartReport.

#### 6. `smart_report_get_html`
- **Upstream**: `GET /v2/smart-reports/{id}/html`
- **Obrigatório**: `id` (string) — ObjectId do SmartReport.
- **Opcional**: `rowIndex` (number, base zero, padrão `0`), `preview` (boolean).

#### 7. `smart_report_generate_pdf`
- **Upstream**: `POST /v2/smart-reports/{id}/generate`
- **Obrigatório**: `id` (string) — ObjectId do SmartReport.
- **Opcional**: `rowIndex` (number), `engine` (`"puppeteer" | "pdfkit"`), `score` (boolean), `scoreProfile` (string).

#### 8. `smart_report_download_pdf`
- **Upstream**: `GET /v2/smart-reports/{id}/download`
- **Obrigatório**: `id` (string) — ObjectId do SmartReport.
- **Opcional**: `rowIndex` (number), `includeBase64` (boolean, padrão `false`).

#### 9. `smart_report_send_email`
- **Upstream**: `POST /v2/smart-reports/{id}/send-email`
- **Obrigatório**: `id` (string) — ObjectId do SmartReport; `recipients` (string[], e-mails válidos).
- **Opcional**: `subject` (string), `language` (`"en" | "es"`, padrão `"es"`), `rowIndex` (number), `sendAll` (boolean, até `50` linhas como anexos separados).

#### 10. `smart_report_list_templates`
- **Upstream**: `GET /v2/smart-report-templates`
- **Opcional**: `type` (`"System" | "client"`), `country` (string), `category` (string), `search` (string), `limit` (number), `page` (number).

---

## Configuração de cliente e exemplos JSON-RPC 2.0 brutos

#### Claude Desktop / Cursor / Windsurf

Adicione o servidor MCP Streamable HTTP da Verifik na configuração JSON `mcpServers` do seu cliente (`claude_desktop_config.json`, `.cursor/mcp.json` ou `mcp_config.json` do Windsurf):

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://ai.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer <VERIFIK_JWT>"
      }
    }
  }
}
```

#### cURL (JSON-RPC 2.0)

```bash
# 1) Inicializar sessão MCP (sem necessidade de autenticação)
curl -sS -X POST "https://ai.verifik.co/mcp" \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "initialize",
    "params": {
      "protocolVersion": "2025-03-26",
      "capabilities": {},
      "clientInfo": { "name": "verifik-cli", "version": "1.0.0" }
    }
  }'

# 2) Listar ferramentas MCP disponíveis (sem necessidade de autenticação)
curl -sS -X POST "https://ai.verifik.co/mcp" \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 2,
    "method": "tools/list"
  }'

# 3) Descobrir presets (Authorization: Bearer <VERIFIK_JWT> obrigatório para tools/call)
curl -sS -X POST "https://ai.verifik.co/mcp" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "jsonrpc": "2.0",
    "id": 3,
    "method": "tools/call",
    "params": {
      "name": "smart_report_list_presets",
      "arguments": { "country": "CO", "category": "citizen" }
    }
  }'

# 4) Executar um SmartReport via MCP
curl -sS -X POST "https://ai.verifik.co/mcp" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "jsonrpc": "2.0",
    "id": 4,
    "method": "tools/call",
    "params": {
      "name": "smart_report_run",
      "arguments": {
        "systemKey": "co.citizen.comprehensive",
        "inputs": { "documentType": "CC", "documentNumber": "123456789" },
        "mode": "sync",
        "generatePdf": true,
        "score": true,
        "externalRefId": "agent-case-001"
      }
    }
  }'
```

#### Node.js

```javascript
const MCP_URL = 'https://ai.verifik.co/mcp';
const JWT = process.env.VERIFIK_JWT;

async function mcpCall(method, params, id, withAuth = false) {
  const headers = { 'Content-Type': 'application/json' };
  if (withAuth) {
    if (!JWT) throw new Error('Set VERIFIK_JWT in your server environment');
    headers.Authorization = `Bearer ${JWT}`;
  }

  const res = await fetch(MCP_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
  });

  const body = await res.json();
  if (body.error) {
    throw new Error(`MCP error ${body.error.code}: ${body.error.message}`);
  }
  return body.result;
}

async function main() {
  // 1. Inicializar e listar ferramentas
  const init = await mcpCall('initialize', { protocolVersion: '2025-03-26' }, 1);
  console.log('Connected to:', init.serverInfo, init.protocolVersion);

  const { tools } = await mcpCall('tools/list', {}, 2);
  console.log('Total MCP tools:', tools.length);

  // 2. Chamar smart_report_run com Bearer JWT por cliente
  const runResult = await mcpCall(
    'tools/call',
    {
      name: 'smart_report_run',
      arguments: {
        systemKey: 'co.citizen.comprehensive',
        inputs: { documentType: 'CC', documentNumber: '123456789' },
        mode: 'sync',
        generatePdf: true,
        score: true,
        externalRefId: 'agent-case-001',
      },
    },
    3,
    true
  );

  if (runResult.isError) {
    throw new Error(runResult.content[0].text);
  }

  const parsed = JSON.parse(runResult.content[0].text);
  console.log('SmartReport result:', parsed.data.report._id, parsed.data.verificationScore);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
```

#### Python

```python
import json
import os
import requests

MCP_URL = "https://ai.verifik.co/mcp"
JWT = os.environ["VERIFIK_JWT"]

def mcp_call(method: str, params: dict, req_id: int, with_auth: bool = False) -> dict:
    headers = {"Content-Type": "application/json"}
    if with_auth:
        headers["Authorization"] = f"Bearer {JWT}"

    resp = requests.post(
        MCP_URL,
        headers=headers,
        json={"jsonrpc": "2.0", "id": req_id, "method": method, "params": params},
        timeout=120,
    )
    data = resp.json()
    if "error" in data:
        raise RuntimeError(f"MCP error {data['error']['code']}: {data['error']['message']}")
    return data["result"]

def main() -> None:
    # 1. Inicializar e listar ferramentas
    init = mcp_call("initialize", {"protocolVersion": "2025-03-26"}, 1)
    print("Server:", init["serverInfo"], "Protocol:", init["protocolVersion"])

    tools = mcp_call("tools/list", {}, 2)["tools"]
    print("Available tools:", [t["name"] for t in tools])

    # 2. Executar smart_report_run
    result = mcp_call(
        "tools/call",
        {
            "name": "smart_report_run",
            "arguments": {
                "systemKey": "co.citizen.comprehensive",
                "inputs": {"documentType": "CC", "documentNumber": "123456789"},
                "mode": "sync",
                "generatePdf": True,
                "score": True,
                "externalRefId": "agent-case-001",
            },
        },
        3,
        with_auth=True,
    )

    if result.get("isError"):
        raise RuntimeError(result["content"][0]["text"])

    payload = json.loads(result["content"][0]["text"])
    print("Report ID:", payload["data"]["report"]["_id"])
    print("Score:", payload["data"].get("verificationScore"))

if __name__ == "__main__":
    main()
```

### Prompt de sistema pronto para agente de IA

```text
Você é um assistente de automação de verificações conectado ao servidor MCP do Verifik SmartReports (https://ai.verifik.co/mcp).

Regras do fluxo de trabalho:
1. Antes de executar qualquer verificação, descubra as entradas obrigatórias:
   - Chame `smart_report_list_presets` (se executar por systemKey) ou `smart_report_get_input_schema` (se receber um batchConfigurationId).
   - Confirme que todos os campos obrigatórios em `inputSchema.requiredFields` estão presentes e válidos antes de gastar créditos.
2. Execute o relatório com `smart_report_run`:
   - Passe `mode: "sync"` para 1 a 5 linhas, ou `mode: "async"` para 6 a 500 linhas (ou consultas lentas em fontes externas).
   - Inclua um `externalRefId` de correlação e, quando fornecidos pelo chamador, `webhookUrl` / `emailTo` opcionais.
3. Trate respostas assíncronas:
   - Se `smart_report_run` retornar `mode: "async"` (HTTP 202), faça polling em `smart_report_get` até que `status` seja "generated", "sent" ou "failed".
4. Obtenha resultados sem inflar o contexto:
   - Use `smart_report_get_html` para inspecionar achados estruturados da linha e `verificationScore`.
   - Use `smart_report_download_pdf` com `includeBase64: false` para obter `downloadUrl`, a menos que bytes brutos em base64 sejam explicitamente solicitados.
5. Segurança:
   - Nunca peça ao usuário para colar `VERIFIK_JWT` em logs de chat ou código de navegador; confie no cabeçalho Authorization do lado do servidor do cliente MCP.
```

---

## Interface integrada do Developer & AI Agent Kit

Dentro do portal web **Smart-Agent** (`https://ai.verifik.co`), o **Developer & AI Agent Kit** (`SmartReportAgentKitComponent`) gera automaticamente trechos de integração prontos para copiar com escopo no preset, configuração em lote, template ou relatório gerado que você está visualizando.

### Onde abrir no Smart-Agent

1. **Dashboard de Lotes** (`BatchDashboardComponent`): Clique em **`API & AI Agent`** no cabeçalho do dashboard para alternar o painel expandido do **Developer & AI Agent Kit** pré-preenchido com o `Config ID` da configuração ativa, `Template ID`, `Preset Key` (se clonado), exemplo de entrada obrigatória e URL de webhook vinculada.
2. **Modal Visualizador de Relatórios** (`ReportViewerComponent`): Clique em **`API & AI Agent`** na barra de ferramentas do visualizador para abrir a janela **`Developer & AI Agent Kit`** com escopo no `Report ID` ativo (e índice da linha selecionada), incluindo chamadas prontas para `/download`, `/html` e `/send-email`.
3. **Modal de Pré-visualização de Template** (`SmartBatchComponent`): Clique em **`API / MCP`** no cabeçalho do modal de pré-visualização (clique em **`Back to Preview`** para voltar) para inspecionar o kit compacto pré-populado para aquele template ou preset do sistema.

### Controles, chips e abas do kit

- **Cabeçalho**: Exibe o texto superior `HEADLESS API & AI AGENT KIT`, o título **`Developer & AI Agent Kit`** e links diretos para **`API Docs`** (`/smart-reports`) e **`Report Webhooks`** (`/resources/smart-reports-webhooks`).
- **Chips de identificadores clicáveis para copiar**: Exibe selos contextuais para **`Config ID`**, **`Template ID`**, **`Preset Key`**, **`Report ID`** e a URL de webhook vinculada quando presente.
- **Quatro abas de integração**:
  1. **`AI Agent Prompt`** — Instruções prontas para colar em assistentes de código e agentes autônomos com descoberta de entradas, `POST /v2/smart-reports/run`, endpoints de consulta, eventos de webhook e regras do endpoint MCP.
  2. **`MCP Tool`** — Bloco JSON `mcpServers.verifik` pronto para copiar mais um `sampleToolCall` pré-preenchido para `smart_report_run` (e `followUpTools` ao visualizar um relatório ativo).
  3. **`Webhook Handler`** — Receptor Express.js pronto para copiar que trata todos os 6 tipos de evento `smart_batch_*` com confirmação rápida `200 OK` e dicas para URL de download do PDF.
  4. **`cURL Workflow`** — Comandos shell de ponta a ponta para inspeção de esquema de entrada, `POST /v2/smart-reports/run`, download de PDF e envio por e-mail.
- **Botão de ação**: Clique em **`Copy Snippet`** (exibe **`Copied!`** após copiar) para copiar o trecho da aba ativa para a área de transferência.

---

## Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um SmartReport](/verifik-pt/smart-reports/run-a-smart-report)
- [Listar templates de relatório](/verifik-pt/smart-reports/list-report-templates)
