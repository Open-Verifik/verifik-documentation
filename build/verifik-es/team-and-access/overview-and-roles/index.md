# Resumen de Equipos y Roles del Sistema

> Guía completa del modelo RBAC de Staff de Verifik — actores, flujo de evaluación, 8 roles del sistema, roles personalizados, políticas por endpoint, solicitudes JIT y bitácora de auditoría.
> Canonical docs: https://docs.verifik.co/verifik-es/team-and-access/overview-and-roles/

Los espacios de trabajo de Verifik separan la propiedad de facturación (**Workspace Owner**) de los operadores humanos delegados (**Staff**) y las credenciales de máquina acotadas (**API Keys de Sub-Equipo**). Cada solicitud protegida `/v2/...` atraviesa una cadena determinista de control de acceso que combina **RBAC por módulo y acción**, **listas blancas/negras por endpoint**, **visibilidad y presupuestos por Sub-Equipo**, **reglas de Centro de Costos (CECO)**, **permisos temporales Just-in-Time (JIT)** y una **bitácora de auditoría inmutable**.

> **INFO: Compatibilidad retroactiva sin impacto**
Las cuentas que aún no configuran políticas RBAC, roles personalizados o Sub-Equipos siguen operando sin cambios ni disrupciones:
- Los **Workspace Owners** y **SuperAdmins** omiten topes de rol, filtros de equipo y límites presupuestales.
- Las **cuentas sin configuración** (`ClientSettings` ausente o `staffAccessPolicy.teamScopedVisibility` desactivado) no reciben filtros por equipo en lecturas ni escrituras.
- Los **slugs heredados en español** (`administrador`, `desarrollador`, `contabilidad`, `empleado`) se normalizan automáticamente a sus equivalentes canónicos.
- Los **JWT de sesión de usuario final** (como sesiones de SmartEnroll o SmartAccess sin `staffId`) pasan limpiamente el middleware RBAC de staff mientras siguen bloqueados en endpoints `owner_only`.

---

## Actores y Tipos de Token

| Actor / Credencial | Estructura del JWT | Comportamiento de Rol y Alcance | Uso Típico |
| --- | --- | --- | --- |
| **Workspace Owner** | `clientId` sin `staffId` ni `teamId` | Permisos totales (`*`), puede eliminar ajustes del workspace y gestionar todos los equipos/roles | Dueño de cuenta, administrador raíz de seguridad y facturación |
| **Miembro de Staff** | `clientId` + `staffId` | Sujeto a matriz efectiva (rol/override/grants JIT), política de endpoints y alcance de Sub-Equipo | Usuarios humanos del portal, líderes de país, auditores |
| **API Key de Sub-Equipo** | `clientId` + `teamId` | Vinculada al `monthlyBudget`, `endpointPolicy`, bloqueo CECO y propiedad de un Sub-Equipo | Microservicios backend, workers por país, procesos batch |
| **JWT de Usuario Final** | Sesión sin `staffId` (`appRegistrationId`, etc.) | Exento de verificación de permisos de staff; bloqueado en rutas `owner_only` | Flujos KYC, biometría y acceso de usuarios finales |

---

## Cadena de Evaluación de Acceso

Cada solicitud autenticada de Staff o de API Key de Sub-Equipo se evalúa en orden estricto antes de consumir registros externos o créditos:

```text
Solicitud Entrante (Authorization: Bearer <JWT>)
   │
   ├─► 1. Verificación JWT y Estado de Revocación
   │      (JWTPhrase de cliente para owner; JWTPhrase de staff para tokens de staff)
   │
   ├─► 2. Resolución Efectiva de Permisos (Staff)
   │      customPermissions || customRole.permissions || DEFAULT_MATRIX[role]
   │      + temporaryGrants activos no revocados
   │      - Regla dura Owner-only (workspaceSettings.delete = false)
   │
   ├─► 3. Validación RBAC por Módulo y Acción
   │      Exige (resource, action) → 403 insufficient_staff_permissions
   │
   ├─► 4. Política por Endpoint (Staff > Team > Role)
   │      mode: "all" | "allowlist" | "blocklist" sobre la ruta /v2/...
   │
   ├─► 5. Presupuesto de Sub-Equipo y Bloqueo CECO (API y SmartReports)
   │      - Estado activo y presupuesto OK → 403 team_paused / team_budget_exceeded
   │      - Header x-cost-center válido → 400 cost_center_not_allowed_for_team
   │
   ├─► 6. Visibilidad Acotada por Equipo (si teamScopedVisibility = true)
   │      Unión de lectura: team primario + additionalTeams + descendientes parentTeam
   │      Escritura fuera de alcance → 403 team_out_of_scope
   │
   └─► 7. Registro en Bitácora Inmutable (StaffAuditLog)
          Registra actor, acción, resourceType, team, IP, userAgent y metadatos
```

