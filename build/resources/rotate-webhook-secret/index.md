# Rotate Webhook Secret

> Rotate a webhook's HMAC-SHA256 signing secret with a 24-hour dual-signature grace window for zero-downtime key rotation.
> Canonical docs: https://docs.verifik.co/resources/rotate-webhook-secret/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks/{id}/rotate-secret`

Generates a new whsec_ HMAC-SHA256 signing secret for a webhook and moves the previous secret into a 24-hour grace period. During the grace window, Verifik sends dual v1 signatures in X-Verifik-Signature so you can roll out the new secret across your servers with zero downtime.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | The unique identifier (_id) of the webhook to rotate. Example: `66df272bf82f3bfab17dea9b`. |

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "66df272bf82f3bfab17dea9b",
    "signingSecret": "whsec_9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f",
    "signingSecretPreview": "whsec_••••7e6f",
    "previousSigningSecretExpiresAt": "2026-10-31T22:25:00.000Z"
  }
}
```

#### 404 Not Found

```json
{
  "code": "NotFound",
  "message": "webhook_not_found"
}
```

## Zero-Downtime Dual-Signature Rotation

1. Call `POST /v2/webhooks/:id/rotate-secret` and securely store the returned one-time `signingSecret` (`whsec_...`). It cannot be retrieved again after this response.
2. For the next **24 hours** (until `previousSigningSecretExpiresAt`), every delivery carries both signatures in `X-Verifik-Signature`:
   ```text
   X-Verifik-Signature: t=1761863100,v1=<new_secret_hmac>,v1=<previous_secret_hmac>
   ```
3. Deploy the new secret to your webhook receiver. Because standard verifiers check **every** `v1=` entry in the header, traffic continues verifying seamlessly before and after deployment.
4. Legacy unsigned webhooks created before HMAC signing was introduced can also call this endpoint to opt into signed deliveries immediately.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/webhooks/{id}/rotate-secret
```

- Path params: `id` (required)
