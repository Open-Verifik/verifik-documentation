# Update a checklist

> Update a Check List. Omitted fields keep their current values
> Canonical docs: https://docs.verifik.co/check-list/update-a-check-list/

### Endpoint

**PUT** `https://api.verifik.co/v2/check-lists/{id}`

Returns the updated list. Use this when the user adds or removes services (featureCodes), changes the name, or sets status. Invalid ids and other clients' lists return 404.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Check List ObjectId from create or list. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Display name. Trimmed, 1–150 characters. |
| `countries` | `string[]` | No | — | Country names. Replaces the stored list when sent. |
| `domains` | `string[]` | No | — | people, vehicles, and/or businesses. Replaces the stored list when sent. |
| `featureCodes` | `string[]` | No | — | AppFeature code values. Replaces the stored list when sent. |
| `status` | `string` | No | — | draft or active. Organizer label only. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "featureCodes": [
    "co-cedula",
    "cl-rut"
  ],
  "domains": [
    "people"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "6aa224c87034a338385c28c0",
    "client": "507f1f77bcf86cd799439013",
    "name": "KYC Colombia",
    "countries": [
      "Colombia",
      "Chile"
    ],
    "domains": [
      "people"
    ],
    "featureCodes": [
      "co-cedula",
      "cl-rut"
    ],
    "status": "draft",
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:33:00.000Z"
  }
}
```

#### 403

```json
{
  "message": "Client context required",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "check_list_not_found",
  "code": "check_list_not_found"
}
```

#### 409

```json
{
  "message": "\"name\" is required",
  "code": "ValidationError"
}
```

#### 409 invalid feature

```json
{
  "message": "check_list_invalid_feature",
  "code": "check_list_invalid_feature"
}
```

Update a Check List you own. Send only the fields you want to change. Omitted fields keep their current values. The merged document is then re-validated, so `name` must still be present after the merge.

Saving changes does not run lookups and does not spend credits. In Smart-Agent, countries are locked after create — this API still accepts a new `countries` array if you send one.

### Notes

- Omitted fields keep current values. Sending `featureCodes` replaces the whole array — it is not a patch-merge of codes.
- After merge, Joi still requires `name`. Clearing the name fails with `ValidationError`.
- Unknown `featureCodes` return `409` (`check_list_invalid_feature`).
- A feature whose country is outside the merged `countries` returns `409` (`check_list_feature_country_mismatch`) unless the feature is worldwide or `countries` is empty.
- Updates do not spend credits. Running a saved code is a catalog call. SmartBatch is a separate product.
- Product walkthrough: [Check List](/check-list).

Plaintext Markdown Reference

### Endpoint

```
PUT https://api.verifik.co/v2/check-lists/{id}
```

- Path params: `id`
- Body params: `name`, `countries`, `domains`, `featureCodes`, `status`