---

## Precedencia de Permisos y Reglas de Seguridad

Al calcular los permisos efectivos (`GET /v2/staff/me/permissions`):

1. **Rol Personalizado (`customRole`)**: Si el miembro referencia un `ClientRole`, esa matriz normalizada actúa como base; de lo contrario se usa el preset integrado (`DEFAULT_MATRIX_CODES[role]`).
2. **Override Individual (`customPermissions`)**: Si se define en el registro `Staff`, reemplaza la matriz del rol base.
3. **Permisos Temporales (`temporaryGrants`)**: Los grants activos, no revocados y con `expiresAt` vigente (o `null` para permanentes) se fusionan de forma aditiva habilitando únicamente el par `(resource, action)` aprobado.
4. **Compatibilidad para Roles Antiguos**: Los `ClientRole` previos a la creación de `smartReportsResults` heredan automáticamente los flags de `smartReportsBatch`, salvo que se configure `smartReportsResults` explícitamente.
5. **Garantía Exclusiva del Owner**: `workspaceSettings.delete` siempre se fuerza a `false` para cualquier rol u override de Staff.
6. **Protección Anti-Escalada**: Ningún miembro de Staff (incluyendo `admin` o `team_manager`) puede crear roles ni otorgar permisos superiores a su propio techo efectivo (`403 cannot_escalate_permissions`).

---

## Roles Integrados del Sistema

Cada integrante del equipo recibe uno de **8 presets inmutables del sistema** (o un rol personalizado vía `POST /v2/client-roles`):

| Slug del Rol | Perfil Típico | Capacidades Principales | Límites Clave |
| --- | --- | --- | --- |
| `admin` | Administrador de Workspace | Control operativo, equipos y presupuestos (`team.readAll` + `team.manageOwnTeam`) y API keys | No puede eliminar `workspaceSettings` ni escalar sobre sus propios permisos |
| `team_manager` | Líder de País / Unidad | Gestiona miembros, sub-equipos hijos, presupuestos, solicitudes (`team.manageOwnTeam`) y estado de cuenta CECO (`billingUsage.export`) | Limitado a su `team`, `additionalTeams` y sub-equipos hijos (`parentTeam`); sin tarjetas/créditos ni API keys |
| `compliance_officer` | Revisor KYC / KYB y Flota | Aprueba o rechaza expedientes KYC/KYB, atiende alertas SmartFleet, ejecuta consultas y exporta reportes | Sin gestión de API keys, facturación ni equipos |
| `developer` | Ingeniero de Integración | Administra API keys, webhooks (`manageKeys`), Playground, proyectos/flujos, plantillas y batches | Sin aprobación manual KYC/KYB ni ediciones de facturación |
| `finance` | Finanzas y Contabilidad | Gestiona créditos, métodos de pago, suscripciones, facturas, Centros de Costo y estados de cuenta CECO | Sin acceso a PII (`SmartEnroll`, `SmartBusiness`), Playground ni API keys |
| `operator` | Operador Diario | Ejecuta consultas, SmartScan, biometría, SmartBatches, SmartLinks y actualizaciones operativas de flota | Sin administración de equipos, facturación, API keys ni borrado de configuraciones |
| `report_builder` | Diseñador de Plantillas | Crea y edita plantillas SmartReport y configuraciones Batch (`smartReportsTemplates` y `smartReportsBatch`) | Cero acceso a resultados ejecutados (`smartReportsResults`), PII de usuarios o API keys (`allowAccessRequests: false`) |
| `viewer` | Auditor de Solo Lectura | Consulta tableros, registros, monitoreo, analítica de uso y reportes sin PII sensible | Cero mutaciones, ejecuciones ni exportaciones |

