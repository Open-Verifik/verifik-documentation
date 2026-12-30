# IA e MCP

> Conecte Antigravity, Claude Code, Cursor, VS Code Copilot, Claude Desktop, Windsurf, Codex, ChatGPT e Zed ao catálogo de verificação da Verifik, SmartEnroll, SmartScan, Vivacidade de documentos, webhooks e MCP Apps via OAuth 2.1 ou Bearer MCP.
> Canonical docs: https://docs.verifik.co/verifik-pt/ai/mcp/

A Verifik expõe sua plataforma de verificação em produção (**mais de 240 endpoints nacionais documentados em 51 países** para identidade, empresas, trânsito e veículos, verificação de antecedentes e OCR, além de **mais de 40 ferramentas selecionadas e de plataforma** para SmartEnroll + HumanID, Vivacidade de documentos, SmartScan, webhooks, SmartFleet, planos unificados, mídia adversa global, Reports B2C e MCP Apps interativos) por meio do **Model Context Protocol (MCP)**.

O servidor MCP descobre as APIs exatas habilitadas na sua conta, oferece suporte ao **login OAuth 2.1 pelo navegador (PKCE + Dynamic Client Registration)** e a **tokens de API Bearer**, valida localmente os argumentos das ferramentas e aplica automaticamente proteções de confidencialidade e segurança.

