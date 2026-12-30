# API, matriz de permissões e referência MCP

> Matriz completa de permissões RBAC (27 módulos por 8 funções), referência de endpoints REST, catálogo de erros estruturados e 24 ferramentas MCP para controle de acesso automatizado.
> Canonical docs: https://docs.verifik.co/verifik-pt/team-and-access/api-and-permissions-reference/

Use esta referência para consultar cada chave de recurso, código de ação, endpoint REST, resposta de erro estruturada e ferramenta MCP do RBAC de Staff e das Sub-Teams da Verifik.

---

## Legenda dos códigos de ação

A Verifik avalia permissões por par `(resource, action)` em **27 recursos** e **10 ações granulares**:

| Code | Chave da ação | Significado |
| --- | --- | --- |
| `R` | `read` | Ver painéis, registros, configurações ou logs |
| `C` | `create` | Criar registros, convites, equipes, predefinições ou execuções |
| `U` | `update` | Editar registros, modelos, funções ou políticas de equipe existentes |
| `D` | `delete` | Excluir registros, modelos, equipes ou revogar chaves de API |
| `E` | `execute` | Executar consultas pagas, SmartScan, biometria ou SmartBatch |
| `A` | `approve` | Aprovar ou rejeitar dossiês de KYC, empresas de KYB, alertas ou pedidos de acesso JIT |
| `X` | `export` | Exportar relatórios CSV/XLSX, gerar/enviar/baixar PDFs, criar links assinados |
| `K` | `manageKeys` | Gerar e gerenciar chaves de API, segredos de webhook ou chaves do espaço de trabalho |
| `L` | `readAll` | Ignorar o isolamento de leitura das Sub-Teams (`teamScopedVisibility`) em todo o espaço de trabalho |
| `M` | `manageOwnTeam` | Gerenciar membros, subequipes, orçamentos e pedidos JIT nas próprias equipes (`team_manager`) |

---

## Matriz padrão completa: 27 recursos × 8 funções

Cada coluna corresponde a `DEFAULT_MATRIX_CODES` no mecanismo de autorização da Verifik:

| Grupo | Chave do recurso | Admin | Gestor de equipe | Conformidade | Desenvolvedor | Financeiro | Operador | Criador de docs | Leitor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Início** | `home` | `RU` | `RU` | `R` | `R` | `R` | `R` | `R` | `R` |
| **SmartCheck** | `smartCheckPlayground` | `RCUDE` | `RCUDE` | `RE` | `RCUDE` | — | `RCE` | — | — |
| **SmartCheck** | `smartCheckLists` | `RCUDE` | `RCUDE` | `RCE` | `RCUDE` | — | `RCUE` | — | `R` |
| **SmartCheck** | `smartCheckHistory` | `RX` | `RX` | `RX` | `R` | `RX` | `R` | — | `R` |
| **SmartReports** | `smartReportsTemplates` | `RCUDX` | `RCUDX` | `RX` | `RCUDX` | — | `R` | `RCUDX` | `R` |
| **SmartReports** | `smartReportsBatch` | `RCUDEX` | `RCUDEX` | `RCEX` | `RCUDE` | — | `RCEX` | `RCUD` | `R` |
| **SmartReports** | `smartReportsResults` | `RX` | `RX` | `RX` | `R` | — | `RX` | — | `R` |
| **SmartFleet** | `smartFleetAssets` | `RCUDEX` | `RCUDE` | `RX` | `RCUDE` | — | `RCUE` | — | `R` |
| **SmartFleet** | `smartFleetRules` | `RCUDAX` | `RCUDA` | `RAX` | `RCUD` | — | `RA` | — | `R` |
| **SmartEnroll** | `smartEnrollProjects` | `RCUD` | `RCUD` | `R` | `RCUD` | — | `R` | — | `R` |
| **SmartEnroll** | `smartEnrollRecords` | `RUDAX` | `RUAX` | `RUAX` | `RU` | — | `R` | — | `R` |
| **SmartEnroll** | `smartEnrollScan` | `RCUDE` | `RCUDE` | `RE` | `RCUDE` | — | `RCE` | — | `R` |
| **SmartEnroll** | `smartEnrollBiometrics` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `RCE` | — | `R` |
| **SmartBusiness** | `smartBusinessProjects` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `R` | — | `R` |
| **SmartBusiness** | `smartBusinessRecords` | `RUDAX` | `RUAX` | `RUAX` | `R` | — | `R` | — | `R` |
| **HumanAuthn** | `humanAuthn` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `R` | — | `R` |
| **Smart Access** | `smartAccess` | `RCUD` | `RCUD` | `R` | `RCUD` | — | `R` | — | `R` |
| **Smart Link** | `smartLinks` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `RCE` | — | `R` |
| **SmartMonitor** | `smartMonitorStatus` | `RCUD` | `RCUD` | `R` | `RCUD` | — | `R` | — | `R` |
| **SmartMonitor** | `smartMonitorWebhooks` | `RCUDK` | `RCUD` | — | `RCUDK` | — | — | — | — |
| **SmartTools** | `smartTools` | `RCE` | `RCE` | — | `RCE` | — | `RCE` | — | — |
| **Faturamento e planos** | `billingCredits` | `RCUDX` | — | — | — | `RCUDX` | — | — | — |
| **Faturamento e planos** | `billingSubscriptions` | `RCUD` | — | — | — | `RCUD` | — | — | — |
| **Faturamento e planos** | `billingUsage` | `RCUDX` | `RX` | `R` | `R` | `RCUDX` | — | — | `R` |
| **Desenvolvedores** | `apiKeys` | `RCDK` | — | — | `RCK` | — | — | — | — |
| **Workspace e equipe** | `team` | `RCUDALM` | `RCUDAM` | — | — | — | — | — | — |
| **Workspace e equipe** | `workspaceSettings` | `RUK` | `R` | `R` | `R` | `R` | `R` | `R` | `R` |

