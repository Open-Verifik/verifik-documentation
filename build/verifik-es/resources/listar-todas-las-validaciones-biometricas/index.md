# Listar Todas las Validaciones Biométricas

> Recupera una lista de registros de validaciones biométricas basada en filtros y parámetros especificados
> Canonical docs: https://docs.verifik.co/verifik-es/resources/listar-todas-las-validaciones-biometricas/

### Endpoint

**GET** `https://api.verifik.co/v2/biometric-validations`

Recupera una lista de registros de validaciones biométricas basada en filtros y parámetros especificados.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | Requerido: No Número de página (comienza en 1). |
| `perPage` | `Number` | No | — | Requerido: No Elementos por página (por defecto: 20). Example: `10`. |
| `offset` | `Number` | No | — | Requerido: No Alternativa a page para omitir registros. Example: `20`. |
| `populates[]` | `Array` | No | — | Requerido: No Campos a rellenar con datos relacionados. Example: `populates[]=client&populates[]=project`. |
| `whereclient` | `String` | No | — | Requerido: No Filtrar por ID de cliente. Example: `where_client=507f1f77bcf86cd799439013`. |
| `wherestatus` | `String` | No | — | Requerido: No Filtrar por estado de validación. Example: `where_status=validated`. |
| `wheretype` | `String` | No | — | Requerido: No Filtrar por tipo de validación. Example: `where_type=login`. |
| `wherelivenessSession` | `String` | No | — | Requerido: No Filtrar por ID de sesión de vida. Example: `where_livenessSession=674de8df21c72be3cc42b8a7`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "populates[]": [
    "client",
    "project"
  ],
  "where_status": "validated",
  "where_type": "login",
  "sort": "-createdAt",
  "offset": "20",
  "whereclient": "where_client=507f1f77bcf86cd799439013",
  "wherestatus": "where_status=validated",
  "wheretype": "where_type=login",
  "wherelivenessSession": "where_livenessSession=674de8df21c72be3cc42b8a7"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": [
    {
      "_id": "biometric_validation_123456789",
      "client": {
        "_id": "client_123456789",
        "name": "Cliente de Ejemplo",
        "email": "client@example.com"
      },
      "project": {
        "_id": "project_123456789",
        "name": "Proyecto de Ejemplo",
        "description": "Descripción del proyecto de ejemplo"
      },
      "status": "completed",
      "identifier": "user@example.com",
      "type": "login",
      "expiresAt": "2024-01-15T11:30:00Z",
      "requires2FA": false,
      "ipAddress": "192.168.1.1",
      "biometricData": {
        "quality": "good",
        "livenessScore": 0.95
      },
      "verificationResults": {
        "livenessDetection": "passed",
        "identityMatch": "passed",
        "qualityScore": 0.95,
        "antiSpoofing": "passed"
      },
      "riskScore": 0.05,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:32:00Z",
      "completedAt": "2024-01-15T10:32:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "perPage": 10,
    "total": 1,
    "pages": 1
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Parámetros de consulta inválidos",
  "code": "INVALID_PARAMETERS"
}
```

#### `where>_createdAt`

Tipo: String
Requerido: No

Filtrar registros creados después de la fecha.

Ejemplo: `where>_createdAt=2024-12-01`

#### `sort`

Tipo: String
Requerido: No

Orden de clasificación (prefijo con `-` para descendente).

Ejemplo: `sort=-createdAt`

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/biometric-validations
```

- Query params: `page`, `perPage`, `offset`, `populates[]`, `whereclient`, `wherestatus`, `wheretype`, `wherelivenessSession`
