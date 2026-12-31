# Visão geral de Team & Access e funções do sistema

> Guia completo do modelo RBAC de colaboradores da Verifik: atores, pipeline de avaliação, 8 funções integradas, funções personalizadas, políticas de endpoints, solicitações de acesso JIT e o log de auditoria imutável.
> Canonical docs: https://docs.verifik.co/verifik-pt/team-and-access/overview-and-roles/

Os workspaces da Verifik separam a titularidade do faturamento (**proprietário do workspace**) dos operadores humanos delegados (**colaboradores**) e das credenciais de máquina com escopo (**chaves de API de subequipe**). Cada requisição `/v2/...` protegida passa por um pipeline determinístico de controle de acesso em várias camadas que combina **RBAC por módulo e ação**, **listas de permissão/bloqueio de endpoints**, **escopo e orçamentos mensais de subequipe**, **políticas de centro de custo (CECO)**, **concessões temporárias just-in-time (JIT)** e uma **trilha de auditoria imutável**.

> **INFO: Retrocompatibilidade sem impacto**
Workspaces que não configuraram políticas de RBAC de colaboradores, funções personalizadas ou subequipes continuam funcionando sem nenhuma quebra de compatibilidade:
- **Proprietários do workspace** e **SuperAdmins** ignoram todos os limites de função, escopos de equipe e bloqueios de orçamento dos colaboradores.
- **Contas não configuradas** (`ClientSettings` ausente ou `staffAccessPolicy.teamScopedVisibility` desativado) não aplicam nenhum filtro por escopo de equipe em leituras ou gravações.
- Os **identificadores de função legados em espanhol** (`administrador`, `desarrollador`, `contabilidad`, `empleado`) são normalizados de forma transparente para as predefinições canônicas do sistema.
- **JWTs de sessão de usuários finais que não são colaboradores** (por exemplo, sessões de solicitantes do SmartEnroll ou SmartAccess sem `staffId`) passam normalmente pelo middleware RBAC de colaboradores, mas continuam bloqueados em endpoints `owner_only`.

---

## Atores e tipos de token

| Ator / credencial | Claims características do JWT | Comportamento de função / escopo | Caso de uso típico |
| --- | --- | --- | --- |
| **Proprietário do workspace** | `clientId` sem `staffId` nem `teamId` | Permissões totais (`*`); pode excluir as configurações do workspace e gerenciar todas as equipes/funções | Criador da conta, administrador raiz de segurança e faturamento |
| **Colaborador** | `clientId` + `staffId` | Sujeito às permissões efetivas de função/substituição/JIT, à política de endpoints e ao escopo de equipe | Usuários do portal, gestores de país, auditores |
| **Chave de API de equipe** | `clientId` + `teamId` | Vinculada ao `monthlyBudget`, à `endpointPolicy`, ao bloqueio de CECO e à propriedade de uma única subequipe | Microsserviços de backend, workers por país, scripts em lote |
| **JWT de sessão de usuário final** | Token de sessão sem `staffId` (`appRegistrationId` etc.) | Isento das verificações de permissão de colaboradores; bloqueado em ações administrativas `owner_only` | Fluxos de KYC, prova de vida e login do usuário final |

---

## Pipeline de avaliação de acesso

Cada requisição de um colaborador autenticado ou de uma chave de API de equipe é avaliada em ordem estrita antes de acionar registros externos ou o faturamento:

```text
Incoming Request (Authorization: Bearer <JWT>)
   │
   ├─► 1. JWT Verification & Revocation Check
   │      (client JWTPhrase for owner tokens; staff JWTPhrase for staff tokens)
   │
   ├─► 2. Effective Permission Resolution (Staff)
   │      customPermissions || customRole.permissions || DEFAULT_MATRIX[role]
   │      + Active non-revoked temporaryGrants
   │      - Hard Owner-only guardrail (workspaceSettings.delete = false)
   │
   ├─► 3. Route Module/Action RBAC Check
   │      Requires (resource, action) → 403 insufficient_staff_permissions
   │
   ├─► 4. Endpoint Policy Evaluation (Staff > Team > Role)
   │      mode: "all" | "allowlist" | "blocklist" on /v2/... path
   │
   ├─► 5. Sub-Team Budget & CECO Lock Check (API lookups & SmartReports)
   │      - Active & monthly/feature budget OK → 403 team_paused / team_budget_exceeded
   │      - Valid x-cost-center vs allowedCostCenters → 400 cost_center_not_allowed_for_team
   │
   ├─► 6. Team-Scoped Visibility Filter (when teamScopedVisibility = true)
   │      Read union: primary team + additionalTeams + parentTeam descendants
   │      Cross-team mutation → 403 team_out_of_scope
   │
   └─► 7. Immutable Audit Trail (StaffAuditLog)
          Logs actor, action, resourceType, team, IP, userAgent, metadata
```

