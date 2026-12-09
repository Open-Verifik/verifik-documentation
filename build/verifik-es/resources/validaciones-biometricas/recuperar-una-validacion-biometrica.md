# Recuperar una Validación Biométrica

> Recupera un registro de validación biométrica específico usando su identificador único
> Canonical docs: https://docs.verifik.co/verifik-es/resources/validaciones-biometricas/recuperar-una-validacion-biometrica/

### Endpoint

**GET** `https://api.verifik.co/v2/biometric-validations/{id}`

Una Validación Biométrica es una instancia dentro del sistema de Verifik que te permite procesar y validar identidades de usuarios a través de reconocimiento facial y detección de vida. Este endpoint recupera un registro de validación biométrica específico por su identificador único, incluyendo todos los datos y relaciones asociados.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `Array` | No | — | Requerido: No Campos a rellenar con datos relacionados. Example: `populates[]=client&populates[]=project`. |
| `sort` | `String` | No | — | Requerido: No Orden de clasificación para resultados. Prefijo con - para descendente. Example: `-createdAt`. |
| `limit` | `Number` | No | — | Requerido: No Número máximo de resultados a devolver. Example: `10`. |
| `whereclient` | `String` | No | — | Requerido: No Filtrar por ID de cliente. Example: `where_client=507f1f77bcf86cd799439013`. |
| `whereproject` | `String` | No | — | Requerido: No Filtrar por ID de proyecto. Example: `where_project=507f1f77bcf86cd799439011`. |
| `whereprojectFlow` | `String` | No | — | Requerido: No Filtrar por ID de flujo de proyecto. Example: `where_projectFlow=507f1f77bcf86cd799439015`. |
| `wherestatus` | `String` | No | — | Requerido: No Filtrar por estado de validación. Example: `where_status=validated`. |
| `wheretype` | `String` | No | — | Requerido: No Filtrar por tipo de validación. Example: `where_type=login`. |

### Example Path Parameters

```json
{
  "id": "biometric_validation_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "client",
    "project",
    "projectFlow"
  ],
  "sort": "-createdAt",
  "limit": 10,
  "whereclient": "where_client=507f1f77bcf86cd799439013",
  "whereproject": "where_project=507f1f77bcf86cd799439011",
  "whereprojectFlow": "where_projectFlow=507f1f77bcf86cd799439015",
  "wherestatus": "where_status=validated",
  "wheretype": "where_type=login"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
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
    "projectFlow": {
      "_id": "flow_123456789",
      "name": "Flujo de Ejemplo",
      "type": "onboarding"
    },
    "livenessSession": "liveness_123456789",
    "appRegistration": "reg_123456789",
    "status": "completed",
    "identifier": "user@example.com",
    "type": "validation",
    "expiresAt": "2024-01-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "sendViaEmail": true,
    "email": "user@example.com",
    "language": "en",
    "biometricData": {
      "faceImage": "base64_encoded_image",
      "template": "biometric_template_data",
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
}
```

#### 400

```json
{
  "success": false,
  "error": "Validación biométrica no encontrada",
  "code": "BIOMETRIC_VALIDATION_NOT_FOUND"
}
```

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/biometric-validations/{id}
```

- Path params: `id`
- Query params: `populates[]`, `sort`, `limit`, `whereclient`, `whereproject`, `whereprojectFlow`, `wherestatus`, `wheretype`
