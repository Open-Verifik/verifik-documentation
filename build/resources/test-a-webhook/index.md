# Test a Webhook

> Send a live test payload to a webhook URL (optionally signed with an existing webhook's whsec_ secret) and inspect latency, status code, and headers.
> Canonical docs: https://docs.verifik.co/resources/test-a-webhook/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks/test`

Dispatches a synchronous test event to your webhook URL and returns the HTTP status code, latency, and delivery diagnostics. Pass webhookId to sign the test request with that webhook's real whsec_ signing secret so you can verify your HMAC signature handler end-to-end.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `string` | Yes | — | Target HTTPS endpoint URL to receive the test POST request. Example: `https://your-app.example.com/webhooks/verifik`. |
| `webhookId` | `string` | No | — | Optional existing Webhook ID owned by your account. When provided, Verifik signs the test payload with that webhook's active whsec_ secret and includes full X-Verifik-* headers. Example: `66df272bf82f3bfab17dea9b`. |
| `type` | `string` | No | — | Sample event type to synthesize. Supported values: health_check (default), onboarding_app_registration_completed, onboarding_document_liveness_failed, document_liveness_completed, smart_batch_batch_completed, fleet_alert. |

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "webhookId": "66df272bf82f3bfab17dea9b",
  "type": "onboarding_document_liveness_failed"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "success": true,
    "statusCode": 200,
    "latencyMs": 142,
    "signed": true,
    "type": "onboarding_document_liveness_failed",
    "headersSent": [
      "Content-Type",
      "User-Agent",
      "X-Verifik-Event",
      "X-Verifik-Event-Id",
      "X-Verifik-Timestamp",
      "X-Verifik-Attempt",
      "X-Verifik-Signature"
    ]
  }
}
```

#### 400 Bad Request

```json
{
  "code": "InvalidParameter",
  "message": "url must be a valid public HTTPS endpoint"
}
```

## Sample Event Types

| `type` value | What it simulates |
| --- | --- |
| `health_check` *(default)* | Lightweight ping payload verifying connectivity and signature handling |
| `onboarding_app_registration_completed` | Completed SmartEnroll registration including sample `zelfKey` HumanID metadata |
| `onboarding_document_liveness_failed` | SmartEnroll Step 2 Document Liveness rejection (`isLive: false`) with forensic score summary |
| `document_liveness_completed` | Standalone / SmartScan Document Liveness completion event |
| `smart_batch_batch_completed` | Completed SmartBatch / SmartReports job summary |
| `fleet_alert` | SmartFleet monitoring alert event |

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/webhooks/test
```

- Body params: `url` (required), `webhookId` (optional), `type` (optional)