---

## Precedência na resolução de permissões e proteções

Ao calcular as permissões efetivas de um colaborador (`GET /v2/staff/me/permissions`):

1. **Função personalizada (`customRole`)**: se o colaborador referencia um `ClientRole`, a matriz normalizada dessa função serve de base; caso contrário, usa-se a predefinição integrada do sistema (`DEFAULT_MATRIX_CODES[role]`).
2. **Substituição por colaborador (`customPermissions`)**: quando definido diretamente no registro `Staff`, `customPermissions` substitui a matriz da função como base.
3. **Concessões temporárias (`temporaryGrants`)**: concessões ativas e não revogadas cujo `expiresAt` está no futuro (ou é `null`, para concessões permanentes) são mescladas de forma aditiva (`true` libera o par `(resource, action)` concedido sem ampliar outros módulos).
4. **Compatibilidade com funções personalizadas legadas**: funções personalizadas criadas antes da introdução de `smartReportsResults` herdam automaticamente as flags de `smartReportsBatch`, a menos que `smartReportsResults` seja configurado explicitamente.
5. **Proteção exclusiva do proprietário**: `workspaceSettings.delete` é sempre forçado para `false` em todas as funções e substituições de colaboradores.
6. **Proteção contra escalonamento de privilégios**: nenhum colaborador (incluindo `admin` ou `team_manager`) pode criar uma função, atribuir uma função ou conceder substituições que excedam suas próprias permissões efetivas; tentativas geram `403 cannot_escalate_permissions`.

---

## Funções integradas do sistema

Cada colaborador convidado recebe uma das **8 predefinições integradas e imutáveis do sistema** (ou uma função personalizada específica do tenant via `POST /v2/client-roles`):

| Slug da função | Perfil | Principais capacidades | Principais restrições e limites |
| --- | --- | --- | --- |
| `admin` | Administrador do workspace | CRUD completo, execução, aprovação e exportação em todos os módulos operacionais; `team.readAll` + `team.manageOwnTeam`; gestão de chaves de API | Não pode excluir as configurações do workspace (`workspaceSettings.delete`) nem ultrapassar o próprio limite de permissões |
| `team_manager` | Líder de país / departamento | Gerencia colaboradores, subequipes filhas, orçamentos mensais, solicitações de acesso (`team.manageOwnTeam`), operações e exportação de extratos de CECO (`billingUsage.export`) | Escopo estritamente limitado à própria `team`, a `additionalTeams` e aos descendentes de `parentTeam`; sem créditos/cartões do workspace, criação de chaves de API ou acesso a equipes irmãs |
| `compliance_officer` | Revisor de KYC / KYB e frota | Aprova/rejeita dossiês de KYC e KYB, reconhece regras/alertas do SmartFleet, executa verificações, exporta relatórios de conformidade | Sem gestão de chaves de API, alterações de faturamento ou administração de equipes |
| `developer` | Engenheiro de integração | SmartCheck Playground completo, projetos/fluxos, modelos, webhooks (`manageKeys`), chaves de API (`create`/`delete`/`manageKeys`), consultas técnicas | Sem aprovação manual de KYC/KYB e sem gestão de faturamento ou equipes |
| `finance` | Faturamento e contabilidade | Gerencia créditos, cartões, assinaturas, faturas, centros de custo (`CO`/`CECO`) e exportações de uso e extratos de CECO | Nenhum acesso a registros com dados pessoais (`SmartEnroll`, `SmartBusiness`), ao API Playground ou a chaves de API |
| `operator` | Operações diárias de verificação | Executa verificações de API, SmartScan, biometria, predefinições e jobs de SmartBatch, SmartLinks e atualizações operacionais de frota | Não pode gerenciar equipes, faturamento ou chaves de API, nem excluir configurações essenciais |
| `report_builder` | Criador de modelos de documentos | Cria modelos de SmartReport e configurações de lote (`smartReportsTemplates` e `smartReportsBatch`) | Nenhum acesso a resultados de relatórios executados (`smartReportsResults`), dados pessoais dos solicitantes, chaves de API ou faturamento (`allowAccessRequests: false`) |
| `viewer` | Auditor estritamente somente leitura | Acesso somente leitura a painéis, registros, status de monitoramento, resumos de uso e relatórios sem dados pessoais | Nenhuma alteração, execução, exportação ou controle administrativo |