> **TIP: Quer também Agent Skills portáteis e a documentação em Markdown puro?**
Leia o [guia de Agent Skills](/verifik-pt/ai/skills) (`https://docs.verifik.co/skill.md`) ou obtenha [`/llms.txt`](https://docs.verifik.co/llms.txt), [`/llms-api.txt`](https://docs.verifik.co/llms-api.txt) e [`/openapi.json`](https://docs.verifik.co/openapi.json). Cada página da documentação também tem uma cópia `.md` em texto puro (por exemplo, [`/ai/mcp.md`](https://docs.verifik.co/ai/mcp.md)).

## Instalação em um clique e gerador interativo de configuração

Configure o Streamable HTTP hospedado (`https://mcp.verifik.co/mcp`) com **login OAuth 2.1 pelo navegador** ou **token Bearer**, ou o stdio local (`npx -y @verifik/mcp`). Ative o **modo somente leitura** e restrinja a lista de ferramentas por país ou `base_category` antes de copiar a configuração ou iniciar a instalação em um clique:

## Prompt de integração rápida

Cole este prompt no **Antigravity**, **Cursor**, **Claude Code**, **VS Code Copilot** ou **Codex** para que seu agente siga automaticamente as regras da Verifik de descoberta gratuita do catálogo e aprovação humana:

---

## Authentication: OAuth 2.1 (PKCE + DCR) & Bearer Tokens

O endpoint MCP hospedado (`https://mcp.verifik.co/mcp`) oferece dois modos de autenticação:

### 1. Login OAuth 2.1 pelo navegador (recomendado para clientes interativos)
Clientes MCP modernos (Antigravity, Claude Code, Cursor, VS Code, ChatGPT, Zed) podem se conectar diretamente a `https://mcp.verifik.co/mcp` **sem colar manualmente um token de API**. A Verifik publica metadados padrão de descoberta OAuth 2.1 com PKCE (`S256`) e Dynamic Client Registration (DCR):

- **Metadados do recurso protegido**: `GET https://mcp.verifik.co/.well-known/oauth-protected-resource`
- **Metadados do servidor de autorização**: `GET https://mcp.verifik.co/.well-known/oauth-authorization-server`
- **Endpoints OAuth**: `/oauth/register` (DCR), `/oauth/authorize` (consentimento PKCE no navegador), `/oauth/token` (troca de código e renovação)
- **Escopos**:
  - `mcp:read` — Acesso somente leitura (descoberta do catálogo, status da conta, listagem de projetos/scans/webhooks/planos; bloqueia ferramentas que alteram dados)
  - `mcp:verify` — Acesso completo de verificação e gerenciamento (consultas KYC/KYB reais, Vivacidade de documentos, gerenciamento de SmartEnroll e webhooks)
  - `mcp:sandbox` — Restringe a execução ao modo de teste sandbox/não cobrado, quando disponível

### 2. Token de API Bearer (headless, CI e stdio local)
Para agentes de servidor para servidor, jobs de CI ou stdio local (`npx -y @verifik/mcp`):
1. Abra [Tokens de API do Smart-Agent](https://ai.verifik.co/settings/api-key) (**Settings → API Tokens**) e crie um token.
2. Envie `Authorization: Bearer ` (ou `x-api-key: `) nas requisições HTTP hospedadas, ou exporte `VERIFIK_API_TOKEN` para o stdio local.
3. Recarregue créditos em [Faturamento e créditos](https://ai.verifik.co/add-credits) ou delimite os gastos com [centros de custo](https://ai.verifik.co/settings/cost-centers).

> **WARNING: Aprovação humana antes de uma chamada paga**
Comece pela consulta gratuita da conta e do catálogo (`verifik_account_status`, `verifik_list_catalog`, `verifik_get_feature`) e obtenha aprovação humana explícita (`AWAITING_HUMAN`) antes de executar qualquer verificação de produção que consuma créditos. Nunca faça commit nem imprima `VERIFIK_API_TOKEN`.

---

## Conecte seu cliente de IA (9 clientes)

#### Plugin do Antigravity

Instale o plugin oficial **Verifik** pelo **Antigravity Marketplace** para uma instalação sem configuração:
- MCP hospedado pré-configurado (`https://mcp.verifik.co/mcp`) com **login OAuth 2.1 pelo navegador** em um clique
- **Agent Skills** integradas para KYC/KYB, Vivacidade de documentos e integração de SDKs
- Renderização nativa dos dois **Verifik MCP Apps** interativos (`ui://verifik/workbench.html` e `ui://reports/vehicle-report.html`)

Ou adicione-o manualmente à sua configuração MCP do Antigravity:

```json
{
  "mcpServers": {
    "verifik": {
      "serverUrl": "https://mcp.verifik.co/mcp"
    }
  }
}
```

#### Claude Code

Conecte-se com login OAuth 2.1 pelo navegador em um único comando:

```bash
claude mcp add --transport http verifik https://mcp.verifik.co/mcp
```

Ou envie um token de API Bearer com filtros opcionais de país/categoria:

```bash
export VERIFIK_API_TOKEN="YOUR_API_TOKEN"
claude mcp add --transport http verifik "https://mcp.verifik.co/mcp?country=Colombia,Mexico&base_category=identity,business" \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

#### Cursor

Clique em **Install in Cursor** no gerador de configuração acima ou adicione a Verifik a `~/.cursor/mcp.json` (ou `.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://mcp.verifik.co/mcp"
    }
  }
}
```

Para usar um token Bearer em vez de OAuth 2.1, inclua `"headers": { "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN" }` ou mude para o stdio local (`"command": "npx"`, `"args": ["-y", "@verifik/mcp"]`).

#### VS Code Copilot

Clique em **Install in VS Code** acima ou salve `.vscode/mcp.json` (o OAuth 2.1 funciona de imediato, sem precisar informar segredos):

```json
{
  "servers": {
    "verifik": {
      "type": "http",
      "url": "https://mcp.verifik.co/mcp"
    }
  }
}
```

Para autenticar com um token Bearer, adicione uma entrada `"promptString"` para `verifikToken` e `"headers": { "Authorization": "Bearer ${input:verifikToken}" }`.

#### Claude Desktop

Conecte-se via Remote MCP (OAuth 2.1) em **Settings → Connectors** usando `https://mcp.verifik.co/mcp` ou configure o servidor stdio local em `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "verifik": {
      "command": "npx",
      "args": ["-y", "@verifik/mcp"],
      "env": {
        "VERIFIK_API_TOKEN": "YOUR_API_TOKEN",
        "VERIFIK_API_BASE": "https://api.verifik.co"
      }
    }
  }
}
```

#### Windsurf

Abra **Settings → Cascade → MCP Servers** e adicione a Verifik a `mcp_config.json`:

```json
{
  "mcpServers": {
    "verifik": {
      "serverUrl": "https://mcp.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN"
      }
    }
  }
}
```

#### Codex

Registre o MCP da Verifik em `~/.codex/config.toml`:

```toml
[mcp_servers.verifik]
url = "https://mcp.verifik.co/mcp"
bearer_token_env_var = "VERIFIK_API_TOKEN"
```

Ou execute localmente via stdio:

```toml
[mcp_servers.verifik]
command = "npx"
args = ["-y", "@verifik/mcp"]

