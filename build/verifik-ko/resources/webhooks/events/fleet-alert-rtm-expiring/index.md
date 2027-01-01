# fleet_alert_rtm_expiring — SmartFleet: Technical Inspection (RTM) Expiring

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-rtm-expiring/
Fired when a vehicle's technical-mechanical inspection (RTM) enters the configured warning window.

## 발생 원인 및 시점

- Fired when a vehicle's technical-mechanical inspection (RTM) enters the configured warning window.
- Sent when the SmartFleet watch rule enables the `webhook` channel. A rule with a `webhookUrl` uses only the active Webhook with exactly that URL; a rule without one uses the client's first active Webhook.

### 예외 사례 및 운영 참고사항

- Product-level event (no `onboarding_` prefix). If the client has no active webhook, channel delivery is logged as `skipped` (`no_webhook_configured`).
- If the rule's `webhookUrl` does not match an active webhook, delivery is logged as `failed` (`webhook_url_not_registered`) and the alert is not sent to any other webhook.

## 전달, 서명 및 재시도 계약

| 속성 | 사양 |
| --- | --- |
| 파이프라인 | [코어 플랫폼 (/v2/webhooks)](/verifik-ko/resources/webhooks) |
| 도메인 | SmartFleet 모니터링 |
| HTTP 메서드 및 봉투 구조 | `POST` · `{ type, object }` |
| 플로우 접두사 | 아니오 (정확한 제품 이벤트 이름) |
| 서명 검증 | HMAC-SHA256 via X-Verifik-Signature: t=&lt;unix&gt;,v1=&lt;hex&gt; over `<timestamp>.<rawBody>` (dual v1 emitted during 24h secret rotation; legacy webhooks unsigned until rotated). |
| 멱등성 키 | `X-Verifik-Event-Id` |
| 재시도 정책 | Up to 6 retries: 1m → 5m → 15m → 1h → 4h → 12h (±10% jitter; honors Retry-After on 429/503; stops permanently on HTTP 410 Gone). |
| 기본 타임아웃 | `10000 ms` |
| 종료 이벤트 | 아니오 |
| 임시 보관 삭제 | 아니오 |
| 마스킹 필드 | `otp`, `encryptedOcr`, `prompt` |
| 일치하는 `events` 구독 패턴 | `fleet_alert_rtm_expiring`, `fleet_alert_*`, `fleet_*`, `*` |

## 샘플 HTTP 헤더

```http
Content-Type: application/json
User-Agent: Verifik-Webhooks/2.0
X-Verifik-Event: fleet_alert_rtm_expiring
X-Verifik-Event-Id: evt_6b21d698eccfdc6b1f54cb7f
X-Verifik-Timestamp: 1797445800
X-Verifik-Attempt: 1
X-Verifik-Signature: t=1797445800,v1=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

## 샘플 JSON 페이로드

```json
{
  "type": "fleet_alert_rtm_expiring",
  "object": {
    "alertId": "6b21d698eccfdc6b1f54cb88",
    "type": "rtm_expiring",
    "severity": "warning",
    "title": "Technical inspection expiring soon",
    "detectedAt": "2026-12-16T18:30:00.000Z",
    "payload": {
      "checkType": "rtm",
      "documentId": "RTM-0001",
      "expiresAt": "2027-01-01T00:00:00.000Z",
      "issuer": "Example Inspection Center",
      "status": "VIGENTE",
      "daysRemaining": 15,
      "thresholdDays": 30,
      "statusInvalid": false
    },
    "asset": {
      "id": "6b21d698eccfdc6b1f54cb89",
      "plate": "ABC123",
      "vin": null,
      "nickname": "Truck 1",
      "group": "north",
      "country": "co"
    }
  }
}
```

## 필드 레퍼런스

| 필드 경로 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `type` | `string` | 예 | Exact event type string (`fleet_alert_rtm_expiring`). |
| `object.alertId` | `string` | 예 | Unique SmartFleet alert ObjectId. |
| `object.type` | `string` | 예 | Alert subtype (`"rtm_expiring"`). |
| `object.severity` | `string` | 예 | Alert severity (`info`, `warning`, or `critical`). |
| `object.title` | `string` | 예 | Human-readable alert headline. |
| `object.detectedAt` | `string (ISO 8601)` | 예 | Timestamp when SmartFleet detected the condition. |
| `object.payload` | `object` | 예 | Alert-specific structured attributes. |
| `object.payload.checkType` | `string` | 예 | Check that raised the alert. |
| `object.payload.documentId` | `string` | 예 | Certificate number, or `null`. |
| `object.payload.expiresAt` | `string (ISO 8601)` | 예 | Expiry date. |
| `object.payload.issuer` | `string` | 예 | Company that issued the certificate, or `null`. |
| `object.payload.status` | `string` | 예 | Status as reported, or `null`. |
| `object.payload.daysRemaining` | `number` | 예 | Whole days until expiry; negative once it has passed. |
| `object.payload.thresholdDays` | `number` | 예 | Days of notice set on the watch rule. |
| `object.payload.statusInvalid` | `boolean` | 예 | `true` when the reported status is not valid, even if the date has not passed. |
| `object.asset.plate` | `string` | 예 | Monitored vehicle license plate. |
| `object.asset.country` | `string` | 예 | ISO-2 country code (e.g. `co`). |

## 권장 백엔드 처리 작업

1. Schedule a diagnostic inspection appointment before the RTM certificate lapses.
2. Deduplicate by `X-Verifik-Event-Id` or `object.alertId` and verify `X-Verifik-Signature`.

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

  if (type === 'fleet_alert_rtm_expiring') {
    console.log('Handled fleet_alert_rtm_expiring:', object?._id || object?.alertId);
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
  if (type === 'fleet_alert_rtm_expiring') {
    console.log('fleet_alert_rtm_expiring', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId);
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
    if payload.get("type") == "fleet_alert_rtm_expiring":
        obj = payload.get("object", {})
        print("Handled fleet_alert_rtm_expiring:", obj.get("_id") or obj.get("alertId"))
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
    "type": "fleet_alert"
  }'
```

> **AI 에이전트 / MCP**: `verifik_describe_webhook_event(eventType="fleet_alert_rtm_expiring")`로 비용 없이 이 계약을 확인하고, `verifik_test_webhook`으로 실시간 서명 테스트를 전송할 수 있습니다.

## 관련 리소스

- [지원되는 이벤트 (대화형 탐색기)](/verifik-ko/resources/supported-events)
- [코어 플랫폼 (/v2/webhooks)](/verifik-ko/resources/webhooks)
- [기계 판독 가능 JSON 카탈로그](/webhooks-events-catalog.json)
