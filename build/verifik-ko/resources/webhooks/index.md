# 웹훅 개요

> Verifik의 3개 웹훅 파이프라인, 실시간 이벤트 페이로드, HMAC-SHA256 서명 검증, 무중단 시크릿 순환, 재시도 백오프 및 멱등성 종합 가이드.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/webhooks/

> **INFO: 실시간 이벤트 콜백**
웹훅을 사용하면 비동기 워크플로의 상태가 전환될 때마다 Verifik이 백엔드로 실시간 HTTP `POST` 콜백을 전송하므로 **SmartEnroll (KYC & HumanID)**, **Document Liveness**, **SmartScan**, **SmartFleet**, **SmartBatch / SmartReports**, **SmartAccess Auth**, **Reports B2C** 전반에서 폴링 루프를 제거할 수 있습니다.

---

## 3-파이프라인 웹훅 아키텍처

Verifik은 제품 영역별로 최적화된 세 가지 웹훅 파이프라인을 운영합니다. 연동 중인 제품에 맞는 파이프라인을 선택하세요:

| 파이프라인 | 관리 API | 대상 제품 | 페이로드 봉투 | 서명 헤더 | 재시도 정책 |
| --- | --- | --- | --- | --- | --- |
| **1. 코어 플랫폼 웹훅** | `/v2/webhooks` 및 `/v2/webhook-events` | **SmartEnroll**, **SmartScan**, **Document Liveness**, **SmartFleet**, **SmartBatch / SmartReports**, **SmartSign** | `{ "type": "<event>", "object": { ... } }` | `X-Verifik-Signature: t=<unix>,v1=<hex>` (24시간 이중 `v1` 순환; 레거시 웹훅은 순환 전까지 미서명) | **6회 재시도**: `1m`, `5m`, `15m`, `1h`, `4h`, `12h` (±10% 지터; `410 Gone` 시 재시도 중단) |
| **2. SmartAccess 인증 웹훅** | `/v3/auth/webhooks` | **SmartAccess** 신원 및 세션 수명 주기 (13개 `auth.*` 이벤트) | `{ "id", "type", "created", "data" }` | `X-Verifik-Signature: t=<unix>,v1=<hex>` | 데드레터 검사를 포함한 관리형 비동기 전달 ([SmartAccess 웹훅](/verifik-ko/access/users-sessions-webhooks)) |
| **3. Reports B2C 웹훅** | `/v3/reports-b2c/webhooks` | **Reports B2C** 주문, 선불 팩 구매, PDF 내보내기, 공유 링크 | `{ "webhook_type", "status", "order_id" / "pack_order_id", "data" }` | `X-Signature-V2` (정규 JSON 대상 HMAC-SHA256) + `X-Signature-V2-Previous` (24시간 유예) | **총 3회 시도**: 최초 전송 + `15s`, `60s` ([Reports B2C 웹훅](/verifik-ko/resources/reports-b2c-webhooks)) |

---

## 코어 플랫폼 웹훅 (`/v2/webhooks`)

### 페이로드 봉투 구조

모든 코어 플랫폼 웹훅은 `Content-Type: application/json` 헤더와 2개 최상위 필드로 구성된 JSON 봉투로 HTTP `POST` 전송됩니다:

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

- **`type`** — 전체 이벤트 이름입니다. ProjectFlow 범위 이벤트(SmartEnroll / SmartAccess 로그인)는 `${projectFlow.type}_` 접두사를 가집니다(예: `onboarding_app_registration_completed`, `onboarding_document_liveness_failed`). 제품 단위 이벤트는 고유 제품 접두사를 사용합니다(예: `document_liveness_completed`, `fleet_alert_created`, `smart_batch_batch_completed`).
- **`object`** — 주요 엔티티 스냅샷(`appRegistration`, `documentValidation`, `documentLiveness`, `emailValidation`, `phoneValidation`, `biometricValidation`, `fleetAlert`, `batch` 등)입니다. 민감한 OTP 코드는 전송 전 제거됩니다.

전체 카탈로그는 [지원되는 이벤트](/verifik-ko/resources/supported-events)를 참고하세요.

### 표준 전달 헤더

모든 코어 플랫폼 웹훅 요청에는 다음 HTTP 헤더가 포함됩니다:

