# onboarding_document_liveness_failed — Document Liveness Failed (SmartEnroll Step 2)

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-document-liveness-failed/
Fired when SmartEnroll Step 2 Document Liveness detects a spoofed ID (screen replay, printed copy, portrait swap, or digital forgery) BEFORE returning HTTP 409.

## 발생 원인 및 시점

- Triggered automatically during `POST /v3/document-validations` when `projectFlow.documents.documentLiveness` is enabled and `isLive` evaluates to `false`.
- Dispatched non-blocking BEFORE the API returns HTTP `409 document_liveness_failed` so your fraud/monitoring backend captures forensic evidence even when the enrollee retries.

### 예외 사례 및 운영 참고사항

- Fires BEFORE HTTP `409 document_liveness_failed` is returned to the client SDK.
- Non-terminal event: does NOT trigger ephemeral data-retention purge.
- Distinct from standalone `document_liveness_failed` (no prefix), which is emitted by standalone `POST /v2/document-liveness`.

## 이벤트 수명 주기

**일반적인 선행 이벤트:**

- [`onboarding_app_registration_sync_instructions`](/verifik-ko/resources/webhooks/events/onboarding-app-registration-sync-instructions) — Sync: Instructions Acknowledged

**가능한 후속 이벤트:**

- [`onboarding_document_validation_created`](/verifik-ko/resources/webhooks/events/onboarding-document-validation-created) — Document Validation Created
- [`onboarding_app_registration_failed`](/verifik-ko/resources/webhooks/events/onboarding-app-registration-failed) — App Registration Failed

## 전달, 서명 및 재시도 계약

| 속성 | 사양 |
| --- | --- |
| 파이프라인 | [코어 플랫폼 (/v2/webhooks)](/verifik-ko/resources/webhooks) |
| 도메인 | 문서 검증 및 2단계 라이브니스 |
| HTTP 메서드 및 봉투 구조 | `POST` · `{ type, object }` |
| 플로우 접두사 | 예 (`${projectFlow.type}_${suffix}`, 일반적으로 `onboarding_`) |
| 서명 검증 | HMAC-SHA256 via X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; over `<timestamp>.<rawBody>` (dual v1 emitted during 24h secret rotation; legacy webhooks unsigned until rotated). |
| 멱등성 키 | `X-Verifik-Event-Id` |
| 재시도 정책 | Up to 6 retries: 1m → 5m → 15m → 1h → 4h → 12h (±10% jitter; honors Retry-After on 429/503; stops permanently on HTTP 410 Gone). |
| 기본 타임아웃 | `10000 ms` |
| 종료 이벤트 | 아니오 |
| 임시 보관 삭제 | 아니오 |
| 마스킹 필드 | `otp`, `encryptedOcr`, `prompt` |
| 일치하는 `events` 구독 패턴 | `onboarding_document_liveness_failed`, `onboarding_*`, `*` |

## 샘플 HTTP 헤더

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: onboarding_document_liveness_failed
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
X-Verifik-Signature: t=1797445800,v1=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

## 샘플 JSON 페이로드

```json
{
  "type": "onboarding_document_liveness_failed",
  "object": {
    "_id": "6b21d698eccfdc6b1f54cb82",
    "status": "FAILED",
    "failedReason": "document_liveness_failed",
    "appRegistration": "6b21d698eccfdc6b1f54cb7f",
    "project": "6af1feefe1a9fe457c28a0d9",
    "projectFlow": "6af1feefe1a9fe457c28a0da",
    "documentLiveness": {
      "_id": "6b21d698eccfdc6b1f54cb83",
      "isLive": false,
      "aggregatedScore": 0.24,
      "aggregateWarnings": [
        "SCREEN_REPLAY_DETECTED"
      ],
      "screenReplayProbability": 0.18,
      "printedCopyProbability": 0.89,
      "portraitSubstitutionProbability": 0.94,
      "digitalManipulationProbability": 0.91
    },
    "createdAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## 필드 레퍼런스

| 필드 경로 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `type` | `string` | 예 | Exact event type string (`onboarding_document_liveness_failed`). |
| `object.status` | `string` | 예 | Always `"FAILED"` when Step 2 Document Liveness rejects the capture. |
| `object.failedReason` | `string` | 예 | Always `"document_liveness_failed"`. |
| `object.appRegistration` | `string` | 예 | Parent `AppRegistration` ObjectId. |
| `object.documentLiveness.isLive` | `boolean` | 예 | `false` indicating a detected presentation attack or manipulation. |
| `object.documentLiveness.aggregatedScore` | `number` | 예 | Minimum authenticity score across active detectors (`0.00`–`1.00`). |
| `object.documentLiveness.aggregateWarnings` | `string[]` | 예 | Triggered fraud warning codes (e.g. `SCREEN_REPLAY_DETECTED`, `PRINTED_COPY_DETECTED`). |
| `object.documentLiveness.screenReplayProbability` | `number` | 아니오 | Screen replay authenticity score (`0.00`–`1.00`, lower means higher spoof probability). |

## 권장 백엔드 처리 작업

1. Verify `X-Verifik-Signature` and deduplicate via `X-Verifik-Event-Id`.
2. Record `object.documentLiveness.aggregateWarnings` and per-detector scores in your fraud audit trail.
3. Do not hard-ban on the first capture failure unless required — the user may retry up to `documents.attemptLimit`.

## 수신 핸들러 구현 예제

#### Node.js (Express)

```javascript
import crypto from 'node:crypto';
import express from 'express';

