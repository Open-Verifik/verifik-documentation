# Delete Enrollee Data (Right to Erasure)

> Permanently erase all KYC images, selfies, and PII for an enrollee in compliance with GDPR and Habeas Data
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/data-retention/delete-app-registration-data/

### Endpoint

**DELETE** `https://api.verifik.co/v2/app-registrations/{id}/data`

Executes a Right to Erasure (GDPR / Ley 1581) request for a single enrollment registration. All associated document images, facial selfies, and personal data (names, dates, document numbers, raw and encrypted OCR) are permanently purged across DigitalOcean Spaces and MongoDB.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | The unique identifier of the app registration record |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "6add0c680b29eb28766c82ce",
    "status": "COMPLETED",
    "client": "6266193db77ccc8111730c90",
    "project": "6266193db77ccc8111730c91",
    "retention": {
      "purgedAt": "2026-10-26T22:35:00.000Z",
      "purgeReason": "right_to_erasure"
    }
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

#### 404

```json
{
  "message": "App registration not found",
  "code": "NotFound"
}
```

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v2/app-registrations/{id}/data
```

- Path params: `id`
