# Update a Webhook

> Update an existing webhook configuration
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/update-a-webhook/

### Endpoint

**PUT** `https://api.verifik.co/v2/webhooks/{id}`

Method for updating an existing webhook. To make the service work, the _id parameter is required, which is generated when a webhook is created correctly.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | The new name you want this webhook to have. Example: `Updated webhook name`. |
| `url` | `string` | No | — | You can update the url to where you want to receive the POST calls. Example: `https://your-app.example.com/webhooks/verifik`. |
| `description` | `string` | No | — | The new description you want this webhook to have. Example: `Updated description`. |
| `link` | `array` | No | — | Array of projectFlows that you want to link this webhook to. |

### Example Path Parameters

```json
{
  "id": "66de320d6a5c6ef0e02d4223"
}
```

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "name": "Updated webhook name",
  "description": "Updated description"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "66de320d6a5c6ef0e02d4223",
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [],
    "isActive": true,
    "name": "Updated webhook name",
    "url": "https://your-app.example.com/webhooks/verifik",
    "notification": {
      "success": false,
      "fail": true,
      "_id": "66de320d6a5c6ef0e02d4222"
    },
    "updatedAt": "2024-09-08T23:23:57.678Z",
    "createdAt": "2024-09-08T23:23:57.678Z",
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
PUT https://api.verifik.co/v2/webhooks/{id}
```

- Path params: `id`
- Body params: `name`, `url`, `description`, `link`