[mcp_servers.verifik.env]
VERIFIK_API_TOKEN = "YOUR_API_TOKEN"
VERIFIK_API_BASE = "https://api.verifik.co"
```

#### ChatGPT

1. No ChatGPT, em **Settings → Connectors / Apps** (Developer Mode), clique em **Create Connector**.
2. Informe a URL do servidor MCP Streamable HTTP:
   ```text
   https://mcp.verifik.co/mcp
   ```
3. Escolha **OAuth** (login automático pelo navegador via PKCE + DCR) ou configure a autenticação **Bearer** com seu `VERIFIK_API_TOKEN`.

#### Zed

Adicione a Verifik em `context_servers` no `settings.json` do Zed:

```json
{
  "context_servers": {
    "verifik": {
      "url": "https://mcp.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN"
      }
    }
  }
}
```

Ou execute localmente via stdio definindo `"command": { "path": "npx", "args": ["-y", "@verifik/mcp"], "env": { "VERIFIK_API_TOKEN": "YOUR_API_TOKEN" } }`.

---

## Conjuntos de ferramentas selecionados e por domínio da plataforma

Além de intermediar dinamicamente os **mais de 240 endpoints nacionais documentados em 51 países** da sua conta, `mcp.verifik.co/mcp` oferece conjuntos de ferramentas dedicados, selecionados e por domínio:

| Domínio | Ferramentas expostas | Destaques |
| --- | --- | --- |
| **Conta e descoberta do catálogo (grátis)** | `verifik_account_status`, `verifik_list_catalog`, `verifik_get_feature` | Consulte o nível de assinatura unificada ativo, o saldo de créditos, o modo sandbox, os esquemas exatos e os custos atuais em créditos |
| **Identidade, empresas e mídia adversa** | `verifik_verify_citizen`, `verifik_verify_company`, `verifik_adverse_media`, `verifik_compliance_brief` | Triagem KYC/KYB guiada + mídia adversa global (`GET /v2/media/google-rss` e, na Colômbia, `GET /v2/co/media/adverse`) |
| **Vivacidade e análise forense de documentos** | `verifik_document_liveness`, `verifik_list_document_liveness`, `verifik_get_document_liveness`, `verifik_delete_document_liveness` | `screenReplayCalibration` canônico, calibrações por pipeline (`printedCopy`, `portraitSubstitution`, `digitalManipulation`), indicadores de qualidade e novas análises do SmartScan via `documentValidationId` |
| **SmartEnroll e HumanID** | `verifik_list_projects`, `verifik_get_project`, `verifik_create_project`, `verifik_update_project`, `verifik_seed_demo_project`, `verifik_list_project_flows`, `verifik_get_project_flow`, `verifik_update_project_flow`, `verifik_list_app_registrations`, `verifik_get_app_registration`, `verifik_app_registration_stats`, `verifik_sync_app_registration`, `verifik_resend_enrollment_link` | Configuração totalmente programática dos fluxos SmartEnroll (`documents.documentLiveness`, `humanAuthn`, `liveness.kycType`, `storage.provider`, `onboardingSettings`), `adminOverride` e reenvio do link de cadastro |
| **Histórico de documentos do SmartScan** | `verifik_list_document_scans`, `verifik_document_scans_summary`, `verifik_get_document_scan`, `verifik_manual_verify_scan`, `verifik_manual_name_review` | Pesquise e filtre scans por `status`, `documentType`, `hasDocumentLiveness`, `livenessStatus` (`live`/`spoof`/`none`), consulte KPIs e resolva revisões manuais |
| **Webhooks principais e logs de entrega** | `verifik_list_webhooks`, `verifik_get_webhook`, `verifik_create_webhook`, `verifik_update_webhook`, `verifik_delete_webhook`, `verifik_rotate_webhook_secret`, `verifik_test_webhook`, `verifik_list_webhook_events`, `verifik_get_webhook_event`, `verifik_resend_webhook_event` | Gerencie `/v2/webhooks`, filtros de eventos, `POST /v2/webhooks/test` assinado, rotação de segredo sem interrupção e reenvio de entregas |
| **Planos unificados e SmartFleet** | `verifik_list_subscription_plans`, `verifik_get_my_subscription`, `verifik_fleet_list_assets`, `verifik_fleet_list_alerts`, `verifik_fleet_list_watch_rules` | Consulte os planos globais unificados (`SmartBasic`–`SmartEnterprise`), descontos ativos e ativos/alertas/regras do SmartFleet |
| **Reports B2C** | 15 ferramentas voltadas ao modelo + 4 auxiliares de interface exclusivos do app | Pesquise produtos de relatórios B2C de veículos/pessoas, crie pedidos, consulte o status, exporte PDFs e exiba relatórios interativos |

### MCP Apps interativos

Hosts MCP compatíveis com a especificação **MCP Apps UI** (como Antigravity e Claude Desktop) exibem automaticamente as visualizações interativas retornadas pelas ferramentas da Verifik:

- **Verifik Verification Workbench (`ui://verifik/workbench.html`)**: painel de inspeção interativo para cartões de verificação KYC/KYB, pontuações dos pipelines forenses de Vivacidade de documentos e status da conta.
- **Vehicle Report Viewer (`ui://reports/vehicle-report.html`)**: dossiê interativo e completo do veículo para consultas do Reports B2C (registro, seguro, inspeções, multas e exportação em PDF compartilhável).