| 헤더 | 설명 |
| --- | --- |
| `User-Agent` | `Verifik-Webhooks/2.0` |
| `X-Verifik-Event` | 정확한 이벤트 `type` 문자열 (`payload.type`과 동일) |
| `X-Verifik-Event-Id` | 모든 재시도에서 동일하게 유지되는 고유 이벤트 ID — **멱등성** 키로 사용하세요 |
| `X-Verifik-Timestamp` | Verifik이 요청에 서명하고 전송한 Unix 타임스탬프(초) |
| `X-Verifik-Attempt` | 1부터 시작하는 시도 횟수 (최초 전송 `1`, 재시도 `2`–`7`) |
| `X-Verifik-Signature` | `t=<unix>,v1=<hex>` 형식의 HMAC-SHA256 서명 (24시간 시크릿 순환 기간 동안 `v1` 두 개 포함) |

> **TIP: 기존 웹훅 하위 호환성**
`POST /v2/webhooks`로 생성한 새 웹훅은 자동으로 `whsec_...` 서명 시크릿을 생성하며(생성 응답에서 **1회만** 반환), 모든 발신 요청에 `X-Verifik-Signature`로 서명합니다. 서명 도입 이전에 생성된 레거시 웹훅은 [`POST /v2/webhooks/:id/rotate-secret`](/verifik-ko/resources/rotate-webhook-secret)을 호출해 무중단으로 HMAC 서명을 활성화하기 전까지 표준 `X-Verifik-*` 메타데이터 헤더와 함께 계속 전송됩니다.

### 이벤트 구독 필터링 (`events`)

기본값(`events: []`)은 연결된 ProjectFlow 또는 제품 범위의 모든 이벤트를 수신합니다. 웹훅 생성/수정 시 `events` 배열을 전달해 수신 이벤트를 제한할 수 있습니다:

- **정확한 이벤트 이름**: `["onboarding_app_registration_completed", "onboarding_document_liveness_failed", "document_liveness_failed"]`
- **접두사 와일드카드**: `["onboarding_*", "document_liveness_*", "fleet_*", "smart_batch_*"]`
- **모든 이벤트**: `[]` 또는 `["*"]`

> **NOTE: 단독 문서 라이브니스 이벤트**
단독 `POST /v2/document-liveness` 또는 SmartScan 재실행에서 발생하는 제품 수준 문서 라이브니스 이벤트(`document_liveness_completed`, `document_liveness_failed`)는 `document_liveness_*`, `document_liveness_completed` 또는 `document_liveness_failed`를 명시적으로 구독한 활성 클라이언트 웹훅으로 전달됩니다. SmartEnroll 2단계 실패(`onboarding_document_liveness_failed`)는 항상 ProjectFlow에 연결된 웹훅으로 전송됩니다.

---

## 서명 검증 및 멱등성

Verifik은 타임스탬프를 접두사로 붙인 정확한 원시 UTF-8 요청 본문에 대해 **HMAC-SHA256**으로 `X-Verifik-Signature`를 계산합니다:

```text
signed_payload = "<timestamp>.<raw_request_body>"
expected_hex   = HMAC-SHA256(signing_secret, signed_payload)
```

수신된 코어 플랫폼 웹훅을 안전하게 검증하려면:

1. JSON 파서가 공백이나 키 순서를 변경하기 전에 **정확한 원시 요청 본문(raw body) 바이트**를 읽으세요.
2. `X-Verifik-Signature`에서 `t=<timestamp>`와 **모든** `v1=<hex>` 서명을 파싱하세요(24시간 키 순환 기간 동안 `v1` 항목이 두 개일 수 있음).
3. 리플레이 공격 방지를 위해 `t`가 현재 Unix 시각과 **300초**(5분) 이상 차이 나는 요청은 거부하세요.
4. `HMAC-SHA256(secret, "<timestamp>.<rawBody>")`를 계산해 **상수 시간 비교(constant-time comparison)**로 각 `v1` 서명과 비교하세요.
5. 재시도 요청이 중복 처리되지 않도록 DB나 캐시에서 `X-Verifik-Event-Id`로 중복을 제거하세요.

#### Node.js (Express)

