# Get a checklist

> Retrieve one Check List by id on your client account
> Canonical docs: https://docs.verifik.co/check-list/retrieve-a-check-list/

### Endpoint

**GET** `https://api.verifik.co/v2/check-lists/{id}`

Returns the saved list: name, countries, domains, featureCodes, and status. Use those codes with the matching SmartCheck / catalog URLs. There is no execute-checklist action on this path.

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
      "people",
      "vehicles"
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

Load one Check List by id. The list must belong to the client on the JWT. An invalid ObjectId, a missing list, or a list owned by another client returns `404`.

This call does not run lookups and does not spend credits. Use `featureCodes` on the document to call each catalog API yourself.

### Notes

- Invalid ObjectIds and lists from other clients both return `404` (`check_list_not_found`).
- The response does not include a hosted resume URL or a batch URL. Check List only stores the mix.
- To change fields, use [Update a checklist](/check-list/update-a-check-list). To remove it, use [Delete a checklist](/check-list/delete-a-check-list).
- Running a code from `featureCodes` is a normal catalog call and spends credits there. See [SmartCheck](/smartcheck).

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/check-lists/{id}
```

- Path params: `id`