### Normalización de Slugs Heredados

| Slug Heredado | Rol Canónico Equivalente |
| --- | --- |
| `administrador` | `admin` |
| `desarrollador` | `developer` |
| `contabilidad` | `finance` |
| `empleado` | `operator` |
| *Cualquier valor desconocido* | `viewer` (mínimo privilegio seguro) |

> **TIP: ¿Necesitas la matriz completa de 27 módulos?**
Consulta [Referencia de API, Matriz Completa y MCP](/team-and-access/api-and-permissions-reference) para ver cada recurso, código de acción (`RCUDEAXKLM`), endpoints, catálogo de errores y las 24 herramientas MCP.

---

## Roles Personalizados y Políticas por Endpoint

Los administradores pueden consultar presets, duplicar uno base o crear roles personalizados con `endpointPolicy` (`mode: "all" | "allowlist" | "blocklist"`).

#### cURL

```bash
# 1. Consultar el catálogo completo (recursos, acciones, presets y roles propios)
curl -X GET https://api.verifik.co/v2/client-roles/catalog \
  -H "Authorization: Bearer $VERIFIK_JWT"

# 2. Duplicar un rol integrado (ej. report_builder u operator)
curl -X POST https://api.verifik.co/v2/client-roles/report_builder/duplicate \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Diseñador Senior de Plantillas",
    "slug": "senior-template-designer",
    "description": "Diseña plantillas SmartReport con vista previa exportable"
  }'

# 3. Crear un rol personalizado con lista blanca de endpoints
curl -X POST https://api.verifik.co/v2/client-roles \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Revisor KYC Colombia",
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
const response = await fetch("https://api.verifik.co/v2/client-roles", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: "Revisor KYC Colombia",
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
console.log("Rol creado:", data._id);
```

---

## Solicitudes Just-in-Time (JIT) y Revocación Inmediata

Cuando un integrante intenta usar un recurso restringido o supera el presupuesto de su Sub-Equipo, Verifik devuelve `403` con `canRequestAccess: true` (salvo que esté deshabilitado en el rol, como en `report_builder`).

1. **Enviar solicitud (`POST /v2/staff-access-requests`)**: Soporta `type`: `"resource_access"`, `"role_upgrade"` o `"budget_increase"`, con duración `"24h"`, `"7d"`, `"30d"` o `"permanent"`.
2. **Consultar o cancelar (`GET /v2/staff-access-requests/mine`, `POST /v2/staff-access-requests/:id/cancel`)**.
3. **Aprobación acotada por equipo**:
   - Los administradores globales aprueban cualquier solicitud del workspace.
   - Un `team_manager` solo puede aprobar o rechazar solicitudes de miembros dentro de su propio equipo, `additionalTeams` o descendientes (`403 team_out_of_scope` en caso contrario).
4. **Revocación instantánea**:
   - `POST /v2/staff-access-requests/:id/revoke` (o `DELETE /v2/staff/:id/grants/:grantId`) invalida el permiso temporal de inmediato.
   - `POST /v2/staff/:id/revoke-session` rota la `JWTPhrase` del integrante e invalida todos sus JWT de Staff activos al instante.

---

## Bitácora Inmutable de Auditoría (`GET /v2/staff-audit-logs`)

Cada mutación sensible genera un documento inmutable en `StaffAuditLog` con actor, recurso, Sub-Equipo, IP, agente de usuario y metadatos de cambio:

- **Permiso requerido**: `team.read` (`team.readAll` ve todo el workspace; `team_manager` solo eventos de sus sub-equipos administrados o propios).
- **Filtros disponibles**: `team`, `action`, `resourceType`, `startDate`, `endDate`, `page`, `limit` (`<= 200`) y `format=json|csv` (exportación CSV con neutralización anti-inyección de fórmulas).

```bash
curl -X GET "https://api.verifik.co/v2/staff-audit-logs?action=access_request.approve&limit=50&format=json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

## Siguientes Pasos

- [Sub-Equipos, Jerarquía y Visibilidad](/team-and-access/sub-teams-and-visibility)
- [Guía de Configuración Multi-País](/team-and-access/multi-country-setup-guide)
- [Referencia de API, Matriz Completa y MCP](/team-and-access/api-and-permissions-reference)
