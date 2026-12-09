# Webhooks Integration Guide

> Comprehensive guide to Verifik webhooks for real-time event notifications, payload schemas, HMAC signature verification, and delivery guarantees.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/webhooks/

> **INFO: Real-Time Event Streaming**
Webhooks allow your system to receive real-time HTTP callbacks when events occur in your Verifik account, eliminating the need to poll API endpoints for updates on asynchronous operations such as **SmartBatch** file processing, **SmartEnroll** identity verification, and multi-source background screenings.

Verifik uses webhooks to push immediate notifications to your backend whenever an asynchronous task completes or transitions state. By implementing a webhook endpoint, your application can react instantly to user verifications, batch results, and risk alerts.

---

## Why Use Webhooks?

Traditional REST polling wastes bandwidth, increases latency, and introduces unnecessary API rate consumption. With Verifik webhooks:
- **Instant Notification**: Receive event payloads within milliseconds of completion.
- **Efficient Scaling**: Remove continuous polling loops for large SmartBatch jobs and KYC flows.
- **Resilient Delivery**: Automatic retry schedule with exponential backoff ensures guaranteed message receipt.
- **Cryptographic Security**: HMAC-SHA256 request signatures verify payload origin and prevent tampering.

---

## Supported Event Types

Verifik dispatches structured event notifications across our core product suites:

### SmartEnroll (eKYC & Identity)
- `enrollment.started` — User opened the verification link and began the biometric capture flow.
- `enrollment.completed` — Document capture and selfie submission completed by user; processing initiated.
- `enrollment.approved` — Identity validation and biometric match successfully verified.
- `enrollment.rejected` — Verification failed due to document invalidity, fraud detection, or mismatch.

### SmartBatch (High-Volume Processing)
- `batch.created` — Batch upload registered and file schema validated.
- `batch.processing` — Asynchronous workers have begun executing batch lookups.
- `batch.completed` — All rows processed; aggregate report and CSV result ready for download.
- `batch.failed` — Fatal error occurred during file parsing or queue execution.

### Verifications & Background Checks
- `verification.completed` — Single asynchronous identity, vehicle, or business verification finished.
- `background_check.ready` — Comprehensive multi-registry background check and dossier PDF generated.

### SmartFleet & Monitoring
- `fleet.inspection_expired` — Vehicle technical inspection or insurance policy has expired.
- `vehicle.fine_detected` — New traffic infraction registered for a monitored fleet license plate.

---

## Webhook Payload Schema

Every webhook POST payload follows a standardized JSON wrapper:

```json
{
  "eventId": "evt_9f83a21b4e6d",
  "eventType": "enrollment.approved",
  "createdAt": "2026-10-30T22:25:00.000Z",
  "attempt": 1,
  "data": {
    "enrollmentId": "enr_123456789",
    "projectFlowId": "flow_8829102",
    "status": "APPROVED",
    "subject": {
      "documentType": "CC",
      "documentNumber": "1234567890",
      "fullName": "JUAN CARLOS PEREZ GOMEZ",
      "country": "CO"
    },
    "score": 0.98,
    "reportUrl": "https://api.verifik.co/v2/reports/enr-123456789.pdf"
  }
}
```

---

## Security & HMAC Signature Verification

To protect your webhook receiver against spoofing, man-in-the-middle attacks, and replay exploits, Verifik signs every webhook payload with a cryptographic **HMAC-SHA256 signature**.

When configuring a webhook, Verifik provides a unique **Signing Secret** (starting with `whsec_`).

### HTTP Request Headers
Each webhook delivery includes the following custom headers:
- `x-verifik-signature`: The hexadecimal HMAC-SHA256 signature calculated over the raw request body.
- `x-verifik-timestamp`: Unix timestamp (in seconds) indicating when the webhook was generated.
- `x-verifik-event-id`: Unique identifier for the dispatched event (`eventId`).

### Signature Verification Examples

#### Node.js (Express)

```javascript
const express = require('express');
const crypto = require('crypto');

const app = express();
const WEBHOOK_SECRET = process.env.VERIFIK_WEBHOOK_SECRET;

// Use express.raw() to capture the unparsed request body string
app.post(
  '/webhooks/verifik',
  express.raw({ type: 'application/json' }),
  (req, res) => {
    const signature = req.headers['x-verifik-signature'];
    const timestamp = req.headers['x-verifik-timestamp'];

    // 1. Verify timestamp freshness to prevent replay attacks (tolerance: 5 minutes)
    const currentTime = Math.floor(Date.now() / 1000);
    if (Math.abs(currentTime - parseInt(timestamp, 10)) > 300) {
      return res.status(400).send('Timestamp out of range.');
    }

    // 2. Compute expected HMAC-SHA256 hash
    const expectedSignature = crypto
      .createHmac('sha256', WEBHOOK_SECRET)
      .update(req.body)
      .digest('hex');

    // 3. Timing-safe comparison to prevent timing attacks
    const signatureValid = crypto.timingSafeEqual(
      Buffer.from(signature, 'hex'),
      Buffer.from(expectedSignature, 'hex')
    );

    if (!signatureValid) {
      return res.status(401).send('Invalid webhook signature.');
    }

    // 4. Parse payload and process asynchronously
    const payload = JSON.parse(req.body.toString('utf8'));
    console.log('Received valid event:', payload.eventType);

    // Return 200 OK immediately
    res.status(200).json({ received: true });
  }
);

app.listen(3000, () => console.log('Webhook server running on port 3000'));
```

