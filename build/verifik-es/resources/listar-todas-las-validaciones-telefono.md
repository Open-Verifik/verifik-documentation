# Listar todas las Validaciones de Teléfono

> Obtén un listado de todas las validaciones de teléfono con filtrado y paginación opcionales
> Canonical docs: https://docs.verifik.co/verifik-es/resources/listar-todas-las-validaciones-telefono/

### Endpoint

**GET** `https://api.verifik.co/v2/phone-validations`

Este servicio recupera un listado de todas las validaciones de teléfono con filtrado y paginación opcionales. Puedes filtrar por proyecto, estado, tipo y otros parámetros para encontrar validaciones específicas.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | Requerido: No Número de página para la paginación (por defecto: 1). |
| `limit` | `Number` | No | — | Requerido: No Cantidad de registros por página (por defecto: 10, máx.: 100). |
| `project` | `String` | No | — | Requerido: No Filtra por ID de proyecto. |
| `status` | `String` | No | — | Requerido: No Filtra por estado: new, sent, validated, failed. |
| `type` | `String` | No | — | Requerido: No Filtra por tipo: validation, login, onboarding. |
| `countryCode` | `String` | No | — | Requerido: No Filtra por código de país. Example: `+1`. |
| `phone` | `String` | No | — | Requerido: No Filtra por número de teléfono. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "validated",
  "type": "validation",
  "countryCode": "+1",
  "populates[]": [
    "client",
    "project"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": [
    {
      "_id": "phone_validation_123456789",
      "client": {
        "_id": "client_123456789",
        "name": "Example Client",
        "email": "client@example.com"
      },
      "project": {
        "_id": "project_123456789",
        "name": "Example Project",
        "description": "Example project description"
      },
      "status": "validated",
      "countryCode": "+1",
      "phone": "1234567890",
      "type": "validation",
      "validationMethod": "verificationCode",
      "expiresAt": "2024-01-15T11:30:00Z",
      "attempts": 1,
      "maxAttempts": 3,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:32:00Z",
      "validatedAt": "2024-01-15T10:32:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
}
```

### Características

-   **Listado completo**: Recupera todas las validaciones de teléfono de tu cuenta
-   **Paginación**: Soporte para paginación con control de página y límite
-   **Filtrado avanzado**: Filtra por proyecto, estado, tipo, código de país y número de teléfono
-   **Población de datos**: Incluye información relacionada como datos de cliente y proyecto
-   **Múltiples estados**: Filtra por estado (new, sent, validated, failed)
-   **Códigos de país**: Filtrado específico por código de país internacional
-   **Múltiples lenguajes**: Soporte para JavaScript, Python, PHP y Swift
-   **Información detallada**: Incluye intentos, límites y marcas de tiempo de validación

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/phone-validations
```

- Query params: `page`, `limit`, `project`, `status`, `type`, `countryCode`, `phone`