```javascript
const express = require('express');
const crypto = require('crypto');

const app = express();
const WEBHOOK_SECRET = process.env.VERIFIK_WEBHOOK_SECRET; // whsec_...
const processedEventIds = new Set();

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

    if (eventId && processedEventIds.has(eventId)) {
      return res.status(200).json({ received: true, duplicate: true });
    }
    if (eventId) processedEventIds.add(eventId);

    const { type, object } = JSON.parse(rawBody);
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
PROCESSED_EVENTS: set[str] = set()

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
	seenEvents    sync.Map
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

## 전달 보장, 재시도 및 보안

### 비차단 전송 및 타임아웃
코어 플랫폼 웹훅 전송은 비동기로 실행되므로 고객 서버가 느리거나 응답하지 않아도 최종 사용자의 SmartEnroll 및 검증 호출에 지연이 발생하지 않습니다. 각 웹훅의 `timeoutMs`는 구성 가능합니다(기본값 **`10000` ms**, 허용 범위 `2000`–`15000` ms). 모든 HTTP `2xx` 응답은 성공으로 기록됩니다.

### 지수 백오프 재시도 일정
서버가 비-`2xx` 상태를 반환하거나 타임아웃/네트워크 오류가 발생하면 Verifik은 ±10% 지터를 적용해 최대 **6회 자동 재시도**를 예약합니다:

| 재시도 회차 | 이전 실패 후 대기 시간 |
| --- | --- |
| 재시도 1 (`X-Verifik-Attempt: 2`) | **1분** |
| 재시도 2 (`X-Verifik-Attempt: 3`) | **5분** |
| 재시도 3 (`X-Verifik-Attempt: 4`) | **15분** |
| 재시도 4 (`X-Verifik-Attempt: 5`) | **1시간** |
| 재시도 5 (`X-Verifik-Attempt: 6`) | **4시간** |
| 재시도 6 (`X-Verifik-Attempt: 7`) | **12시간** |

- **`410 Gone` 또는 SSRF 차단 시 재시도 중단**: HTTP `410 Gone`을 반환하면 해당 이벤트의 재시도가 영구 중단됩니다.
- **`Retry-After` 지원**: HTTP `429` 또는 `503` 응답 시 숫자형 `Retry-After` 헤더(`60`~`3600`초 범위)를 준수합니다.
- **수동 재전송**: [`PUT /v2/webhook-events/:id/resend`](/verifik-ko/resources/webhook-events)를 통해 언제든지 이벤트를 조회하고 재전송할 수 있습니다.

### SSRF 보호 및 HTTPS 강제
- 프로덕션 웹훅 URL은 유효한 TLS 인증서가 적용된 **`https://`**여야 합니다.
- 사설 IP 대역, 루프백 호스트(`localhost`, `127.0.0.1`, `::1`), 클라우드 메타데이터 IP(`169.254.169.254`) 및 내부 호스트명은 아웃바운드 연결 전에 Verifik의 SSRF 검증기가 차단합니다.

### 임시 데이터 보관 및 종료 이벤트
SmartEnroll 프로젝트가 **데이터 보관(`ephemeral` 모드)**을 활성화한 경우, Verifik은 설정된 보관 기간에 따라 PII 및 생체 아티팩트를 삭제하기 **전에** 종료 웹훅 이벤트(`onboarding_app_registration_completed`, `onboarding_app_registration_failed`, `onboarding_app_registration_completed_without_kyc`)를 전달합니다. 종료 웹훅 수신 즉시 필요한 필드를 저장하세요. 자세한 내용은 [데이터 보관](/verifik-ko/smartenroll/data-retention)을 참고하세요.

---

## 관련 리소스

- [웹훅 연동 가이드](/verifik-ko/resources/webhook-integration) — Express `express.raw()` HMAC 검증 및 `POST /v2/webhooks/test` 로컬 구성
- [지원되는 이벤트](/verifik-ko/resources/supported-events) — 코어 플랫폼 이벤트 접미사 및 전체 `type` 카탈로그
- [Smart Enroll (KYC) 웹훅](/verifik-ko/resources/smart-enroll-kyc-webhooks) — 온보딩 타임라인, 2단계 문서 라이브니스, HumanID (`zelfKey`), 수동 검토
- [SmartFleet 웹훅](/verifik-ko/resources/smart-fleet-webhooks) — 차량 모니터링 `fleet_alert_*` 이벤트
- [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks) — `smart_batch_*` 리포트 및 배치 수명 주기 이벤트
- [Reports B2C 웹훅](/verifik-ko/resources/reports-b2c-webhooks) — `/v3/reports-b2c/webhooks` 정규 JSON 서명 및 주문 이벤트
- [SmartAccess 인증 웹훅](/verifik-ko/access/users-sessions-webhooks) — `/v3/auth/webhooks` (`auth.*` 이벤트)
- [Webhook 객체](/verifik-ko/resources/the-webhook-object) · [Webhook 생성](/verifik-ko/resources/create-a-webhook) · [Webhook 테스트](/verifik-ko/resources/test-a-webhook) · [Webhook 시크릿 순환](/verifik-ko/resources/rotate-webhook-secret) · [Webhook 이벤트 및 재전송](/verifik-ko/resources/webhook-events)
