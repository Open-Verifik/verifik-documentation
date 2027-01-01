# Webhooks Overview

> Comprehensive guide to Verifik's three webhook pipelines, real-time event payloads, HMAC-SHA256 signature verification, zero-downtime secret rotation, retry backoff, and idempotency.
> Canonical docs: https://docs.verifik.co/resources/webhooks/

> **INFO: Real-Time Event Callbacks**
Webhooks let Verifik push real-time HTTP `POST` callbacks to your backend whenever an asynchronous workflow transitions state—eliminating polling loops across **SmartEnroll (KYC & HumanID)**, **Document Liveness**, **SmartScan**, **SmartFleet**, **SmartBatch / SmartReports**, **SmartAccess Auth**, and **Reports B2C**.

---

## Three-Pipeline Webhook Architecture

Verifik operates three purpose-built webhook pipelines tailored to each product surface. Choose the pipeline that matches the product you are integrating:

| Pipeline | Management API | Products Covered | Payload Envelope | Signing Header | Retry Policy |
| --- | --- | --- | --- | --- | --- |
| **1. Core Platform Webhooks** | `/v2/webhooks` & `/v2/webhook-events` | **SmartEnroll**, **SmartScan**, **Document Liveness**, **SmartFleet**, **SmartBatch / SmartReports**, **SmartSign** | `{ "type": "<event>", "object": { ... } }` | `X-Verifik-Signature: t=<unix>,v1=<hex>` (24h dual `v1` rotation; legacy webhooks unsigned until rotated) | **6 retries**: `1m`, `5m`, `15m`, `1h`, `4h`, `12h` (±10% jitter; no retry on `410 Gone`) |
| **2. SmartAccess Auth Webhooks** | `/v3/auth/webhooks` | **SmartAccess** identity & session lifecycle (13 `auth.*` events) | `{ "id", "event", "timestamp", "data" }` | `X-Verifik-Signature: t=<unix>,v1=<hex>` | Managed async delivery with dead-letter inspection ([SmartAccess Webhooks](/access/users-sessions-webhooks)) |
| **3. Reports B2C Webhooks** | `/v3/reports-b2c/webhooks` | **Reports B2C** orders, pack purchases, PDF exports, share links | `{ "webhook_type", "status", "order_id" / "pack_order_id", "data" }` | `X-Signature-V2` (HMAC-SHA256 over canonical JSON) + `X-Signature-V2-Previous` (24h grace) | **3 attempts**: initial + `15s`, `60s` ([Reports B2C Webhooks](/resources/reports-b2c-webhooks)) |

---

## Core Platform Webhooks (`/v2/webhooks`)

### Payload Envelope

Every Core Platform webhook is delivered as an HTTP `POST` with `Content-Type: application/json` and a flat two-field JSON envelope:

```json
{
  "type": "onboarding_app_registration_completed",
  "object": {
    "_id": "674f9e2b1d8c3a001f4b9012",
    "status": "COMPLETED",
    "project": "66df24f4c80823e06a348010",
    "projectFlow": "66df24f4c80823e06a348019",
    "email": "user@example.com",
    "phone": "+573001234567",
    "zelfKey": {
      "enabled": true,
      "mode": "human_id",
      "outputFormat": "qr_code"
    },
    "createdAt": "2026-10-30T22:24:10.000Z",
    "updatedAt": "2026-10-30T22:25:00.000Z"
  }
}
```

- **`type`** — Full event name. For ProjectFlow-scoped events (SmartEnroll / SmartAccess login), `type` is prefixed with `${projectFlow.type}_` (e.g., `onboarding_app_registration_completed`, `onboarding_document_liveness_failed`). Product-level events use their product prefix (e.g., `document_liveness_completed`, `fleet_alert_soat_expiring`, `smart_batch_batch_completed`).
- **`object`** — Primary entity snapshot (`appRegistration`, `documentValidation`, `documentLiveness`, `emailValidation`, `phoneValidation`, `biometricValidation`, `fleetAlert`, `batch`, etc.). Sensitive OTP codes are stripped before dispatch.

See [Supported Events](/resources/supported-events) for the complete catalog.

### Standard Delivery Headers

Every Core Platform delivery includes these HTTP headers:

| Header | Description |
| --- | --- |
| `User-Agent` | `Verifik-Webhooks/2.0` |
| `X-Verifik-Event` | Exact event `type` string (same as `payload.type`) |
| `X-Verifik-Event-Id` | Stable unique event ID shared across all retry attempts — use this key for **idempotency** |
| `X-Verifik-Timestamp` | Unix timestamp (seconds) when Verifik signed and dispatched the attempt |
| `X-Verifik-Attempt` | 1-based attempt counter (`1` for initial delivery, `2`–`7` for retries) |
| `X-Verifik-Signature` | HMAC-SHA256 signature formatted as `t=<unix>,v1=<hex>` (or `t=<unix>,v1=<currentHex>,v1=<previousHex>` during a 24h secret rotation window) |

