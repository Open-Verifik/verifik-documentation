# List All Document Liveness Validations

> Retrieve a paginated, tenant-scoped list of Document Liveness validations with optional filtering and relationship population.
> Canonical docs: https://docs.verifik.co/resources/list-all-document-liveness/

### Endpoint

**GET** `https://api.verifik.co/v2/document-liveness`

Returns a paginated list of Document Liveness validation records owned by your authenticated client (or active onboarding AppRegistration). Saved imageUrl fields are automatically returned as time-limited presigned URLs.

- Free read call (0 credits)
- Paginated & filterable

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | Page number to retrieve. Example: `1`. |
| `perPage` | `number` | No | `25` | Number of records per page. Example: `10`. |
| `sort` | `string` | No | `-createdAt` | Sort order (e.g., `-createdAt`, `aggregatedScore`). |
| `where_isLive` | `boolean` | No | — | Filter by overall verdict (`true` or `false`). |
| `where_appRegistration` | `string` | No | — | Filter by associated `AppRegistration` ObjectId. |
| `populates[]` | `string[]` | No | — | Optional related objects to expand (`client`, `appRegistration`). Values: `client`, `appRegistration`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_isLive": "false"
}
```

### Sample Responses

#### 200 OK

Paginated list of Document Liveness validation records.

```json
{
  "data": [
    {
      "_id": "69001b0d3440483cbaae2d69",
      "client": "68f18d25aafc7dbd2a0bd416",
      "imageSaved": false,
      "imageUrl": null,
      "validateScreenReplay": true,
      "validatePrintedCopy": true,
      "validatePortraitSubstitution": true,
      "validateDigitalManipulation": true,
      "screenReplayProbability": 0.085,
      "printedCopyProbability": 0.842,
      "portraitSubstitutionProbability": 0.911,
      "digitalManipulationProbability": 0.887,
      "isLive": false,
      "aggregatedScore": 0.085,
      "aggregateWarnings": [],
      "createdAt": "2026-12-08T17:31:00.000Z",
      "updatedAt": "2026-12-08T17:31:00.000Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 401 / 403

Missing authentication or insufficient read permission.

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/document-liveness
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Query params: `page`, `perPage`, `sort`, `where_isLive`, `where_appRegistration`, `populates[]`
