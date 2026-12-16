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
| `link` | `array` | No | — | Array of ProjectFlow IDs to link to this webhook immediately (syncs both integrations.webhook and legacy webhook). Example: `["66df24f4c80823e06a348019"]`. |
| `events` | `array` | No | — | Optional event subscription filter. Empty array [] subscribes to all events. Supports exact names or prefix wildcards (e.g. onboarding_*, document_liveness_*). Example: `["onboarding_*", "document_liveness_*"]`. |
| `notification` | `object` | No | — | Email alert configuration ({ email, success, fail }). Defaults to { success: false, fail: true }. Example: `{"email":"alerts@example.com","success":false,"fail":true}`. |
| `timeoutMs` | `number` | No | — | Delivery timeout in milliseconds (clamped between 2000 and 15000, default 10000). |

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "name": "KYC Onboarding Events",
  "isActive": true,
  "description": "Receives signed KYC verification completion events",
  "link": [
    "66df24f4c80823e06a348019"
  ],
  "events": [
    "onboarding_*",
    "document_liveness_*"
  ],
  "notification": {
    "email": "alerts@example.com",
    "success": false,
    "fail": true
  },
  "timeoutMs": 10000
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
    "events": [
      "onboarding_*",
      "document_liveness_*"
    ],
    "isActive": true,
    "name": "KYC Onboarding Events",
    "url": "https://your-app.example.com/webhooks/verifik",
    "timeoutMs": 10000,
    "signingSecret": "whsec_4f8e2a1b9c3d7e6f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d",
    "signingSecretPreview": "whsec_••••4c5d",
    "notification": {
      "email": "alerts@example.com",
      "success": false,
      "fail": true,
      "_id": "66df272bf82f3bfab17dea9a"
    },
    "_id": "66df272bf82f3bfab17dea9b",
    "updatedAt": "2026-10-30T16:49:47.373Z",
    "createdAt": "2026-10-30T16:49:47.373Z",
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

:::important Store Your One-Time `signingSecret`
The plaintext `signingSecret` (`whsec_...`) is returned **only once** in the `POST /v2/webhooks` response. Store it immediately in your secrets manager or environment variables. Subsequent `GET` requests return only `signingSecretPreview`. If you ever lose the secret, call [Rotate Webhook Secret](/resources/rotate-webhook-secret).

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/webhooks
```

- Body params: `url`, `name`, `isActive`, `description`, `link`, `events`, `notification`, `timeoutMs`