#### Python (FastAPI)

```python
import os
import time
import hmac
import hashlib
from fastapi import FastAPI, Request, HTTPException, status

app = FastAPI()
WEBHOOK_SECRET = os.environ.get("VERIFIK_WEBHOOK_SECRET", "").encode('utf-8')

@app.post("/webhooks/verifik")
async def handle_verifik_webhook(request: Request):
    signature = request.headers.get("x-verifik-signature")
    timestamp = request.headers.get("x-verifik-timestamp")

    if not signature or not timestamp:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Missing signature headers")

    # Verify timestamp within 5-minute window
    if abs(int(time.time()) - int(timestamp)) > 300:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Expired timestamp")

    raw_body = await request.body()

    # Calculate expected signature
    computed_signature = hmac.new(
        WEBHOOK_SECRET,
        msg=raw_body,
        digestmod=hashlib.sha256
    ).hexdigest()

    # Timing-safe comparison
    if not hmac.compare_digest(signature, computed_signature):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid signature")

    payload = await request.json()
    print(f"Processed event: {payload.get('eventType')}")

    return {"received": True}
```

---

## Delivery Guarantees & Retry Policy

Verifik guarantees **at-least-once delivery** for all webhook events:

### Success Criteria
A delivery is considered successful when your server returns an HTTP response status code between `200` and `299` within **5 seconds**.

### Retry Schedule
If your endpoint returns an HTTP 4xx, 5xx, fails to respond, or times out, Verifik schedules up to **5 automatic retries** using exponential backoff:
1. **Immediate Retry**: Within 15 seconds of the initial failure.
2. **Retry 2**: 5 minutes later.
3. **Retry 3**: 30 minutes later.
4. **Retry 4**: 2 hours later.
5. **Retry 5**: 8 hours later.

If all retries are exhausted, the event is logged as failed in your dashboard, where you can manually trigger redelivery.

### Idempotency Handling
Because network interruptions or late timeouts can cause duplicate webhook deliveries, you should design your receiver to be **idempotent**:
1. Store received `eventId` values in your database or cache (e.g., Redis).
2. Before processing an incoming event, check if the `eventId` has already been handled.
3. If previously processed, simply return `200 OK` without duplicating actions.

---

## Webhook Management API

You can programmatically manage your webhooks via our REST API:

### 1. Register a Webhook Endpoint
```bash
curl -X POST https://api.verifik.co/v2/webhooks \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://api.yourcompany.com/webhooks/verifik",
    "description": "Production KYC and Batch Receiver",
    "events": [
      "enrollment.approved",
      "enrollment.rejected",
      "batch.completed"
    ]
  }'
```

### 2. List Configured Webhooks
```bash
curl -X GET https://api.verifik.co/v2/webhooks \
  -H "Authorization: Bearer <your_jwt_token>"
```

### 3. Update a Webhook
```bash
curl -X PUT https://api.verifik.co/v2/webhooks/wh_98a72b1c4e \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "events": ["*"]
  }'
```

### 4. Delete a Webhook
```bash
curl -X DELETE https://api.verifik.co/v2/webhooks/wh_98a72b1c4e \
  -H "Authorization: Bearer <your_jwt_token>"
```

---

## Best Practices

1. **Acknowledge Fast**: Return `200 OK` immediately upon validating the HMAC signature. Offload heavy processing (e.g. database transactions, email dispatch, PDF rendering) to an asynchronous worker queue.
2. **Always Enforce HTTPS**: Webhook URLs must use valid SSL/TLS certificates signed by recognized certificate authorities.
3. **Protect Signing Secrets**: Store your webhook signing secret in environment variables or key vaults. Never commit secrets to source control.
4. **Inspect Raw Bodies**: Always verify the signature against the exact raw, unparsed request bytes before deserializing JSON.

---

## Related Resources

- [The Webhook Object](/resources/the-webhook-object) — Full property schema of the Webhook entity.
- [Create a Webhook](/resources/create-a-webhook) — API reference for endpoint registration.
- [Update a Webhook](/resources/update-a-webhook) — Modifying subscribed event filters and destination URLs.
- [Delete a Webhook](/resources/delete-a-webhook) — Removing an inactive webhook configuration.
- [Retrieve a Webhook](/resources/retrieve-a-webhook) — Inspecting configuration and delivery logs.
- [List all Webhooks](/resources/list-all-webhooks) — Paginated catalog of your organization's endpoints.
- [Webhook Integration](/resources/webhook-integration) — Architectural integration patterns.
- [Smart Enroll (KYC) Webhooks](/resources/smart-enroll-kyc-webhooks) — KYC-specific event payload schemas.
- [Supported Events](/resources/supported-events) — Comprehensive listing of all platform event codes.