### Normalização de slugs de função legados

| Slug legado | Função canônica correspondente |
| --- | --- |
| `administrador` | `admin` |
| `desarrollador` | `developer` |
| `contabilidad` | `finance` |
| `empleado` | `operator` |
| *Qualquer string não reconhecida* | `viewer` (menor privilégio por segurança) |

> **TIP: Precisa da matriz completa dos 27 módulos?**
Consulte [API, matriz de permissões e referência MCP](/verifik-pt/team-and-access/api-and-permissions-reference) para ver todas as chaves de recurso dos módulos, códigos de ação (`RCUDEAXKLM`), lista de endpoints, catálogo de erros e as 24 ferramentas MCP.

---

## Funções personalizadas e políticas de endpoints

Administradores e proprietários do workspace podem consultar todas as predefinições integradas, duplicar uma como ponto de partida ou criar funções personalizadas com políticas de URL por endpoint (`mode: "all" | "allowlist" | "blocklist"`).

#### cURL

```bash
# 1. Inspect the live catalog (resources, actions, built-in presets, custom roles)
curl -X GET https://api.verifik.co/v2/client-roles/catalog \
  -H "Authorization: Bearer $VERIFIK_JWT"

# 2. Duplicate a built-in role preset (for example report_builder or operator)
curl -X POST https://api.verifik.co/v2/client-roles/report_builder/duplicate \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Senior Template Designer",
    "slug": "senior-template-designer",
    "description": "Designs SmartReport templates with export preview access"
  }'

# 3. Create a custom role with an endpoint allowlist policy
curl -X POST https://api.verifik.co/v2/client-roles \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Colombia KYC Reviewer",
    "basedOn": "compliance_officer",
    "allowAccessRequests": true,
    "requestableResources": ["smartReportsResults", "smartBusinessRecords"],
    "endpointPolicy": {
      "mode": "allowlist",
      "features": ["/v2/co/cedula", "/v2/co/runt/vehiculo", "/v2/smart-reports"]
    }
  }'
```

#### JavaScript

```javascript
const headers = {
  Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
  "Content-Type": "application/json",
};

// Create a country-restricted KYC Reviewer custom role
const response = await fetch("https://api.verifik.co/v2/client-roles", {
  method: "POST",
  headers,
  body: JSON.stringify({
    name: "Colombia KYC Reviewer",
    basedOn: "compliance_officer",
    allowAccessRequests: true,
    requestableResources: ["smartReportsResults", "smartBusinessRecords"],
    endpointPolicy: {
      mode: "allowlist",
      features: ["/v2/co/cedula", "/v2/co/runt/vehiculo", "/v2/smart-reports"],
    },
  }),
});

const { data } = await response.json();
console.log("Created role:", data._id);
```

---

## Solicitações de acesso just-in-time (JIT) e revogação

Quando um colaborador tenta acessar um recurso restrito ou o orçamento da subequipe se esgota, a Verifik retorna `403` com `canRequestAccess: true` (a menos que isso esteja desativado na função, como em `report_builder`, em que `allowAccessRequests` é `false` por padrão).

1. **Enviar uma solicitação (`POST /v2/staff-access-requests`)**: `type` aceita `"resource_access"`, `"role_upgrade"` ou `"budget_increase"`, com duração solicitada de `"24h"`, `"7d"`, `"30d"` ou `"permanent"`.
2. **Consultar as próprias solicitações (`GET /v2/staff-access-requests/mine`)** ou **cancelá-las (`POST /v2/staff-access-requests/:id/cancel`)**.
3. **Aprovação/rejeição por escopo**:
   - Proprietários do workspace e administradores com `team.readAll` revisam todas as solicitações do workspace.
   - Líderes `team_manager` podem aprovar ou rejeitar solicitações **somente** de colaboradores das próprias subequipes, das adicionais ou das descendentes (caso contrário, `403 team_out_of_scope`).
