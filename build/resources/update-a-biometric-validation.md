# Update a Biometric Validation

> Update status, metadata, collection assignment, or redirect/webhook configuration on an existing Biometric Validation via PUT /v2/biometric-validations/{id}.
> Canonical docs: https://docs.verifik.co/resources/update-a-biometric-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/biometric-validations/{id}`

Update mutable fields on an existing Biometric Validation record — including status, type, redirectUrl, webhookUrl, assignedCollection, livenessScore, or failure metadata. At least one field must be provided in the JSON body.

- Tenant-scoped update
- Requires >= 1 body field

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 24-character hexadecimal ObjectId of the Biometric Validation to update. Example: `674de8df21c72be3cc42b8a7`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `status` | `string` | No | — | Updated validation lifecycle status. Values: `failed`, `validated`, `sent`, `new`, `expired`. Example: `validated`. |
| `type` | `string` | No | — | Validation flow category. Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `redirectUrl` | `string` | No | — | Updated redirect destination URL. Example: `https://example.com/onboarding/done`. |
| `webhookUrl` | `string` | No | — | Updated webhook callback URL. Example: `https://example.com/webhooks/biometric`. |
| `url` | `string` | No | — | Stored face image URL reference. |
| `requires2FA` | `boolean` | No | — | Toggle two-factor authentication requirement. |
| `assignedCollection` | `string` | No | — | Collection ObjectId assigned to this biometric record. |
| `collectionCode` | `string` | No | — | Collection code string. |
| `livenessScore` | `number` | No | — | Numeric liveness score. |
| `failedReason` | `string` | No | — | Human-readable failure explanation when `status` is `failed`. |
| `location` | `string` | No | — | Optional geographic location string. |
| `response` | `object` | No | — | Optional raw provider response payload object. |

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

Updated Biometric Validation record.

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

Empty body or invalid enum value.

```json
{
  "code": "MissingParameter",
  "message": "No parameters provided to update"
}
```

#### 404 Not Found

Biometric Validation not found for this client.

```json
{
  "code": "NotFound",
  "message": "biometric_validation_not_found"
}
```

Plaintext Markdown Reference

### Endpoint

```
PUT https://api.verifik.co/v2/biometric-validations/{id}
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Path params: `id` (required).
- Body params (at least one): `status` (`failed` | `validated` | `sent` | `new` | `expired`), `type`, `redirectUrl`, `webhookUrl`, `url`, `requires2FA`, `assignedCollection`, `collectionCode`, `livenessScore`, `failedReason`, `location`, `response`.
