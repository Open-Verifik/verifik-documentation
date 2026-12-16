# Webhook Events & Redelivery

> List, inspect retry history, sync, and manually resend Core Platform webhook delivery events via /v2/webhook-events.
> Canonical docs: https://docs.verifik.co/resources/webhook-events/

Every Core Platform webhook dispatch creates a persistent `WebhookEvent` record containing delivery status, HTTP status code, latency (`latencyMs`), attempt counter, error diagnostics, and the transmitted payload. Use `/v2/webhook-events` to audit deliveries, inspect retry chains, and trigger manual redeliveries.

---

## Endpoints Summary

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/v2/webhook-events` | List and filter webhook delivery logs for your account |
| `GET` | `/v2/webhook-events/:id` | Retrieve a single delivery log (pass `?allSameEvents=true` to include all retry attempts) |
| `PUT` | `/v2/webhook-events/:id/resend` | Synchronously resend a past webhook event (works for both ProjectFlow and product-level events) |
| `POST` | `/v2/webhook-events/sync` | Synchronize / refresh pending webhook event state |

---

## 1. List Webhook Events (`GET /v2/webhook-events`)

Query delivery logs filtered by webhook, ProjectFlow, AppRegistration, event type, or delivery outcome.

### Query Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `page` | `number` | Page index (default `1`) |
| `perPage` | `number` | Records per page (default `20`) |
| `where_webhook` | `string` | Filter by Webhook `_id` |
| `where_projectFlow` | `string` | Filter by ProjectFlow `_id` |
| `where_appRegistration` | `string` | Filter by AppRegistration `_id` |
| `where_type` | `string` | Exact event `type` (e.g., `onboarding_app_registration_completed`, `onboarding_document_liveness_failed`) |
| `where_status` | `string` | Queue state (`sent`, `queue`, `processing`, `received`, `failed`) |
| `where_response.status` | `string` | Outcome (`success` or `fail`) |

```bash
curl -X GET "https://api.verifik.co/v2/webhook-events?where_webhook=66df272bf82f3bfab17dea9b&page=1&perPage=20" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### Example Delivery Record

```json
{
  "_id": "674fa0129c114e0019b10021",
  "eventId": "evt_674fa0129c114e0019b10021",
  "webhook": "66df272bf82f3bfab17dea9b",
  "projectFlow": "66df24f4c80823e06a348019",
  "appRegistration": "674f9e2b1d8c3a001f4b9012",
  "type": "onboarding_document_liveness_failed",
  "status": "sent",
  "attempt": 1,
  "signed": true,
  "sentAt": "2026-10-30T22:25:01.104Z",
  "response": {
    "status": "success",
    "httpStatus": 200,
    "latencyMs": 118,
    "errorCode": null
  }
}
```

---

## 2. Inspect Event & Retry Chain (`GET /v2/webhook-events/:id`)

Retrieve full payload details for a specific event. Pass `allSameEvents=true` to return all retry attempts sharing the same initial delivery (`firstEvent`).

```bash
curl -X GET "https://api.verifik.co/v2/webhook-events/674fa0129c114e0019b10021?allSameEvents=true" \
  -H "Authorization: Bearer <your_jwt_token>"
```

---

## 3. Resend a Webhook Event (`PUT /v2/webhook-events/:id/resend`)

Triggers an immediate, synchronous redelivery of the recorded event using the webhook's current URL and active signing secret. Works across both ProjectFlow-scoped events (SmartEnroll) and product-level events (Document Liveness, SmartFleet, SmartBatch, SmartSign).

```bash
curl -X PUT "https://api.verifik.co/v2/webhook-events/674fa0129c114e0019b10021/resend" \
  -H "Authorization: Bearer <your_jwt_token>"
```

The resent attempt keeps the same `X-Verifik-Event-Id` header and increments `X-Verifik-Attempt`, with a freshly generated `X-Verifik-Timestamp` and `X-Verifik-Signature`.

---

## 4. Sync Webhook Events (`POST /v2/webhook-events/sync`)

Triggers synchronization of pending webhook event delivery states for your workspace.

```bash
curl -X POST "https://api.verifik.co/v2/webhook-events/sync" \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json"
```

---

## Related Resources

- [Webhooks Overview](/resources/webhooks)
- [Test a Webhook](/resources/test-a-webhook)
- [Rotate Webhook Secret](/resources/rotate-webhook-secret)
- [Supported Events](/resources/supported-events)
