# Create a Document Validation

> Create a new standalone Document Validation record via POST /v2/document-validations.
> Canonical docs: https://docs.verifik.co/resources/create-a-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations`

Create a new Document Validation record directly under your authenticated client with documentType, documentNumber, document image URL, and optional webhook/redirect metadata. For hosted SmartEnroll onboarding sessions, see POST /v2/document-validations/app-registration.

- Direct Server-to-Server Create
- Webhook & Redirect Support

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Document type code (for example `CC`, `DNI`, `INE`, `PA`). |
| `documentNumber` | `string` | No | — | Document number associated with the validation record. Example: `1234567890`. |
| `type` | `string` | No | `validation` | Validation workflow type. Values: `validation`, `login`, `signup`, `ocr`, `demo`. Example: `validation`. |
| `url` | `string` | No | — | Optional HTTPS URL of the document image. Example: `https://storage.verifik.co/docs/front.jpg`. |
| `redirectUrl` | `string` | No | — | Optional redirect URL after validation completion. Example: `https://example.com/kyc/complete`. |
| `webhookUrl` | `string` | No | — | Optional webhook callback URL. Example: `https://example.com/webhooks/verifik`. |
| `requires2FA` | `boolean` | No | `false` | Whether two-factor authentication is required. |

### Example Request Body

```json
{
  "documentType": "CC",
  "documentNumber": "1234567890",
  "type": "validation",
  "redirectUrl": "https://example.com/kyc/complete",
  "webhookUrl": "https://example.com/webhooks/verifik",
  "requires2FA": false
}
```

### Sample Responses

#### 200 OK

Newly created Document Validation record.

```json
{
  "data": {
    "_id": "67a2b3c4d5e6f7a8b9c0d1e2",
    "client": "68f18d25aafc7dbd2a0bd416",
    "documentType": "CC",
    "documentNumber": "1234567890",
    "type": "validation",
    "status": "ASSESSING",
    "requires2FA": false,
    "redirectUrl": "https://example.com/kyc/complete",
    "webhookUrl": "https://example.com/webhooks/verifik",
    "createdAt": "2026-12-09T14:00:00.000Z",
    "updatedAt": "2026-12-09T14:00:00.000Z"
  }
}
```

#### 401 Unauthorized

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 409 MissingParameter

```json
{
  "code": "MissingParameter",
  "message": "Missing required fields"
}
```

## Related Endpoints

- For SmartEnroll App Registration document scanning (front/back Base64 OCR + Colombian barcode cross-check), use [Create an App Registration Document Validation](/resources/document-validations/create-an-app-registration-document-validation).
- To run official government name verification on an existing validation, use [Create a Name Validation](/resources/create-a-name-validation).

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/document-validations
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Body params: `documentType`, `documentNumber`, `type` (`validation` | `login` | `signup` | `ocr` | `demo`), `url`, `redirectUrl`, `webhookUrl`, `requires2FA`.
