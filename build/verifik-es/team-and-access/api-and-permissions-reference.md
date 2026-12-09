# Referencia de API, Matriz de Permisos y MCP

> Matriz completa de permisos (27 módulos por 8 roles), endpoints REST, catálogo estructurado de errores y 24 herramientas MCP para control de acceso.
> Canonical docs: https://docs.verifik.co/verifik-es/team-and-access/api-and-permissions-reference/

Consulta esta referencia técnica para revisar cada clave de recurso, código compacto de acción, endpoint REST, respuesta de error y herramienta MCP del sistema RBAC y Sub-Equipos de Verifik.

---

## Leyenda de Códigos de Acción

Verifik evalúa cada permiso por tupla `(resource, action)` sobre **27 recursos** y **10 acciones granulares**:

| Código | Acción | Significado |
| --- | --- | --- |
| `R` | `read` | Leer tableros, registros, configuraciones o bitácoras |
| `C` | `create` | Crear registros, invitaciones, equipos, presets o ejecuciones |
| `U` | `update` | Editar registros, plantillas, roles o políticas de equipo |
| `D` | `delete` | Eliminar registros, plantillas, equipos o revocar API keys |
| `E` | `execute` | Ejecutar consultas pagadas, SmartScan, biometría o SmartBatches |
| `A` | `approve` | Aprobar o rechazar KYC, KYB, alertas o solicitudes JIT |
| `X` | `export` | Exportar CSV/XLSX, descargar PDFs y crear enlaces firmados |
| `K` | `manageKeys` | Emitir o gestionar API keys y secretos |
| `L` | `readAll` | Omitir aislamiento por equipo (`teamScopedVisibility`) en todo el workspace |
| `M` | `manageOwnTeam` | Administrar miembros, sub-equipos hijos, presupuestos y solicitudes dentro de equipos propios (`team_manager`) |

---

## Matriz Completa por Defecto (27 Recursos × 8 Roles)

Cada columna corresponde exactamente a `DEFAULT_MATRIX_CODES` en el backend de Verifik:

| Grupo | Clave de Recurso | Admin | Team Manager | Compliance | Developer | Finance | Operator | Doc Builder | Viewer |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Home** | `home` | `RU` | `RU` | `R` | `R` | `R` | `R` | `R` | `R` |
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
| **Billing & Plans** | `billingCredits` | `RCUDX` | — | — | — | `RCUDX` | — | — | — |
| **Billing & Plans** | `billingSubscriptions` | `RCUD` | — | — | — | `RCUD` | — | — | — |
| **Billing & Plans** | `billingUsage` | `RCUDX` | `RX` | `R` | `R` | `RCUDX` | — | — | `R` |
| **Developers** | `apiKeys` | `RCDK` | — | — | `RCK` | — | — | — | — |
| **Workspace & Team** | `team` | `RCUDALM` | `RCUDAM` | — | — | — | — | — | — |
| **Workspace & Team** | `workspaceSettings` | `RUK` | `R` | `R` | `R` | `R` | `R` | `R` | `R` |

> **INFO: Garantía Owner-only**
`workspaceSettings.delete` se fuerza a `false` durante la normalización para todo rol de Staff (incluido `admin`). Solo el **Workspace Owner** puede eliminar configuraciones de cuenta.

---

## Endpoints REST Principales

URL base: `https://api.verifik.co` (rutas `/v2/...` idénticas en `https://ai.verifik.co` con Bearer JWT).

### Staff, Roles, Sub-Equipos y Solicitudes

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/v2/staff/me/permissions` | Matriz efectiva, equipos, política CECO y permisos de solicitud |
| `GET` / `POST` | `/v2/staff` | Listar o invitar Staff (`role`, `customRole`, `team`, `additionalTeams`) |
| `PUT` / `DELETE` | `/v2/staff/:id` | Actualizar roles/equipos/overrides o eliminar miembro |
| `POST` | `/v2/staff/:id/revoke-session` | Rotar `JWTPhrase` del staff e invalidar tokens activos |
| `DELETE` | `/v2/staff/:id/grants/:grantId` | Revocar permiso temporal de inmediato |
| `GET` / `POST` | `/v2/client-roles/catalog`, `/v2/client-roles` | Consultar catálogo, crear, duplicar (`/:id/duplicate`), editar o eliminar roles |
| `GET` / `POST` / `PUT` / `DELETE` | `/v2/teams`, `/v2/teams/:id` | Gestionar Sub-Equipos, `parentTeam`, presupuestos y políticas CECO |
| `POST` | `/v2/teams/:id/boost` | Agregar incremento temporal o recurrente al presupuesto |
| `POST` | `/v2/teams/:id/api-keys` | Emitir API Key vinculada al Sub-Equipo (`{ clientId, teamId }`) |
| `POST` | `/v2/teams/:id/assign` | Asignar recursos o activar `visibility: "workspace"` |
| `POST` / `GET` | `/v2/staff-access-requests` | Crear, listar (`/mine`), aprobar (`/approve`), rechazar (`/reject`), cancelar (`/cancel`) o revocar (`/revoke`) |
| `GET` | `/v2/staff-audit-logs` | Consultar o exportar bitácora inmutable (`format=json|csv`) |
| `GET` / `POST` | `/v2/cost-centers` | Listar o crear Centros de Costo (CECO) |
| `GET` | `/v2/usage/cost-center-statement` | Estado de cuenta mensual por CECO y Sub-Equipo (`json`, `csv`, `xlsx`) |
| `POST` | `/v2/smart-reports/:id/signed-link` | Generar URL temporal firmada HMAC para PDF (máx. `86400`s) |
| `GET` | `/v2/smart-reports/:id/download` | Descargar PDF por firma temporal (`sig` + `exp`) o Bearer JWT |

---

## Catálogo Estructurado de Errores

| HTTP | Mensaje / Código | Causa y Solución |
| --- | --- | --- |
| `403` | `insufficient_staff_permissions` | Falta `(resource, action)`. Incluye `canRequestAccess` indicando si se permite solicitar acceso temporal (`false` en `report_builder`). |
| `403` | `owner_only` | Acción reservada para el Workspace Owner o SuperAdmin. |
| `403` | `cannot_escalate_permissions` | Intento de asignar permisos superiores al techo propio del actor. |
| `403` | `team_out_of_scope` | Lectura, escritura, invitación o aprobación fuera del sub-árbol propio (`team` + `additionalTeams` + descendientes). |
| `403` | `team_api_key_required` | `staffAccessPolicy.requireTeamApiKeys` activo y la petición usó un token global sin `teamId`. |
| `403` | `team_paused` | El Sub-Equipo está pausado (`status: "paused"`). |
| `403` | `team_budget_exceeded` | Presupuesto mensual agotado en modo `"hard"` (incluye metadata para solicitar o aplicar boost). |
| `403` | `team_feature_budget_exceeded` | Límite por endpoint específico (`featureBudgets`) alcanzado. |
| `400` | `cost_center_not_allowed_for_team` | Header `x-cost-center` fuera de `allowedCostCenters` / `defaultCostCenter` con `enforceCostCenter: true`. |

---

## Integración con Agentes AI vía MCP (`https://ai.verifik.co/mcp`)

