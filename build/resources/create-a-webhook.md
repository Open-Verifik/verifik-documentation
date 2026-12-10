# Create a Webhook

> Create a new webhook for receiving notifications
> Canonical docs: https://docs.verifik.co/resources/create-a-webhook/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks`

This API allows you to create a new webhook within your account. You can associate a webhook with project Flows in this step or when you update the webhook.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `string` | Yes | — | The url where we will send the information via POST. Example: `https://your-app.example.com/webhooks/verifik`. |
| `name` | `string` | Yes | — | The name of your webhook to identify it easily. Example: `KYC Onboarding Events`. |
| `isActive` | `boolean` | Yes | — | This boolean will enable/disable it whenever you require it. Example: `true`. |
| `description` | `string` | No | — | Description to know what information you will be sending there. Example: `Receives signed KYC verification completion events`. |

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "name": "KYC Onboarding Events",
  "isActive": true,
  "description": "Receives signed KYC verification completion events",
  "link": [
    "66df24f4c80823e06a348019"
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [
      "66df24f4c80823e06a348019"
    ],
    "isActive": true,
    "name": "KYC Onboarding Events",
    "url": "https://your-app.example.com/webhooks/verifik",
    "notification": {
      "success": false,
      "fail": true,
      "_id": "66df272bf82f3bfab17dea9a"
    },
    "_id": "66df272bf82f3bfab17dea9b",
    "updatedAt": "2024-09-09T16:49:47.373Z",
    "createdAt": "2024-09-09T16:49:47.373Z",
    "__v": 0
  }
}
```

#### Error

```json
{
  "code": "MissingParameter",
  "message": "missing url\n"
}
```

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/webhooks
```

- Body params: `url`, `name`, `isActive`, `description`