> **INFO: Exclusivo do proprietário**
`workspaceSettings.delete` é removido na normalização e **nunca** pode ser concedido a uma função de Staff (nem `admin`). Excluir uma configuração do espaço exige um token de **Workspace Owner**.

---

## Referência rápida dos endpoints da API REST

URL base: `https://api.verifik.co` (rotas `/v2/...` idênticas em `https://ai.verifik.co` com Bearer JWT).

### Colaboradores e sessões

| Método | Caminho | Descrição |
| --- | --- | --- |
| `GET` | `/v2/staff/me/permissions` | Consulta a matriz efetiva, equipes, política de CECO e de solicitações de quem chama |
| `GET` | `/v2/staff` | Lista o pessoal do espaço de trabalho (limitado para `team_manager`) |
| `POST` | `/v2/staff` | Convidar colaborador (`role`, `customRole`, `team`, `additionalTeams`) |
| `POST` | `/v2/staff/reinvite` | Reenviar e-mail de convite do colaborador |
| `GET` | `/v2/staff/:id` | Exibir um colaborador |
| `PUT` | `/v2/staff/:id` | Atualiza função, `team`, `additionalTeams` ou `customPermissions` |
| `POST` | `/v2/staff/:id/revoke-session` | Troca o `JWTPhrase` para invalidar todos os tokens ativos |
| `DELETE` | `/v2/staff/:id/grants/:grantId` | Revoga imediatamente uma concessão temporária |
| `DELETE` | `/v2/staff/:id` | Remover colaborador |

### Funções personalizadas e catálogo do sistema

| Método | Caminho | Descrição |
| --- | --- | --- |
| `GET` | `/v2/client-roles/resources` | Lista os 27 recursos e as 10 ações |
| `GET` | `/v2/client-roles/catalog` | Obtém recursos, funções predefinidas e personalizadas |
| `GET` | `/v2/client-roles` | Lista as funções personalizadas |
| `POST` | `/v2/client-roles` | Criar função personalizada (`permissions`, `endpointPolicy`, `allowAccessRequests`) |
| `POST` | `/v2/client-roles/:id/duplicate` | Clona qualquer função predefinida ou personalizada |
| `PUT` | `/v2/client-roles/:id` | Atualizar função personalizada |
| `DELETE` | `/v2/client-roles/:id` | Exclui função personalizada (com reatribuição opcional) |

### Subequipes, orçamentos, chaves de API e atribuições

| Método | Caminho | Descrição |
| --- | --- | --- |
| `GET` | `/v2/teams` | Lista Sub-Teams (`parentTeam`, gasto, número de membros) |
| `GET` | `/v2/teams/:id` | Mostra detalhes da Sub-Team |
| `POST` | `/v2/teams` | Criar subequipe (`parentTeam`, `monthlyBudget`, bloqueios de CECO, `endpointPolicy`) |
| `PUT` | `/v2/teams/:id` | Atualiza configurações, membros ou hierarquia da Sub-Team |
| `POST` | `/v2/teams/:id/boost` | Adiciona reforço de orçamento único ou mensal recorrente |
| `POST` | `/v2/teams/:id/api-keys` | Gera um JWT de chave de API restrito à Sub-Team (`{ clientId, teamId }`) |
| `POST` | `/v2/teams/:id/assign` | Atribui recursos em massa ou define `visibility: "workspace"` (`team.readAll`) |
| `DELETE` | `/v2/teams/:id` | Excluir subequipe (revincula as filhas, limpa `additionalTeams`) |

