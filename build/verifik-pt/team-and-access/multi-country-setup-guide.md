# Configuração corporativa para vários países e unidades

> Guia empresarial passo a passo: centros de custo (CECOs), Sub-Teams hierárquicas, gerentes de país, criadores de documentos isolados, links de PDF assinados, extratos CECO mensais e automação com MCP.
> Canonical docs: https://docs.verifik.co/verifik-pt/team-and-access/multi-country-setup-guide/

Este guia mostra como configurar uma organização com vários países ou unidades de negócio (por exemplo Colômbia, México, Peru e Chile) que compartilham uma conta de cobrança da Verifik, com isolamento rígido de dados pessoais, limites de orçamento, compartilhamento de relatórios assinados e conciliação financeira mensal por centro de custo (CECO).

---

## Etapa 1: criar centros de custo (CECOs) por país ou unidade

Crie um centro de custo (`POST /v2/cost-centers`) para cada classificação contábil:

#### cURL

```bash
curl -X POST https://api.verifik.co/v2/cost-centers \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "code": "CO-OPS",
    "name": "Colombia Driver Operations",
    "country": "CO"
  }'
```

#### JavaScript

```javascript
for (const ceco of [
  { code: "CO-OPS", name: "Colombia Driver Operations", country: "CO" },
  { code: "MX-OPS", name: "Mexico Driver Operations", country: "MX" },
  { code: "PE-OPS", name: "Peru Driver Operations", country: "PE" },
]) {
  await fetch("https://api.verifik.co/v2/cost-centers", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OWNER_JWT}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(ceco),
  });
}
```

---

## Etapa 2: montar a hierarquia de Sub-Teams regionais e por país

1. Crie, se quiser, uma equipe regional superior (`LATAM Regional`) para que um líder regional com a função `team_manager` supervisione todos os países de uma vez.
2. Crie as equipes por país definindo `parentTeam`, `defaultCostCenter`, `allowedCostCenters`, `enforceCostCenter: true` e `monthlyBudget`.

```bash
# 1. Parent regional team
curl -X POST https://api.verifik.co/v2/teams \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "LATAM Regional",
    "color": "indigo",
    "description": "Umbrella team for Latin America operations"
  }'

# 2. Country child team locked to CO-OPS with $1,500/mo hard budget
curl -X POST https://api.verifik.co/v2/teams \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Colombia Ops",
    "color": "emerald",
    "parentTeam": "<LATAM_TEAM_ID>",
    "defaultCostCenter": "<CO_OPS_CECO_ID>",
    "allowedCostCenters": ["<CO_OPS_CECO_ID>"],
    "enforceCostCenter": true,
    "monthlyBudget": 1500,
    "budgetEnforcement": "hard"
  }'
```

---

## Etapa 3: ativar o isolamento estrito e publicar modelos compartilhados

Atualize a política de acesso do seu workspace em **Team & Access → Access Policy** ou via `PUT /v2/client-settings/:id`:

```bash
curl -X PUT https://api.verifik.co/v2/client-settings/<CLIENT_SETTINGS_ID> \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "staffAccessPolicy": {
      "teamScopedVisibility": true,
      "requireTeamApiKeys": true
    }
  }'
```

- Marque os modelos centrais de relatório (`SmartReportTemplates`, `BatchConfigurations`, `Projects`, `ProjectFlows`) como compartilhados no workspace, para que todos os países executem o mesmo modelo sem copiar definições:

```bash
curl -X POST https://api.verifik.co/v2/teams/<TEMPLATE_TEAM_ID>/assign \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "resourceType": "smartReportTemplates",
    "ids": ["<TEMPLATE_ID_1>", "<TEMPLATE_ID_2>"],
    "visibility": "workspace"
  }'
```

> **CAUTION: Antes de ativar `requireTeamApiKeys` em produção**
Gere e distribua as chaves de API de subequipe para cada serviço servidor a servidor **antes** de mudar para `requireTeamApiKeys: true`. Chaves de API de cliente legadas sem a claim `teamId` recebem `403 team_api_key_required` assim que a exigência é ativada.

---

## Etapa 4: integrar gestores, auditores e criadores de documentos

- **Líderes de país / regionais (`team_manager`)**: convide com `"role": "team_manager"` e `"team": ""` (ou `""`). Eles podem convidar operadores na sua subárvore, ajustar equipes filhas e orçamentos, aprovar solicitações de acesso, exportar extratos de CECO e ler os logs de auditoria das próprias equipes.
- **Revisores de vários países (`additionalTeams`)**: envie `"additionalTeams": ["", ""]` em `POST /v2/staff` ou `PUT /v2/staff/:id` para que líderes substitutos ou auditores regionais consultem vários países sem receber `team.readAll`.
- **Criadores de modelos (`report_builder`)**: atribua `"role": "report_builder"` para que os responsáveis pelos modelos mantenham layouts de PDF e predefinições de lote sem nenhum acesso a resultados executados, dados pessoais dos solicitantes ou chaves de API.

