# Subequipes, hierarquia e visibilidade por escopo

> Isole dados por país ou unidade de negócio com subequipes hierárquicas (parentTeam), associações secundárias (additionalTeams), orçamentos mensais e por endpoint, bloqueio de centro de custo e chaves de API de equipe.
> Canonical docs: https://docs.verifik.co/verifik-pt/team-and-access/sub-teams-and-visibility/

As subequipes permitem que empresas com vários países, marcas ou departamentos operem com uma única carteira de faturamento da Verifik, isolando registros sensíveis com dados pessoais, aplicando limites mensais de gasto, bloqueando centros de custo (CECOs) e emitindo credenciais de API servidor a servidor com escopo.

---

## Modelo de subequipe e hierarquia `parentTeam`

Cada subequipe pode ser vinculada opcionalmente a uma **`parentTeam`**, permitindo uma herança regional ou departamental organizada sem duplicar workspaces:

```text
Workspace (Owner / Global Admin)
 ├── LATAM Regional (parentTeam: null, team_manager sees all children)
 │    ├── Colombia Ops (parentTeam: LATAM Regional, CECO: CO-OPS, $1,500/mo)
 │    └── Mexico Ops   (parentTeam: LATAM Regional, CECO: MX-OPS, $2,000/mo)
 └── Shared Risk Templates (visibility: "workspace" blueprints, no PII results)
```

- **Detecção de ciclos**: criar ou atualizar uma equipe valida a ascendência para rejeitar autorreferências diretas e ciclos transitivos (`A -> B -> A`).
- **Exclusão segura (`DELETE /v2/teams/:id`)**:
  - As equipes filhas diretas são revinculadas automaticamente à `parentTeam` da equipe excluída (`null` se ela era uma equipe raiz).
  - As referências em `Staff.additionalTeams` são removidas e limpas automaticamente.
  - Envie `reassignToTeamId` na query ou no corpo para migrar de forma atômica os colaboradores principais e os recursos da equipe.

---

## Associação principal (`team`) vs. secundária (`additionalTeams`)

A Verifik separa a **equipe principal** de um colaborador das eventuais **associações secundárias**:

- **`team`** *(subequipe principal)*: equipe âncora única usada para atribuir novos relatórios, lotes, projetos e consultas quando um colaborador executa ações no portal.
- **`additionalTeams`** *(array secundário, até 20 IDs de equipe)*: concede acesso de leitura entre unidades (e direitos de gestão da subárvore para um `team_manager`) sem criar contas de colaborador duplicadas.

Para qualquer colaborador, o conjunto efetivo de subequipes visíveis (`teamIds`) é a união:

`primary team` ∪ `additionalTeams` ∪ `all recursive parentTeam descendants`

> **WARNING: Proteção contra escalonamento e limites de gravação**
`additionalTeams` concede visibilidade de leitura e gestão (dependendo da função), enquanto a criação de recursos via `POST`/`PUT` continua ancorada às equipes dentro do escopo permitido do autor. Atribuir uma equipe fora do escopo gerenciado pelo chamador retorna `403 team_out_of_scope`.

---

## Orçamentos mensais, limites por endpoint e reforços

Cada subequipe acompanha o consumo de créditos em tempo real por mês de faturamento UTC e aplica os limites antes de acionar os provedores de verificação externos:

| Campo | Finalidade | Comportamento |
| --- | --- | --- |
| `status` | `"active"` or `"paused"` | Equipes pausadas retornam imediatamente `403 team_paused` |
| `monthlyBudget` | Limite de créditos do workspace (USD) ou `null` para ilimitado | Avaliado antes da execução em consultas de API e SmartReports medidos |
| `budgetEnforcement` | `"hard"` (padrão) ou `"soft"` | `"hard"` bloqueia em `>= 100%` com `403 team_budget_exceeded`; `"soft"` permite a execução e emite metadados/alertas de aviso |
| `featureBudgets` | Array de limites `{ endpointPrefix, monthlyLimit }` | Limita individualmente fontes caras (por exemplo, `/v2/co/runt/vehiculo`), gerando `403 team_feature_budget_exceeded` |

### Reforços de orçamento temporários e recorrentes (`POST /v2/teams/:id/boost`)

Quando uma equipe regional atinge o limite mensal no meio de uma campanha, um `team_manager` (dentro da sua subárvore) ou administrador global pode ampliar a capacidade sem editar a política base da equipe:

```bash
curl -X POST https://api.verifik.co/v2/teams/<TEAM_ID>/boost \
  -H "Authorization: Bearer $MANAGER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 250,
    "mode": "current_month",
    "reason": "Month-end driver onboarding surge"
  }'
```

