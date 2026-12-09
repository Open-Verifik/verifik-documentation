# Retrieve a Document Liveness Validation

> Retrieve a single stored Document Liveness validation by ID with tenant scoping and time-limited presigned image URLs.
> Canonical docs: https://docs.verifik.co/resources/retrieve-a-document-liveness/

### Endpoint

**GET** `https://api.verifik.co/v2/document-liveness/{id}`

Retrieves a single stored Document Liveness validation owned by your authenticated client (or active onboarding AppRegistration). If created with saveImage: true and retained under your Data Retention policy, imageUrl is automatically returned as a time-limited presigned URL.

- Free read call (0 credits)
- Tenant-scoped isolation

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 24-character hexadecimal MongoDB ObjectId of the Document Liveness record. Malformed IDs return `400:invalid_id`. Example: `69001b0d3440483cbaae2d68`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `string[]` | No | — | Optional related objects to expand (`client`, `appRegistration`). Values: `client`, `appRegistration`. |

### Example Path Parameters

```json
{
  "id": "69001b0d3440483cbaae2d68"
}
```

### Sample Responses

#### 200 OK

Stored Document Liveness validation with presigned imageUrl when retained.

```json
{
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": true,
    "imageUrl": "https://storage.verifik.co/document-liveness/69001b0d3440483cbaae2d68.jpg?X-Amz-Signature=...",
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "aggregateWarnings": [],
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": null,
    "createdAt": "2026-12-08T17:30:00.000Z",
    "updatedAt": "2026-12-08T17:30:00.000Z"
  }
}
```

#### 400 Invalid ID

Malformed ObjectId parameter.

```json
{
  "code": "BadRequest",
  "message": "invalid_id"
}
```

#### 404 Not Found

Record not found or belongs to another tenant.

```json
{
  "code": "NotFound",
  "message": "The endpoint does not contain the data requested"
}
```

> **INFO: Tenant isolation**
Requests are strictly scoped to the authenticated client (or flow `appRegistration`). Querying a record ID belonging to another tenant returns `404 Not Found`.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/document-liveness/{id}
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Path params: `id` (24-hex ObjectId, required)
- Query params: `populates[]` (`client`, `appRegistration`)
