# Clonar un preset de reporte

> Clona un preset de Smart Report del sistema en una Batch Configuration editable y una Smart Report Template vinculada
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/clone-a-report-preset/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batch-presets/{systemKey}/clone`

También es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-batch-presets/{systemKey}/clone usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `systemKey` | `string` | Yes | — | Clave del preset obtenida de Listar presets de reportes. Recortada, máximo 120 caracteres, debe coincidir con /^[a-z0-9][a-z0-9._-]{1,118}$/i. |

### Example Path Parameters

```json
{
  "systemKey": "systemKey_123456"
}
```

### Sample Responses

#### 200 creado

```json
{
  "data": {
    "batchConfiguration": {
      "_id": "67d1b4a0e4f5a60718293b12",
      "name": "Colombia Citizen Essential",
      "description": "Core Colombian identity and registry verification for citizens.",
      "country": "CO",
      "executor": "browser",
      "inputFormat": "csv",
      "outputFormat": "csv",
      "mergeStrategy": "sequential",
      "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
      "isActive": true,
      "steps": [
        {
          "_id": "67d1b4a0e4f5a60718293b13",
          "appFeature": {
            "_id": "65f0a1b2c3d4e5f607182901",
            "name": "Colombian Cédula Validation",
            "code": "co-cedula",
            "price": 0.05
          },
          "sequence": 1,
          "enabled": true,
          "parameterDefaults": {},
          "queryMode": "byDocument",
          "inputFieldMapping": {},
          "outputFieldsToKeep": [],
          "maxRetries": 3,
          "retryDelayBaseSeconds": 4,
          "timeoutSeconds": 30
        }
      ],
      "createdAt": "2026-10-15T14:20:00.000Z",
      "updatedAt": "2026-10-15T14:20:00.000Z"
    },
    "template": {
      "_id": "67d1b4a1e4f5a60718293b15",
      "name": "Colombia Citizen Essential",
      "clonedFromSystemKey": "co.citizen.essential",
      "batchConfiguration": "67d1b4a0e4f5a60718293b12",
      "isActive": true,
      "createdAt": "2026-10-15T14:20:00.000Z",
      "updatedAt": "2026-10-15T14:20:00.000Z"
    },
    "reused": false
  }
}
```

#### 200 reutilizado

```json
{
  "data": {
    "batchConfiguration": {
      "_id": "67d1b4a0e4f5a60718293b12",
      "name": "Colombia Citizen Essential",
      "country": "CO",
      "executor": "browser",
      "inputFormat": "csv",
      "outputFormat": "csv",
      "mergeStrategy": "sequential",
      "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
      "isActive": true,
      "steps": []
    },
    "template": {
      "_id": "67d1b4a1e4f5a60718293b15",
      "name": "Colombia Citizen Essential",
      "clonedFromSystemKey": "co.citizen.essential",
      "batchConfiguration": "67d1b4a0e4f5a60718293b12",
      "isActive": true
    },
    "reused": true
  }
}
```

#### 401

```json
{
  "message": "unauthorized",
  "code": "Unauthorized"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "preset_not_found",
  "code": "NotFound"
}
```

Clona un preset del sistema seleccionado de Smart Report en tu cuenta de cliente. La operación devuelve tanto una `BatchConfiguration` como una `SmartReportTemplate` vinculada, listas para ejecutarse de inmediato o personalizarse aún más.

Este endpoint es **idempotente** para cuentas de cliente. Si ya existe una plantilla de cliente activa clonada desde `{systemKey}`, el servidor reutiliza esa configuración y plantilla (reasignando secuencias de pasos si es necesario) y devuelve `reused: true`. De lo contrario, crea una nueva `BatchConfiguration` (con `inputFormat: "csv"`, `outputFormat: "csv"`, `mergeStrategy: "sequential"`) y una nueva `SmartReportTemplate` de cliente (con `clonedFromSystemKey` establecido en `{systemKey}`) vinculada mediante `preferredReportTemplate` con `reused: false`. Este endpoint también está expuesto como la herramienta MCP `smart_report_clone_preset`.

### Notas

- Clonar un preset no ejecuta consultas y no consume créditos.
- Llamar repetidamente a este endpoint con el mismo `{systemKey}` es seguro e idempotente para una cuenta de cliente: se devuelven la configuración y la plantilla clonadas existentes con `reused: true`.
- Se devuelve `409 MissingParameter` cuando `{systemKey}` falla la validación de ruta de Joi (por ejemplo, si supera los `120` caracteres o contiene caracteres no permitidos). Se devuelve `409` con `preset_has_no_steps` si el preset coincidente no tiene pasos configurados.
- Puede ocurrir `500 InternalServerError` si una funcionalidad requerida por el preset no está disponible en tu cuenta.
- Una vez clonado, llama a [Recuperar el esquema de entrada de una configuración](/verifik-es/smart-reports/retrieve-configuration-input-schema) con `batchConfiguration._id` antes de enviar filas, o usa la herramienta MCP `smart_report_clone_preset`.

### Relacionado

- [Listar presets de reportes](/verifik-es/smart-reports/list-report-presets)
- [Recuperar el esquema de entrada de una configuración](/verifik-es/smart-reports/retrieve-configuration-input-schema)
- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/smart-batch-presets/{systemKey}/clone
```

- Path params: `systemKey`