---

## Fluxo de descoberta seguro

Instrua cada agente a seguir esta sequência de 6 etapas:

1. Chame **`verifik_account_status`** (gratuito) para verificar o nível do plano, o saldo de créditos e o modo sandbox.
2. Chame **`verifik_list_catalog`** (gratuito) e filtre por `country`, `baseCategory`, `code` ou `smartCheckOnly`.
3. Chame **`verifik_get_feature`** (gratuito) para o código de funcionalidade selecionado.
4. Confira o método HTTP exato, o JSON Schema de entrada e o custo em créditos.
5. Peça aprovação humana explícita (`AWAITING_HUMAN`) antes da primeira requisição que consuma créditos.
6. Execute a chamada de ferramenta validada e trate os dados pessoais com segurança, sem registrar em log documentos brutos ou tokens.

## Flags de segurança e filtros de escopo por requisição

Tanto o **Streamable HTTP hospedado** quanto o **stdio local** permitem restringir as ferramentas expostas para uma seleção mais rápida e precisa:

| Filtro | Variável de ambiente (stdio local) | Query / cabeçalho (HTTP hospedado) | Valores válidos / efeito |
| :--- | :--- | :--- | :--- |
| **Modo somente leitura** | `VERIFIK_MCP_READ_ONLY=true` | `?read_only=1` or `x-verifik-read-only: true` | Desativa todas as ferramentas que alteram dados (`POST`, `PUT`, `PATCH`, `DELETE`) |
| **Filtro por país** | `VERIFIK_MCP_COUNTRY=Colombia,Mexico` | `?country=Colombia,Mexico` or `x-verifik-country` | Limita as ferramentas do catálogo aos países selecionados |
| **Filtro por categoria** | `VERIFIK_MCP_BASE_CATEGORY=identity,transit` | `?base_category=identity,transit` or `x-verifik-base-category` | Categorias exatas do catálogo: `identity`, `business`, `transit`, `background_check`, `verification`, `OCR` |
| **Lista de funcionalidades permitidas** | `VERIFIK_MCP_CODES=code_1,code_2` | `?codes=code_1,code_2` or `x-verifik-codes` | Expõe apenas códigos de funcionalidade explicitamente aprovados |
| **Somente SmartCheck** | `VERIFIK_MCP_SMARTCHECK_ONLY=true` | `?smartcheck_only=1` or `x-verifik-smartcheck-only: true` | Restringe as ferramentas do catálogo às fontes habilitadas para SmartCheck |

- **Proteção contra ações destrutivas**: ferramentas destrutivas (`verifik_delete_webhook`, `verifik_rotate_webhook_secret`, `verifik_delete_document_liveness`, `face_recognition_persons_delete`) exigem `confirm: true` e aprovação explícita do usuário.
- **Saídas compactadas**: blobs base64 e payloads binários grandes demais são compactados automaticamente para proteger a janela de contexto do agente.

---

## Superfícies MCP da Verifik

A Verifik oferece dois endpoints MCP distintos. Escolha o mais adequado ao seu fluxo de trabalho:

| Servidor | Endpoint | Escopo |
| :--- | :--- | :--- |
| **MCP da plataforma Verifik e do catálogo público** | `https://mcp.verifik.co/mcp` | OAuth 2.1 + Bearer; mais de 240 endpoints nacionais documentados em 51 países + SmartEnroll/HumanID, SmartScan, Vivacidade de documentos, webhooks, SmartFleet, planos unificados, Reports B2C e MCP Apps |
| **MCP do SmartReports** | `https://ai.verifik.co/mcp` | Somente fluxos de orquestração de relatórios em lote/PDF do SmartReports e do Smart-Agent (11 ferramentas) |

Use [SmartReports MCP e agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents) exclusivamente para fluxos do SmartReports. Não substitua um endpoint pelo outro.

## Próximos passos

- [Instalar as Agent Skills da Verifik (`skill.md` + skills modulares por domínio)](/verifik-pt/ai/skills)
- [Criar um token de API de produção no Smart-Agent](https://ai.verifik.co/settings/api-key)
- [Testar endpoints de forma interativa no SmartCheck Playground](https://ai.verifik.co/postman)
- [Ver o guia de MCP do SmartReports](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Consultar a especificação OpenAPI 3.1.0](https://docs.verifik.co/openapi.json)
- [Conhecer `@verifik/mcp` no GitHub](https://github.com/Open-Verifik/verifik-mcp)