Todas las operaciones de Equipos, Roles, Staff, Solicitudes JIT, Auditoría, CECOs y Enlaces Firmados están disponibles como **24 herramientas MCP autenticadas con Bearer JWT**.

#### Configuración Claude / Cursor / Gemini

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://ai.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer TU_VERIFIK_JWT"
      }
    }
  }
}
```

#### Llamada directa JSON-RPC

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

### Catálogo de las 24 Herramientas MCP de Equipos y RBAC

| Categoría | Herramienta MCP | Endpoint HTTP | Propósito |
| --- | --- | --- | --- |
| **Sub-Equipos** | `teams_list` | `GET /v2/teams` | Listar Sub-Equipos, gasto mensual y miembros |
| **Sub-Equipos** | `teams_create` | `POST /v2/teams` | Crear Sub-Equipo (`parentTeam`, CECO, presupuesto, política) |
| **Sub-Equipos** | `teams_update` | `PUT /v2/teams/{id}` | Actualizar jerarquía, presupuesto, CECO o miembros |
| **Sub-Equipos** | `teams_delete` | `DELETE /v2/teams/{id}` | Eliminar Sub-Equipo con reasignación opcional |
| **Sub-Equipos** | `teams_assign_resources` | `POST /v2/teams/{id}/assign` | Asignar activos en lote o marcar `visibility: "workspace"` |
| **Sub-Equipos** | `teams_create_api_key` | `POST /v2/teams/{id}/api-keys` | Generar API Key acotada (`{ clientId, teamId }`) |
| **Roles** | `roles_catalog` | `GET /v2/client-roles/catalog` | Obtener recursos, 8 presets y roles personalizados |
| **Roles** | `roles_create` | `POST /v2/client-roles` | Crear rol personalizado |
| **Roles** | `roles_update` | `PUT /v2/client-roles/{id}` | Actualizar rol personalizado |
| **Roles** | `roles_duplicate` | `POST /v2/client-roles/{id}/duplicate` | Clonar preset o rol personalizado |
| **Roles** | `roles_delete` | `DELETE /v2/client-roles/{id}` | Eliminar rol personalizado |
| **Staff** | `staff_list` | `GET /v2/staff` | Listar miembros de Staff del workspace/equipo |
| **Staff** | `staff_invite` | `POST /v2/staff` | Invitar miembro con rol, `team` y `additionalTeams` |
| **Staff** | `staff_update` | `PUT /v2/staff/{id}` | Actualizar rol, `team`, `additionalTeams` u overrides |
| **Staff** | `staff_my_permissions` | `GET /v2/staff/me/permissions` | Inspeccionar matriz efectiva y políticas del token actual |
| **Solicitudes** | `access_requests_list` | `GET /v2/staff-access-requests` | Listar solicitudes JIT pendientes e históricas |
| **Solicitudes** | `access_requests_approve` | `POST /v2/staff-access-requests/{id}/approve` | Aprobar solicitud y activar permiso o boost |
| **Solicitudes** | `access_requests_reject` | `POST /v2/staff-access-requests/{id}/reject` | Rechazar solicitud pendiente |
| **Solicitudes** | `access_requests_revoke` | `POST /v2/staff-access-requests/{id}/revoke` | Revocar permiso temporal de inmediato |
| **CECOs** | `cost_centers_list` | `GET /v2/cost-centers` | Listar Centros de Costo activos |
| **CECOs** | `cost_centers_create` | `POST /v2/cost-centers` | Crear Centro de Costo (CECO) |
| **Uso** | `usage_cost_center_statement` | `GET /v2/usage/cost-center-statement` | Exportar estado mensual CECO + Sub-Equipo (`json`/`csv`) |
| **Auditoría** | `staff_audit_logs_list` | `GET /v2/staff-audit-logs` | Consultar bitácora inmutable acotada al equipo |
| **SmartReports** | `smart_report_create_signed_link` | `POST /v2/smart-reports/{id}/signed-link` | Emitir URL temporal firmada HMAC para PDF (máx. 24h) |