4. **Revogação imediata**:
   - Chame `POST /v2/staff-access-requests/:id/revoke` (ou `DELETE /v2/staff/:id/grants/:grantId`) para expirar imediatamente uma concessão temporária.
   - Chame `POST /v2/staff/:id/revoke-session` para trocar o `JWTPhrase` do colaborador e invalidar imediatamente todos os JWTs ativos dele.

#### cURL

```bash
# Staff submits a 7-day temporary access request
curl -X POST https://api.verifik.co/v2/staff-access-requests \
  -H "Authorization: Bearer $STAFF_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "resource_access",
    "requestedResource": "smartReportsResults",
    "requestedAction": "read",
    "requestedDuration": "7d",
    "reason": "Temporary incident audit for Colombia November batch"
  }'

# Team Manager or Admin approves or revokes the request
curl -X POST https://api.verifik.co/v2/staff-access-requests/<REQUEST_ID>/approve \
  -H "Authorization: Bearer $MANAGER_JWT" \
  -H "Content-Type: application/json" \
  -d '{"reviewNotes": "Approved for Q4 reconciliation"}'

curl -X POST https://api.verifik.co/v2/staff-access-requests/<REQUEST_ID>/revoke \
  -H "Authorization: Bearer $MANAGER_JWT"
```

#### JavaScript

```javascript
// Approve a pending access request as a Team Manager or Admin
await fetch(
  `https://api.verifik.co/v2/staff-access-requests/${requestId}/approve`,
  {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.MANAGER_JWT}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ reviewNotes: "Approved for Q4 reconciliation" }),
  }
);

// Immediately revoke a staff member's active JWT sessions
await fetch(`https://api.verifik.co/v2/staff/${staffId}/revoke-session`, {
  method: "POST",
  headers: { Authorization: `Bearer ${process.env.MANAGER_JWT}` },
});
```

---

## Trilha de auditoria imutável de RBAC e equipes

Toda alteração sensível à segurança registra um documento `StaffAuditLog` imutável com a identidade do autor, o recurso de destino, o contexto da subequipe, o endereço IP, o user agent e metadados estruturados das diferenças.

- **Endpoint**: `GET https://api.verifik.co/v2/staff-audit-logs`
- **Permissão necessária**: `team.read`
- **Visibilidade por escopo**: administradores globais (`team.readAll`) veem todos os logs do workspace; chamadores `team_manager` veem apenas eventos ligados às subequipes que gerenciam (`team` + `additionalTeams` + descendentes) ou acionados por eles mesmos.
- **Parâmetros de consulta**:
  - `team`: filtrar pelo ObjectId da subequipe
  - `action`: filtrar pela ação exata do evento (por exemplo, `staff.update`, `staff.invite`, `team.create`, `team.api_key_create`, `access_request.approve`, `smart_report.signed_download`)
  - `resourceType`: `staff` | `team` | `clientRole` | `staffAccessRequest` | `clientSettings` | `smartReport` | `smartReportTemplate` | `batchConfiguration`
  - `startDate`, `endDate`: limites de data/hora em ISO-8601
  - `page`, `limit`: paginação (`limit <= 200`)
  - `format`: `json` (padrão) ou `csv` (neutraliza prefixos de fórmula de planilha `=`, `+`, `-`, `@`, tabulação, CR)

```json
{
  "data": [
    {
      "_id": "6741f09a2b3c4d5e6f708111",
      "client": "674011112222333344445555",
      "team": "6740aaaa1111222233334444",
      "actorType": "staff",
      "actorEmail": "latam-lead@company.com",
      "action": "access_request.approve",
      "resourceType": "staffAccessRequest",
      "resourceId": "6741ef102b3c4d5e6f708001",
      "ipAddress": "198.51.100.12",
      "createdAt": "2026-11-27T18:22:10.412Z"
    }
  ],
  "meta": { "page": 1, "limit": 50, "total": 1 }
}
```

## Próximos passos

- [Subequipes, hierarquia e visibilidade por escopo](/verifik-pt/team-and-access/sub-teams-and-visibility)
- [Guia de configuração corporativa para vários países](/verifik-pt/team-and-access/multi-country-setup-guide)
- [API, matriz completa e referência MCP](/verifik-pt/team-and-access/api-and-permissions-reference)