---

## Etapa 5: compartilhar com segurança os PDFs gerados usando links assinados

Quando as equipes de conformidade ou operações precisarem compartilhar um relatório em PDF externamente sem expor tokens Bearer de longa duração, gere uma URL assinada com HMAC de curta duração (`ttlSeconds` limitado a `86400` / 24 horas):

```bash
curl -X POST https://api.verifik.co/v2/smart-reports/<REPORT_ID>/signed-link \
  -H "Authorization: Bearer $STAFF_OR_OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "ttlSeconds": 3600,
    "rowIndex": 0
  }'
```

Qualquer pessoa com a `url` assinada retornada pode baixar o PDF até a expiração; assinaturas expiradas ou adulteradas retornam `401` / `403`. Requisições normais a `GET /v2/smart-reports/:id/download` sem `sig` / `exp` continuam exigindo a autenticação padrão Bearer JWT + RBAC.

---

## Etapa 6: exportar extratos financeiros mensais por CECO

Concilie todos os gastos com requisições de API e os créditos medidos de SmartReport, agrupados por **centro de custo + subequipe** (incluindo os 5 principais endpoints por CECO), sem consumir créditos:

#### cURL

```bash
# JSON breakdown
curl -X GET "https://api.verifik.co/v2/usage/cost-center-statement?period=2026-11&format=json" \
  -H "Authorization: Bearer $FINANCE_OR_MANAGER_JWT"

# Multi-sheet Excel workbook (CECO Statement + Top Endpoints)
curl -L -X GET "https://api.verifik.co/v2/usage/cost-center-statement?period=2026-11&format=xlsx" \
  -H "Authorization: Bearer $FINANCE_OR_MANAGER_JWT" \
  -o verifik-ceco-2026-11.xlsx
```

#### JavaScript

```javascript
const url = new URL("https://api.verifik.co/v2/usage/cost-center-statement");
url.searchParams.set("period", "2026-11");
url.searchParams.set("format", "json");

const res = await fetch(url, {
  headers: { Authorization: `Bearer ${process.env.FINANCE_OR_MANAGER_JWT}` },
});

const { data } = await res.json();
console.log("Total spend USD:", data.totals.totalSpendUsd);
console.table(data.rows);
```

Exemplo de saída JSON:

```json
{
  "data": {
    "period": "2026-11",
    "totals": {
      "apiRequests": 18420,
      "apiSpendUsd": 921.5,
      "smartReportCreditsUsd": 142.25,
      "totalSpendUsd": 1063.75
    },
    "rows": [
      {
        "costCenterCode": "CO-OPS",
        "teamName": "Colombia Ops",
        "apiRequests": 12100,
        "apiSpendUsd": 605.0,
        "smartReportCreditsUsd": 95.0,
        "totalSpendUsd": 700.0,
        "topEndpoints": [
          { "endpoint": "/v2/co/cedula", "requests": 8400, "spendUsd": 420.0 }
        ]
      }
    ]
  }
}
```

Você também pode visualizar e exportar o extrato mensal de CECO em [Settings → Usage Report](https://ai.verifik.co/settings/usage-report) no portal Smart-Agent.

---

## Checklist de boas práticas de implantação corporativa

1. **Crie primeiro os CECOs e as subequipes** (`teamScopedVisibility` desativado) enquanto organiza os recursos via `POST /v2/teams/:id/assign`.
2. **Gere chaves de API de subequipe** por serviço e verifique a atribuição de CECO em `GET /v2/usage/cost-center-statement?format=json`.
3. **Verifique as atribuições de funções e a trilha de auditoria** via `GET /v2/staff/me/permissions` e `GET /v2/staff-audit-logs`.
4. **Ative `teamScopedVisibility: true`**, verifique o isolamento entre países e, por fim, ative **`requireTeamApiKeys: true`** quando não houver mais chaves de cliente legadas ativas nos processos automatizados.

---

## Automatizar a configuração via MCP (`https://ai.verifik.co/mcp`)

Assistentes de IA para código e operações (Claude, Cursor, Gemini) podem provisionar toda a hierarquia, gerar chaves de API de equipe, consultar logs de auditoria, criar links assinados e baixar extratos de CECO diretamente pelo servidor MCP da Verifik, usando **24 ferramentas dedicadas de Team/RBAC**. Consulte [API, matriz completa e referência MCP](/verifik-pt/team-and-access/api-and-permissions-reference#ai-agent--mcp-integration) para a configuração do cliente e o catálogo completo de ferramentas.
