# Listar Plantillas de Scan Prompt

> Consulta la lista de plantillas de Scan Prompt disponibles
> Canonical docs: https://docs.verifik.co/verifik-es/ocr-engines/scan-prompt/listar-plantillas-scan-prompt/

### Endpoint

**GET** `https://api.verifik.co/v2/ocr/scan-prompt/templates`

Consulta la lista de plantillas de Scan Prompt disponibles. Cada cliente ve sus propias plantillas personalizadas junto con las plantillas del sistema de Verifik.

- Consulta gratuita (0 créditos)
- Plantillas del sistema y del cliente

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | Filtro opcional por tipo de documento (por ejemplo `CC`, `DNI`). |

### Example Query

```json
{
  "documentType": "CC"
}
```

### Sample Responses

#### 200 OK

Lista de plantillas del sistema y del cliente que coinciden.

```json
{
  "data": [
    {
      "_id": "template_id_123",
      "name": "CC - Escaneo de cédulas de Colombia",
      "description": "Template for scanning Colombian ID cards",
      "documentTypes": [
        "CC"
      ],
      "fields": [
        "firstName",
        "lastName",
        "documentNumber",
        "dateOfBirth"
      ],
      "prompt": "From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.",
      "format": "json",
      "requiresBackSide": true,
      "system": true,
      "active": true,
      "version": 1
    },
    {
      "_id": "template_id_456",
      "name": "Custom CC Template",
      "description": "Custom template for CC documents",
      "documentTypes": [
        "CC"
      ],
      "fields": [
        "firstName",
        "lastName",
        "documentNumber"
      ],
      "prompt": "Extract these fields from the document: {{fields}} in {{format}} format.",
      "format": "json",
      "requiresBackSide": false,
      "system": false,
      "client": "client_id_789",
      "active": true,
      "version": 1
    }
  ]
}
```

#### 401 Unauthorized

Falta el token Bearer o no es válido.

```json
{
  "error": "Unauthorized",
  "message": "UNAUTHORIZED"
}
```

## Características

- **Gestión de plantillas**: consulta todas las plantillas disponibles
- **Filtros**: filtra las plantillas por tipo de documento
- **Control de acceso**: los superadministradores ven todas las plantillas; los clientes ven las propias y las del sistema
- **Plantillas del sistema**: acceso a plantillas del sistema ya configuradas
- **Plantillas del cliente**: acceso a plantillas personalizadas creadas por el cliente

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/ocr/scan-prompt/templates
```

- Encabezados: `Accept: application/json`, `Authorization: Bearer <token>`
- Parámetros de consulta opcionales: `documentType`.