### Solicitações de acesso, logs de auditoria, CECOs e links assinados

| Método | Caminho | Descrição |
| --- | --- | --- |
| `POST` | `/v2/staff-access-requests` | Envia pedido JIT (`resource_access`, `role_upgrade`, `budget_increase`) |
| `GET` | `/v2/staff-access-requests/mine` | Lista os próprios pedidos de acesso |
| `GET` | `/v2/staff-access-requests` | Lista pedidos pendentes e anteriores do espaço ou da equipe |
| `POST` | `/v2/staff-access-requests/:id/approve` | Aprova o pedido e ativa a concessão ou o reforço de orçamento |
| `POST` | `/v2/staff-access-requests/:id/reject` | Rejeita um pedido pendente |
| `POST` | `/v2/staff-access-requests/:id/cancel` | Cancela o próprio pedido pendente |
| `POST` | `/v2/staff-access-requests/:id/revoke` | Revoga imediatamente uma concessão temporária aprovada |
| `GET` | `/v2/staff-audit-logs` | Consulta ou exporta a trilha de auditoria imutável de RBAC e equipes (`json` ou `csv`) |
| `PUT` | `/v2/client-settings/:id` | Configurar `staffAccessPolicy` (`teamScopedVisibility`, `requireTeamApiKeys`) |
| `GET` / `POST` | `/v2/cost-centers` | Lista ou cria centros de custo (CECOs) |
| `GET` | `/v2/usage/cost-center-statement` | Extrato mensal de uso por CECO e subequipe (`json`, `csv`, `xlsx`) |
| `POST` | `/v2/smart-reports/:id/signed-link` | Gerar URL de download de PDF assinada com HMAC de curta duração (máx. `86400`s) |
| `GET` | `/v2/smart-reports/:id/download` | Baixa o PDF (parâmetros HMAC `sig` + `exp` ou Bearer JWT) |

---

## Referência de erros estruturados

| HTTP | `message` do erro / motivo | Quando ocorre e como resolver |
| --- | --- | --- |
| `403` | `insufficient_staff_permissions` | Quem chama não tem `(resource, action)`. Inclui o booleano `canRequestAccess` para a interface ou os agentes saberem se `POST /v2/staff-access-requests` é permitido (`false` para `report_builder`). |
| `403` | `owner_only` | A operação exige Workspace Owner ou SuperAdmin (por exemplo, excluir `ClientSettings`). |
| `403` | `cannot_escalate_permissions` | Um membro do Staff tentou criar ou atribuir permissões acima das próprias. |
| `403` | `team_out_of_scope` | Leitura, escrita, convite ou aprovação entre equipes fora do escopo `team` + `additionalTeams` + `parentTeam` de quem chama. |
| `403` | `team_api_key_required` | O espaço tem `staffAccessPolicy.requireTeamApiKeys: true` e quem chamou usou um token de cliente comum em vez de uma chave de API da Sub-Team. |
| `403` | `team_paused` | O `status` da Sub-Team de destino é `"paused"`. Reative-a para voltar a permitir execuções. |
| `403` | `team_budget_exceeded` | Limite mensal de créditos da equipe atingido no modo `"hard"`. A resposta inclui os dados para solicitar ou aplicar `POST /v2/teams/:id/boost`. |
| `403` | `team_feature_budget_exceeded` | Limite por prefixo de endpoint (`featureBudgets`) atingido para a equipe de destino. |
| `400` | `cost_center_not_allowed_for_team` | O cabeçalho `x-cost-center` solicitado está fora de `allowedCostCenters` / `defaultCostCenter` da Sub-Team com `enforceCostCenter: true`. |

---

## Integração com agentes de IA e MCP {#ai-agent--mcp-integration}

Todas as operações de equipes, funções, Staff, pedidos de acesso, log de auditoria, centros de custo, extratos CECO e links assinados são publicadas como ferramentas MCP com autenticação Bearer em **`https://ai.verifik.co/mcp`**, para que agentes como Claude, Cursor, Gemini e Grok automatizem com segurança a configuração em vários países.

