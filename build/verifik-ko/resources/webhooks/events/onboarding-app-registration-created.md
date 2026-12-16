# onboarding_app_registration_created — App Registration Created

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-created/
Fired immediately when a new SmartEnroll onboarding session (`AppRegistration`) is created for an end user.

## 발생 원인 및 시점

- Triggered when a user opens a hosted SmartEnroll link or your backend creates a registration via `POST /v2/app-registrations`.
- Initializes the onboarding lifecycle with `status: "STARTED"` or `"ONGOING"` and links `project` and `projectFlow`.

### 예외 사례 및 운영 참고사항

- If `projectFlow.type` is `login` instead of `onboarding`, the emitted `type` uses `login_` as the prefix.
- Email and phone fields are usually not populated yet until the user completes the sign-up form.

## 이벤트 수명 주기

**가능한 후속 이벤트:**

- [`onboarding_app_registration_sync_sign_up_form`](/verifik-ko/resources/webhooks/events/onboarding-app-registration-sync-sign-up-form) — Sync: Sign-Up Form Submitted
- [`onboarding_email_validation_created`](/verifik-ko/resources/webhooks/events/onboarding-email-validation-created) — Email OTP Created
- [`onboarding_phone_validation_created`](/verifik-ko/resources/webhooks/events/onboarding-phone-validation-created) — Phone OTP Created

## 전달, 서명 및 재시도 계약

| 속성 | 사양 |
| --- | --- |
| 파이프라인 | [코어 플랫폼 (/v2/webhooks)](/verifik-ko/resources/webhooks) |
| 도메인 | 앱 등록 (SmartEnroll) |
| HTTP 메서드 및 봉투 구조 | `POST` · `{ type, object }` |
| 플로우 접두사 | 예 (`${projectFlow.type}_${suffix}`, 일반적으로 `onboarding_`) |
| 서명 검증 | HMAC-SHA256 via X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; over `<timestamp>.<rawBody>` (dual v1 emitted during 24h secret rotation; legacy webhooks unsigned until rotated). |
| 멱등성 키 | `X-Verifik-Event-Id` |
| 재시도 정책 | Up to 6 retries: 1m → 5m → 15m → 1h → 4h → 12h (±10% jitter; honors Retry-After on 429/503; stops permanently on HTTP 410 Gone). |
| 기본 타임아웃 | `10000 ms` |
| 종료 이벤트 | 아니오 |
| 임시 보관 삭제 | 아니오 |
| 마스킹 필드 | `otp`, `encryptedOcr`, `prompt` |
| 일치하는 `events` 구독 패턴 | `onboarding_app_registration_created`, `onboarding_*`, `*` |

## 샘플 HTTP 헤더

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: onboarding_app_registration_created
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
X-Verifik-Signature: t=1797445800,v1=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

## 샘플 JSON 페이로드

```json
{
  "type": "onboarding_app_registration_created",
  "object": {
    "_id": "6b21d698eccfdc6b1f54cb7f",
    "status": "STARTED",
    "currentStep": "signUpForm",
    "project": "6af1feefe1a9fe457c28a0d9",
    "projectFlow": "6af1feefe1a9fe457c28a0da",
    "client": "6af1feefe1a9fe457c28a0d1",
    "language": "en",
    "createdAt": "2026-12-16T18:30:00.000Z",
    "updatedAt": "2026-12-16T18:30:00.000Z"
  }
}
```

## 필드 레퍼런스

| 필드 경로 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `type` | `string` | 예 | Exact event type string (`onboarding_app_registration_created`). |
| `object._id` | `string` | 예 | Unique `AppRegistration` ObjectId used to correlate all downstream KYC events. |
| `object.status` | `string` | 예 | Initial lifecycle status (`STARTED` or `ONGOING`). |
| `object.currentStep` | `string` | 아니오 | Active onboarding step identifier (e.g. `signUpForm`). |
| `object.project` | `string` | 예 | Verifik Project ObjectId. |
| `object.projectFlow` | `string` | 예 | SmartEnroll `ProjectFlow` ObjectId whose webhook receives this event. |

## 권장 백엔드 처리 작업

1. Create or update a pending KYC record in your database keyed by `object._id`.
2. Deduplicate deliveries with `X-Verifik-Event-Id` and verify `X-Verifik-Signature` against the raw request body.
3. Track funnel drop-off by recording `object.createdAt` alongside your internal user ID.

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

  if (type === 'onboarding_app_registration_created') {
    console.log('Handled onboarding_app_registration_created:', object?._id || object?.alertId);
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
  if (type === 'onboarding_app_registration_created') {
    console.log('onboarding_app_registration_created', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId);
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
    if payload.get("type") == "onboarding_app_registration_created":
        obj = payload.get("object", {})
        print("Handled onboarding_app_registration_created:", obj.get("_id") or obj.get("alertId"))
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
    "type": "onboarding_app_registration_completed"
  }'
```

> **AI 에이전트 / MCP**: `verifik_describe_webhook_event(eventType="onboarding_app_registration_created")`로 비용 없이 이 계약을 확인하고, `verifik_test_webhook`으로 실시간 서명 테스트를 전송할 수 있습니다.

## 관련 리소스

- [지원되는 이벤트 (대화형 탐색기)](/verifik-ko/resources/supported-events)
- [코어 플랫폼 (/v2/webhooks)](/verifik-ko/resources/webhooks)
- [기계 판독 가능 JSON 카탈로그](/webhooks-events-catalog.json)
