# Delete a checklist

> Delete a Check List you own and receive the removed document
> Canonical docs: https://docs.verifik.co/check-list/delete-a-check-list/

### Endpoint

**DELETE** `https://api.verifik.co/v2/check-lists/{id}`

Removes the list from the client's collection and returns the document that was deleted. After this call, GET / PUT / DELETE on the same id return 404.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Check List ObjectId from create or list. |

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
      "co-cedula"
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

Delete a Check List you own. The API returns the deleted document in `{ data }`. An invalid ObjectId, a missing list, or a list owned by another client returns `404`.

Delete does not run lookups and does not spend credits. Catalog history and SmartBatch jobs that used the same feature codes are not removed.

### Notes

- The `200` body is the deleted document, not an empty object.
- Invalid ObjectIds and lists from other clients both return `404` (`check_list_not_found`).
- Delete does not spend credits and does not cancel catalog or SmartBatch work.
- There is no execute-checklist endpoint. See [Check List](/check-list) and [SmartBatch](/smart-batch).

Plaintext Markdown Reference

### Endpoint

```
DELETE https://api.verifik.co/v2/check-lists/{id}
```

- Path params: `id`