> **TIP: Backwards Compatibility for Existing Webhooks**
New webhooks created via `POST /v2/webhooks` automatically generate a `whsec_...` signing secret (returned **once** on creation) and sign every outgoing request with `X-Verifik-Signature`. Legacy webhooks created prior to signing rollout continue delivering with all standard `X-Verifik-*` metadata headers (unsigned) until you call [`POST /v2/webhooks/:id/rotate-secret`](/resources/rotate-webhook-secret) to opt into HMAC signing with zero downtime.

### Event Subscription Filtering (`events`)

By default (`events: []`), a webhook receives all events for its linked ProjectFlows or product scope. You can optionally narrow deliveries by passing an `events` array when creating or updating a webhook:

- **Exact event names**: `["onboarding_app_registration_completed", "onboarding_document_liveness_failed", "document_liveness_failed"]`
- **Prefix wildcards**: `["onboarding_*", "document_liveness_*", "fleet_*", "smart_batch_*"]`
- **All events**: `[]` or `["*"]`

> **NOTE: Standalone Document Liveness Events**
Product-level Document Liveness events (`document_liveness_completed` and `document_liveness_failed`) emitted from standalone `POST /v2/document-liveness` or SmartScan re-runs are dispatched to active client webhooks that explicitly subscribe to `document_liveness_*`, `document_liveness_completed`, or `document_liveness_failed`. SmartEnroll Step 2 liveness failures (`onboarding_document_liveness_failed`) are always dispatched to the ProjectFlow's linked webhook.

---

## Signature Verification & Idempotency

Verifik computes `X-Verifik-Signature` using **HMAC-SHA256** over the exact raw UTF-8 request body prefixed with the timestamp:

```text
signed_payload = "<timestamp>.<raw_request_body>"
expected_hex   = HMAC-SHA256(signing_secret, signed_payload)
```

To verify incoming Core Platform webhooks safely:

1. Read the **exact raw request body** bytes before any JSON parser mutates whitespace or key order.
2. Parse `t=<timestamp>` and **all** `v1=<hex>` signatures from `X-Verifik-Signature` (there may be two `v1` entries during a 24-hour key rotation window).
3. Reject requests whose `t` timestamp differs from current Unix time by more than **300 seconds** (5 minutes) to prevent replay attacks.
4. Compute `HMAC-SHA256(secret, "<timestamp>.<rawBody>")` and compare against each `v1` signature using a **constant-time comparison**.
5. Deduplicate using `X-Verifik-Event-Id` in your database or cache so retried deliveries are processed at most once.

#### Node.js (Express)

```javascript
const express = require('express');
const crypto = require('crypto');

const app = express();
const WEBHOOK_SECRET = process.env.VERIFIK_WEBHOOK_SECRET; // whsec_...
const processedEventIds = new Set(); // Use Redis or your database in production

function verifyVerifikSignature(rawBody, signatureHeader, secret, toleranceSec = 300) {
  if (!signatureHeader || !secret) return false;

  let timestamp = null;
  const signatures = [];
  for (const part of signatureHeader.split(',')) {
    const [key, value] = part.trim().split('=');
    if (key === 't') timestamp = Number(value);
    if (key === 'v1' && value) signatures.push(value);
  }

  if (!Number.isFinite(timestamp) || signatures.length === 0) return false;
  if (Math.abs(Math.floor(Date.now() / 1000) - timestamp) > toleranceSec) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`, 'utf8')
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  return signatures.some((sig) => {
    const sigBuf = Buffer.from(sig, 'utf8');
    return sigBuf.length === expectedBuf.length && crypto.timingSafeEqual(sigBuf, expectedBuf);
  });
}

app.post(
  '/webhooks/verifik',
  express.raw({ type: 'application/json' }),
  async (req, res) => {
    const rawBody = req.body.toString('utf8');
    const sigHeader = req.headers['x-verifik-signature'];
    const eventId = req.headers['x-verifik-event-id'];

    if (!verifyVerifikSignature(rawBody, sigHeader, WEBHOOK_SECRET)) {
      return res.status(401).json({ error: 'Invalid webhook signature' });
    }

    // Idempotency check
    if (eventId && processedEventIds.has(eventId)) {
      return res.status(200).json({ received: true, duplicate: true });
    }
    if (eventId) processedEventIds.add(eventId);

    const { type, object } = JSON.parse(rawBody);

    // Acknowledge immediately and process asynchronously
    res.status(200).json({ received: true });

    console.log('Verified Verifik event:', { eventId, type, id: object?._id });
  }
);