> **WARNING: Bearer JWT obrigatório no MCP**
As ferramentas MCP `TeamRBAC` exigem seu próprio Bearer JWT da Verifik (`VERIFIK_JWT`) e nunca ficam expostas sem autenticação nem em rotas anônimas de cobrança x402.

#### Configuração MCP para Claude / Cursor / Gemini

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://ai.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_JWT"
      }
    }
  }
}
```

#### Chamada JSON-RPC direta

```bash
curl -X POST https://ai.verifik.co/mcp \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "usage_cost_center_statement",
      "arguments": { "period": "2026-11", "format": "json" }
    }
  }'
```

### Catálogo completo das 24 ferramentas MCP de Team e RBAC

| Categoria | Nome da ferramenta MCP | Mapeamento HTTP | Finalidade |
| --- | --- | --- | --- |
| **Subequipes** | `teams_list` | `GET /v2/teams` | Lista Sub-Teams, gasto mensal e membros |
| **Subequipes** | `teams_create` | `POST /v2/teams` | Criar subequipe (`parentTeam`, bloqueio de CECO, orçamento, política) |
| **Subequipes** | `teams_update` | `PUT /v2/teams/{id}` | Atualiza hierarquia, orçamento, bloqueio de CECO ou membros da Sub-Team |
| **Subequipes** | `teams_delete` | `DELETE /v2/teams/{id}` | Exclui Sub-Team com reatribuição opcional |
| **Subequipes** | `teams_assign_resources` | `POST /v2/teams/{id}/assign` | Atribui recursos em massa ou define `visibility: "workspace"` |
| **Subequipes** | `teams_create_api_key` | `POST /v2/teams/{id}/api-keys` | Gera um JWT de chave de API da Sub-Team `{ clientId, teamId }` |
| **Funções** | `roles_catalog` | `GET /v2/client-roles/catalog` | Obtém recursos, 8 predefinições do sistema e funções personalizadas |
| **Funções** | `roles_create` | `POST /v2/client-roles` | Cria uma função personalizada |
| **Funções** | `roles_update` | `PUT /v2/client-roles/{id}` | Atualiza uma função personalizada existente |
| **Funções** | `roles_duplicate` | `POST /v2/client-roles/{id}/duplicate` | Clona uma função predefinida ou personalizada |
| **Funções** | `roles_delete` | `DELETE /v2/client-roles/{id}` | Exclui uma função personalizada |
| **Colaboradores** | `staff_list` | `GET /v2/staff` | Lista o pessoal do espaço ou da equipe |
| **Colaboradores** | `staff_invite` | `POST /v2/staff` | Convida pessoal com função, `team` e `additionalTeams` |
| **Colaboradores** | `staff_update` | `PUT /v2/staff/{id}` | Atualiza função, `team`, `additionalTeams` ou exceções |
| **Colaboradores** | `staff_my_permissions` | `GET /v2/staff/me/permissions` | Consulta a matriz RBAC efetiva e a política de quem chama |
| **Solicitações de acesso** | `access_requests_list` | `GET /v2/staff-access-requests` | Lista pedidos de acesso JIT pendentes e anteriores |
| **Solicitações de acesso** | `access_requests_approve` | `POST /v2/staff-access-requests/{id}/approve` | Aprova o pedido e ativa a concessão ou o reforço |
| **Solicitações de acesso** | `access_requests_reject` | `POST /v2/staff-access-requests/{id}/reject` | Rejeita um pedido de acesso pendente |
| **Solicitações de acesso** | `access_requests_revoke` | `POST /v2/staff-access-requests/{id}/revoke` | Revoga imediatamente uma concessão temporária ativa |
| **Centros de custo** | `cost_centers_list` | `GET /v2/cost-centers` | Lista os códigos CECO ativos |
| **Centros de custo** | `cost_centers_create` | `POST /v2/cost-centers` | Cria um código de centro de custo |
| **Uso** | `usage_cost_center_statement` | `GET /v2/usage/cost-center-statement` | Exportar extrato mensal por CECO + subequipe (`json`/`csv`) |
| **Auditoria** | `staff_audit_logs_list` | `GET /v2/staff-audit-logs` | Consultar eventos imutáveis de auditoria RBAC por equipe |
| **SmartReports** | `smart_report_create_signed_link` | `POST /v2/smart-reports/{id}/signed-link` | Gerar link de PDF assinado com HMAC de curta duração (máx. 24h) |
