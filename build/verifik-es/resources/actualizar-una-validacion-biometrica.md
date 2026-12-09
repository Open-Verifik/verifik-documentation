# Actualizar una Validación Biométrica

> Actualiza el estado, metadatos, colección asignada o configuración de redirección/webhook de una Validación Biométrica existente mediante PUT /v2/biometric-validations/{id}.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/actualizar-una-validacion-biometrica/

### Endpoint

**PUT** `https://api.verifik.co/v2/biometric-validations/{id}`

Actualiza campos mutables en un registro de Validación Biométrica existente — incluyendo status, type, redirectUrl, webhookUrl, assignedCollection, livenessScore o metadatos de fallo. Se debe enviar al menos un campo en el cuerpo JSON.

- Actualización por cliente
- Requiere >= 1 campo en body

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId hexadecimal de 24 caracteres de la Validación Biométrica a actualizar. Example: `674de8df21c72be3cc42b8a7`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `status` | `string` | No | — | Estado actualizado del ciclo de vida de la validación. Values: `failed`, `validated`, `sent`, `new`, `expired`. Example: `validated`. |
| `type` | `string` | No | — | Categoría del flujo de validación. Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `redirectUrl` | `string` | No | — | URL de redirección actualizada. Example: `https://example.com/onboarding/done`. |
| `webhookUrl` | `string` | No | — | URL de webhook actualizada. Example: `https://example.com/webhooks/biometric`. |
| `url` | `string` | No | — | URL de la imagen facial almacenada. |
| `requires2FA` | `boolean` | No | — | Activa o desactiva el requisito de autenticación de dos factores. |
| `assignedCollection` | `string` | No | — | ObjectId de la colección asignada a este registro biométrico. |
| `collectionCode` | `string` | No | — | Código de la colección. |
| `livenessScore` | `number` | No | — | Puntaje numérico de vitalidad. |
| `failedReason` | `string` | No | — | Explicación legible del fallo cuando `status` es `failed`. |
| `location` | `string` | No | — | Ubicación geográfica opcional. |
| `response` | `object` | No | — | Objeto opcional con la respuesta cruda del proveedor. |

### Example Path Parameters

```json
{
  "id": "674de8df21c72be3cc42b8a7"
}
```

### Example Request Body

```json
{
  "status": "validated",
  "redirectUrl": "https://example.com/onboarding/done",
  "webhookUrl": "https://example.com/webhooks/biometric"
}
```

### Sample Responses

#### 200 OK

Registro de Validación Biométrica actualizado.

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "68f18d25aafc7dbd2a0bd416",
    "project": "507f1f77bcf86cd799439011",
    "projectFlow": "507f1f77bcf86cd799439015",
    "status": "validated",
    "type": "onboarding",
    "redirectUrl": "https://example.com/onboarding/done",
    "webhookUrl": "https://example.com/webhooks/biometric",
    "updatedAt": "2026-12-09T14:20:00.000Z"
  }
}
```

#### 409 MissingParameter

Cuerpo vacío o valor enum no válido.

```json
{
  "code": "MissingParameter",
  "message": "No parameters provided to update"
}
```

#### 404 Not Found

Validación Biométrica no encontrada para este cliente.

```json
{
  "code": "NotFound",
  "message": "biometric_validation_not_found"
}
```

Referencia rápida del endpoint

### Endpoint

```
PUT https://api.verifik.co/v2/biometric-validations/{id}
```

- Encabezados: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parámetros de ruta: `id` (requerido).
- Parámetros del cuerpo (al menos uno): `status` (`failed` | `validated` | `sent` | `new` | `expired`), `type`, `redirectUrl`, `webhookUrl`, `url`, `requires2FA`, `assignedCollection`, `collectionCode`, `livenessScore`, `failedReason`, `location`, `response`.