app.listen(3000, () => console.log('Webhook listener running on port 3000'));
```

#### Next.js (App Router)

```typescript
import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const WEBHOOK_SECRET = process.env.VERIFIK_WEBHOOK_SECRET ?? '';

function verifySignature(rawBody: string, header: string | null, secret: string): boolean {
  if (!header || !secret) return false;
  let timestamp = NaN;
  const v1List: string[] = [];

  for (const segment of header.split(',')) {
    const [k, v] = segment.trim().split('=');
    if (k === 't') timestamp = Number(v);
    if (k === 'v1' && v) v1List.push(v);
  }

  if (!Number.isFinite(timestamp) || v1List.length === 0) return false;
  if (Math.abs(Math.floor(Date.now() / 1000) - timestamp) > 300) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`, 'utf8')
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  return v1List.some((candidate) => {
    const buf = Buffer.from(candidate, 'utf8');
    return buf.length === expectedBuf.length && crypto.timingSafeEqual(buf, expectedBuf);
  });
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const sigHeader = req.headers.get('x-verifik-signature');
  const eventId = req.headers.get('x-verifik-event-id');

  if (!verifySignature(rawBody, sigHeader, WEBHOOK_SECRET)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const { type, object } = JSON.parse(rawBody);
  // Check eventId against Redis/DB for idempotency before applying state changes
  console.log('Verifik webhook:', { eventId, type, entityId: object?._id });

  return NextResponse.json({ received: true });
}
```

#### Python (FastAPI)

```python
import hashlib
import hmac
import json
import os
import time
from fastapi import FastAPI, HTTPException, Request, status

app = FastAPI()
WEBHOOK_SECRET = os.environ.get("VERIFIK_WEBHOOK_SECRET", "")
PROCESSED_EVENTS: set[str] = set()  # Replace with Redis/database in production

def verify_verifik_signature(raw_body: bytes, header: str | None, secret: str, tolerance_sec: int = 300) -> bool:
    if not header or not secret:
        return False

    timestamp = None
    signatures: list[str] = []
    for part in header.split(","):
        if "=" not in part:
            continue
        key, val = part.strip().split("=", 1)
        if key == "t" and val.isdigit():
            timestamp = int(val)
        elif key == "v1" and val:
            signatures.append(val)

    if timestamp is None or not signatures:
        return False
    if abs(int(time.time()) - timestamp) > tolerance_sec:
        return False

    signed_payload = f"{timestamp}.".encode("utf-8") + raw_body
    expected = hmac.new(secret.encode("utf-8"), signed_payload, hashlib.sha256).hexdigest()
    return any(hmac.compare_digest(expected, sig) for sig in signatures)

@app.post("/webhooks/verifik")
async def handle_verifik_webhook(request: Request):
    raw_body = await request.body()
    sig_header = request.headers.get("x-verifik-signature")
    event_id = request.headers.get("x-verifik-event-id")

    if not verify_verifik_signature(raw_body, sig_header, WEBHOOK_SECRET):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid signature")

    if event_id and event_id in PROCESSED_EVENTS:
        return {"received": True, "duplicate": True}
    if event_id:
        PROCESSED_EVENTS.add(event_id)

    payload = json.loads(raw_body.decode("utf-8"))
    event_type = payload.get("type")
    entity = payload.get("object", {})
    print(f"Verified event {event_id}: {event_type} ({entity.get('_id')})")

    return {"received": True}
```

#### Go (net/http)

```go
package main

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"io"
	"log"
	"math"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"
)

var (
	webhookSecret = os.Getenv("VERIFIK_WEBHOOK_SECRET")
	seenEvents    sync.Map // Use Redis or SQL unique constraint in production
)

func verifySignature(rawBody []byte, header, secret string) bool {
	if header == "" || secret == "" {
		return false
	}
	var ts int64
	var sigs []string
	for _, part := range strings.Split(header, ",") {
		kv := strings.SplitN(strings.TrimSpace(part), "=", 2)
		if len(kv) != 2 {
			continue
		}
		if kv[0] == "t" {
			ts, _ = strconv.ParseInt(kv[1], 10, 64)
		} else if kv[0] == "v1" && kv[1] != "" {
			sigs = append(sigs, kv[1])
		}
	}
	if ts == 0 || len(sigs) == 0 {
		return false
	}
	if math.Abs(float64(time.Now().Unix()-ts)) > 300 {
		return false
	}

	mac := hmac.New(sha256.New, []byte(secret))
	mac.Write([]byte(strconv.FormatInt(ts, 10) + "."))
	mac.Write(rawBody)
	expected := hex.EncodeToString(mac.Sum(nil))

	for _, sig := range sigs {
		if hmac.Equal([]byte(expected), []byte(sig)) {
			return true
		}
	}
	return false
}

func webhookHandler(w http.ResponseWriter, r *http.Request) {
	rawBody, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "failed to read body", http.StatusBadRequest)
		return
	}

	if !verifySignature(rawBody, r.Header.Get("X-Verifik-Signature"), webhookSecret) {
		http.Error(w, "invalid signature", http.StatusUnauthorized)
		return
	}

	eventID := r.Header.Get("X-Verifik-Event-Id")
	if eventID != "" {
		if _, loaded := seenEvents.LoadOrStore(eventID, true); loaded {
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write([]byte(`{"received":true,"duplicate":true}`))
			return
		}
	}

	var envelope struct {
		Type   string         `json:"type"`
		Object map[string]any `json:"object"`
	}
	if err := json.Unmarshal(rawBody, &envelope); err != nil {
		http.Error(w, "invalid json", http.StatusBadRequest)
		return
	}

	log.Printf("Verified Verifik event %s: %s", eventID, envelope.Type)
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write([]byte(`{"received":true}`))
}

func main() {
	http.HandleFunc("/webhooks/verifik", webhookHandler)
	log.Fatal(http.ListenAndServe(":3000", nil))
}
```

---

## Delivery Guarantees, Retries & Security

### Non-Blocking Dispatch & Timeouts
Core Platform webhook dispatch runs asynchronously so slow or unreachable customer endpoints never add latency to end-user SmartEnroll or verification calls. Each webhook has a configurable `timeoutMs` (default **`10000` ms**, allowed range `2000`–`15000` ms). Any `2xx` HTTP response is recorded as a successful delivery.

### Exponential Retry Schedule
If your server returns a non-`2xx` status, times out, or encounters a network error, Verifik schedules up to **6 automatic retries** with ±10% jitter:

| Retry Attempt | Delay After Previous Failure |
| --- | --- |
| Retry 1 (`X-Verifik-Attempt: 2`) | **1 minute** |
| Retry 2 (`X-Verifik-Attempt: 3`) | **5 minutes** |
| Retry 3 (`X-Verifik-Attempt: 4`) | **15 minutes** |
| Retry 4 (`X-Verifik-Attempt: 5`) | **1 hour** |
| Retry 5 (`X-Verifik-Attempt: 6`) | **4 hours** |
| Retry 6 (`X-Verifik-Attempt: 7`) | **12 hours** |

- **No retry on `410 Gone` or SSRF blocks**: Returning HTTP `410 Gone` permanently halts retries for that delivery.
- **`Retry-After` support**: On HTTP `429` or `503`, Verifik honors numeric `Retry-After` headers (clamped between `60` and `3600` seconds).
- **Manual redelivery**: Any event can be inspected and re-sent at any time via [`PUT /v2/webhook-events/:id/resend`](/resources/webhook-events).

### SSRF Protection & HTTPS Enforcement
- Production webhook URLs must use **`https://`** with a valid TLS certificate.
- Private IP ranges, loopback hosts (`localhost`, `127.0.0.1`, `::1`), cloud metadata IPs (`169.254.169.254`), and internal hostnames are blocked by Verifik's SSRF validator before any outbound connection is opened.

### Ephemeral Data Retention & Terminal Events
When a SmartEnroll project enables **Data Retention (`ephemeral` mode)**, Verifik delivers the terminal webhook event (`onboarding_app_registration_completed`, `onboarding_app_registration_failed`, or `onboarding_app_registration_completed_without_kyc`) **before** purging PII and biometric artifacts according to your retention window. Always persist any fields you need when you receive the terminal webhook. See [Data Retention](/smartenroll/data-retention) for details.

---

## Related Resources

- [Webhook Integration Guide](/resources/webhook-integration) — Local setup with Express raw-body HMAC verification and `POST /v2/webhooks/test`
- [Supported Events](/resources/supported-events) — Complete catalog of Core Platform event suffixes and full `type` names
- [Smart Enroll (KYC) Webhooks](/resources/smart-enroll-kyc-webhooks) — Onboarding timeline, Document Liveness Step 2, HumanID (`zelfKey`), and manual review
- [SmartFleet Webhooks](/resources/smart-fleet-webhooks) — Vehicle monitoring `fleet_alert_*` events
- [SmartReports Webhooks](/resources/smart-reports-webhooks) — `smart_batch_*` report and batch lifecycle events
- [Reports B2C Webhooks](/resources/reports-b2c-webhooks) — `/v3/reports-b2c/webhooks` canonical JSON signing and order events
- [SmartAccess Auth Webhooks](/access/users-sessions-webhooks) — `/v3/auth/webhooks` (`auth.*` events)
- [The Webhook Object](/resources/the-webhook-object) · [Create a Webhook](/resources/create-a-webhook) · [Test a Webhook](/resources/test-a-webhook) · [Rotate Webhook Secret](/resources/rotate-webhook-secret) · [Webhook Events & Redelivery](/resources/webhook-events)
