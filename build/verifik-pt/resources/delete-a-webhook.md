# Delete a Webhook

> Permanently remove a specific webhook
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/delete-a-webhook/

### Endpoint

**DELETE** `https://api.verifik.co/v2/webhooks/{id}`

To delete a specific webhook, make a DELETE request to the endpoint where {id} should be replaced with the unique identifier of the webhook you want to delete.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Example Path Parameters

```json
{
  "id": "66df1c0ad08b9d244bd1c806"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "66df1c0ad08b9d244bd1c806",
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [],
    "isActive": true,
    "name": "Postman sample",
    "url": "https://your-app.example.com/webhooks/verifik",
    "notification": {
      "success": false,
      "fail": true,
      "_id": "66df1c0ad08b9d244bd1c805"
    },
    "updatedAt": "2024-09-09T16:02:18.713Z",
    "createdAt": "2024-09-09T16:02:18.713Z",
    "__v": 0
  }
}
```

#### Error

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v2/webhooks/{id}
```

- Path params: `id`