---

## Bloqueio de centro de custo (CECO) e ordem de resolução

As subequipes se vinculam diretamente aos centros de custo da Verifik (`POST /v2/cost-centers`), para que cada chamada de verificação e execução de SmartReport tenha a atribuição contábil correta:

- **`defaultCostCenter`**: aplicado automaticamente sempre que um chamador dessa subequipe (colaborador ou chave de API de equipe) omite o cabeçalho `x-cost-center`.
- **`allowedCostCenters`**: lista de IDs de centros de custo permitidos para a equipe.
- **`enforceCostCenter`**: quando `true`, qualquer requisição com um `x-cost-center` fora de `[defaultCostCenter, ...allowedCostCenters]` é rejeitada **antes** da execução externa ou do faturamento com `400 cost_center_not_allowed_for_team`.

---

## Visibilidade por equipe (`teamScopedVisibility`) e modelos compartilhados

Por padrão, em contas legadas, todos os colaboradores com permissão de leitura do módulo veem os registros de todo o workspace. Para impor o isolamento estrito das subequipes, defina `staffAccessPolicy.teamScopedVisibility: true` via `PUT /v2/client-settings` (ou **Team & Access → Access Policy**).

Quando ativado, chamadores sem `team.readAll` ficam limitados aos seus `teamIds` efetivos nestas **11 coleções de recursos**:

1. `SmartReport`
2. `SmartBatch`
3. `BatchConfiguration`
4. `SmartReportTemplate`
5. `Project`
6. `ProjectFlow`
7. `AppRegistration`
8. `DocumentValidation`
9. `BiometricValidation`
10. `APIRequest` (histórico de consultas e uso)
11. `StaffAuditLog`

### Modelos de configuração compartilhados (`visibility: "workspace"`)

Para equipes com criadores centralizados (como um `report_builder`) que produzem modelos reutilizáveis executados de forma independente por cada equipe de país:

- `SmartReportTemplate`, `BatchConfiguration`, `Project` e `ProjectFlow` aceitam **`visibility: "workspace"`**.
- Colaboradores de qualquer subequipe podem **ler** e executar esses modelos compartilhados, enquanto as **execuções, PDFs e dados pessoais dos solicitantes (`SmartReport`, `SmartBatch`, `AppRegistration`) permanecem estritamente restritos** à equipe que os executou.
- Atribua em massa ativos legados existentes ou alterne a visibilidade de modelos compartilhados com `POST /v2/teams/:id/assign`.

---

## Chaves de API de equipe (`POST /v2/teams/:id/api-keys`)

Em vez de distribuir um token de workspace sem escopo entre os microsserviços de cada país, gere uma chave de API de subequipe dedicada (`{ clientId, teamId }`).

#### cURL

```bash
# 1. Mint a Sub-Team API key
curl -X POST https://api.verifik.co/v2/teams/<CO_TEAM_ID>/api-keys \
  -H "Authorization: Bearer $OWNER_OR_ADMIN_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "colombia-kyc-worker",
    "expiresIn": "1y"
  }'

# 2. Call any lookup or SmartReport endpoint using that Team API Key
curl -X POST https://api.verifik.co/v2/smart-reports/run \
  -H "Authorization: Bearer $CO_TEAM_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "systemKey": "co.citizen.comprehensive",
    "inputs": { "documentType": "CC", "documentNumber": "123456789" },
    "mode": "sync",
    "generatePdf": true
  }'
```

#### JavaScript

```javascript
// Execute a SmartReport run with a Team-Scoped API Key
// Automatically attributes CECO, checks team monthlyBudget, enforces endpointPolicy,
// and tags the resulting SmartBatch + SmartReport with team = <CO_TEAM_ID>.
const res = await fetch("https://api.verifik.co/v2/smart-reports/run", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.CO_TEAM_API_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    systemKey: "co.citizen.comprehensive",
    inputs: { documentType: "CC", documentNumber: "123456789" },
    mode: "sync",
    generatePdf: true,
  }),
});

const payload = await res.json();
```

Quando **`staffAccessPolicy.requireTeamApiKeys: true`** está ativado nas configurações do workspace, chaves de API de cliente simples sem a claim `teamId` são rejeitadas nos endpoints de execução de API com `403 team_api_key_required`.

> **TIP: A seguir nesta seção**
- Pronto para implantar em vários países? Leia o [guia de configuração corporativa para vários países](/verifik-pt/team-and-access/multi-country-setup-guide).
- Precisa dos códigos exatos da matriz, payloads de erro ou nomes de ferramentas MCP? Consulte [API, matriz completa e referência MCP](/verifik-pt/team-and-access/api-and-permissions-reference).
