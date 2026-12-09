# Bulk Erase Data

> Trigger asynchronous bulk erasure of stored KYC media and records across projects
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/data-retention/erase-data-bulk/

### Endpoint

**POST** `https://api.verifik.co/v2/data-retention/erase`

Initiates an asynchronous bulk erasure operation. Permanently deletes stored DigitalOcean Spaces keys under the target prefix and unsets PII fields in MongoDB.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scope` | `string` | Yes | — | Target scope: "project" or "client" Example: `<scope>`. |
| `projectId` | `string` | Conditional | — | Required when scope is "project" |
| `before` | `string (ISO 8601)` | No | — | Optional cutoff timestamp. Erases data created prior to this date. |
| `types` | `array` | No | — | Optional filter for specific media types (e.g. ["documentImages", "faceImages"]) |

### Example Request Body

```json
{
  "scope": "<scope>"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "jobId": "erase_6add0c680b29eb28766c82ce",
    "status": "QUEUED",
    "scope": "project",
    "projectId": "6266193db77ccc8111730c90",
    "estimatedRecords": 1420
  }
}
```

#### 403

```json
{
  "message": "Manual erase is disabled by policy",
  "code": "Forbidden"
}
```

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/data-retention/erase
```

- Body params: `scope`, `projectId`, `before`, `types`
