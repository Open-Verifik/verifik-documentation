# Actualizar una Plantilla de Scan Prompt

> Actualiza una plantilla de Scan Prompt existente
> Canonical docs: https://docs.verifik.co/verifik-es/ocr-engines/scan-prompt/actualizar-una-plantilla-scan-prompt/

### Endpoint

**PUT** `https://api.verifik.co/v2/ocr/scan-prompt/template/{id}`

Actualiza una plantilla de Scan Prompt existente. Los clientes pueden actualizar sus propias plantillas personalizadas; las plantillas del sistema están protegidas.

- Solo plantillas del cliente
- Plantillas del sistema protegidas

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId único de la plantilla que se va a actualizar. Example: `template_id_123`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nombre de la plantilla. Example: `Updated CC Template`. |
| `description` | `string` | No | — | Descripción de la plantilla. Example: `Updated description`. |
| `prompt` | `string` | No | — | Texto del prompt (mínimo `50` caracteres). |
| `documentTypes` | `string[]` | No | — | Arreglo de tipos de documento a los que se aplica la plantilla. |
| `fields` | `string[]` | No | — | Arreglo de campos que se van a extraer. |
| `format` | `string` | No | — | Formato de salida (por ejemplo `json`). |
| `requiresBackSide` | `boolean` | No | — | Indica si la plantilla requiere una imagen del reverso. |
| `active` | `boolean` | No | — | Indica si la plantilla está activa. |

### Example Path Parameters

```json
{
  "id": "template_id_123"
}
```

### Example Request Body

```json
{
  "name": "Updated CC Template",
  "description": "Updated description",
  "prompt": "From the provided image, extract the following fields: {{fields}} in {{format}} format.",
  "documentTypes": [
    "CC"
  ],
  "fields": [
    "firstName",
    "lastName",
    "documentNumber"
  ],
  "format": "json",
  "requiresBackSide": false,
  "active": true
}
```

### Sample Responses

#### 200 OK

Plantilla de Scan Prompt actualizada.

```json
{
  "data": {
    "_id": "template_id_123",
    "name": "Updated CC Template",
    "description": "Updated description",
    "documentTypes": [
      "CC"
    ],
    "fields": [
      "firstName",
      "lastName",
      "documentNumber"
    ],
    "prompt": "From the provided image, extract the following fields: {{fields}} in {{format}} format.",
    "format": "json",
    "requiresBackSide": false,
    "system": false,
    "client": "client_id_789",
    "active": true,
    "version": 1,
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

#### 403 Forbidden

Se intentó modificar una plantilla del sistema.

```json
{
  "code": "FORBIDDEN",
  "message": "Clients cannot update system templates"
}
```

#### 404 Not Found

No se encontró el ID de la plantilla.

```json
{
  "code": "NOT_FOUND",
  "message": "Template not found"
}
```

## Características

- **Actualización de plantillas**: actualiza las propiedades de una plantilla existente
- **Control de acceso**: los clientes solo pueden actualizar sus propias plantillas
- **Protección de plantillas del sistema**: los clientes no pueden actualizar las plantillas del sistema
- **Actualizaciones flexibles**: actualiza cualquier propiedad de la plantilla según lo necesites

Referencia Markdown en texto plano

### Endpoint

```
PUT https://api.verifik.co/v2/ocr/scan-prompt/template/{id}
```

- Encabezados: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parámetros de ruta: `id` (requerido). Parámetros del cuerpo: `name`, `description`, `prompt`, `documentTypes`, `fields`, `format`, `requiresBackSide`, `active`.