const app = express();
const SECRET = process.env.VERIFIK_WEBHOOK_SECRET; // whsec_...
const seen = new Set(); // 프로덕션에서는 Redis 또는 DB를 사용하세요

function verifySignature(rawBody, header, secret) {
  if (!header || !secret) return false;
  let ts = NaN;
  const sigs = [];
  for (const seg of header.split(',')) {
    const [k, v] = seg.trim().split('=');
    if (k === 't') ts = Number(v);
    if (k === 'v1' && v) sigs.push(v);
  }
  if (!Number.isFinite(ts) || !sigs.length || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) return false;
  const expected = Buffer.from(crypto.createHmac('sha256', secret).update(`${ts}.${rawBody}`, 'utf8').digest('hex'), 'utf8');
  return sigs.some((sig) => {
    const buf = Buffer.from(sig, 'utf8');
    return buf.length === expected.length && crypto.timingSafeEqual(buf, expected);
  });
}

app.post('/webhooks/verifik', express.raw({ type: 'application/json' }), (req, res) => {
  const rawBody = req.body.toString('utf8');
  if (!verifySignature(rawBody, req.headers['x-verifik-signature'], SECRET)) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  const eventId = req.headers['x-verifik-event-id'];
  if (eventId && seen.has(eventId)) return res.status(200).json({ received: true, duplicate: true });
  if (eventId) seen.add(eventId);

  const { type, object } = JSON.parse(rawBody);
  res.status(200).json({ received: true });

  if (type === 'onboarding_document_liveness_failed') {
    console.log('Handled onboarding_document_liveness_failed:', object?._id || object?.alertId);
  }
});
```

#### Next.js (App Router)

```typescript
import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const SECRET = process.env.VERIFIK_WEBHOOK_SECRET ?? '';

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const header = req.headers.get('x-verifik-signature') ?? '';
  let ts = NaN;
  const v1: string[] = [];
  for (const seg of header.split(',')) {
    const [k, v] = seg.trim().split('=');
    if (k === 't') ts = Number(v);
    if (k === 'v1' && v) v1.push(v);
  }
  if (!Number.isFinite(ts) || !v1.length || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }
  const expected = Buffer.from(crypto.createHmac('sha256', SECRET).update(`${ts}.${rawBody}`, 'utf8').digest('hex'), 'utf8');
  const ok = v1.some((sig) => {
    const b = Buffer.from(sig, 'utf8');
    return b.length === expected.length && crypto.timingSafeEqual(b, expected);
  });
  if (!ok) return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });

  const { type, object } = JSON.parse(rawBody);
  if (type === 'onboarding_document_liveness_failed') {
    console.log('onboarding_document_liveness_failed', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId);
  }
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
from fastapi import FastAPI, HTTPException, Request

app = FastAPI()
SECRET = os.environ["VERIFIK_WEBHOOK_SECRET"]
PROCESSED: set[str] = set()

@app.post("/webhooks/verifik")
async def handle_verifik(request: Request):
    raw_body = await request.body()
    header = request.headers.get("x-verifik-signature", "")
    ts = None
    sigs = []
    for part in header.split(","):
        if "=" not in part:
            continue
        k, v = part.strip().split("=", 1)
        if k == "t" and v.isdigit():
            ts = int(v)
        elif k == "v1" and v:
            sigs.append(v)
    if ts is None or not sigs or abs(int(time.time()) - ts) > 300:
        raise HTTPException(status_code=401, detail="Invalid signature")

    expected = hmac.new(SECRET.encode(), f"{ts}.".encode() + raw_body, hashlib.sha256).hexdigest()
    if not any(hmac.compare_digest(expected, s) for s in sigs):
        raise HTTPException(status_code=401, detail="Invalid signature")

    event_id = request.headers.get("x-verifik-event-id")
    if event_id and event_id in PROCESSED:
        return {"received": True, "duplicate": True}
    if event_id:
        PROCESSED.add(event_id)

    payload = json.loads(raw_body.decode("utf-8"))
    if payload.get("type") == "onboarding_document_liveness_failed":
        obj = payload.get("object", {})
        print("Handled onboarding_document_liveness_failed:", obj.get("_id") or obj.get("alertId"))
    return {"received": True}
```

## 이 이벤트 테스트

`POST https://api.verifik.co/v2/webhooks/test` 엔드포인트로 서명된 테스트 이벤트를 전송하세요:

```bash
curl -X POST "https://api.verifik.co/v2/webhooks/test" \
  -H "Authorization: Bearer $VERIFIK_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://your-app.example.com/webhooks/verifik",
    "webhookId": "<YOUR_WEBHOOK_ID>",
    "type": "onboarding_document_liveness_failed"
  }'
```

> **AI 에이전트 / MCP**: `verifik_describe_webhook_event(eventType="onboarding_document_liveness_failed")`로 비용 없이 이 계약을 확인하고, `verifik_test_webhook`으로 실시간 서명 테스트를 전송할 수 있습니다.

## 관련 리소스

- [지원되는 이벤트 (대화형 탐색기)](/verifik-ko/resources/supported-events)
- [코어 플랫폼 (/v2/webhooks)](/verifik-ko/resources/webhooks)
- [기계 판독 가능 JSON 카탈로그](/webhooks-events-catalog.json)
