# Reports B2C 웹훅 (`/v3/reports-b2c/webhooks`)

> /v3/reports-b2c/webhooks 레퍼런스 — 주문 및 팩 수명 주기 이벤트, 정규 JSON HMAC-SHA256 검증, 이중 시크릿 순환 및 전달 로그.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/reports-b2c-webhooks/

Reports B2C는 리셀러 및 스토어프론트 연동을 위해 리포트 주문, 선불 팩 구매, PDF 내보내기 및 공유 링크 이벤트를 처리하는 전용 웹훅 파이프라인을 제공합니다.

---

## 관리 엔드포인트

모든 엔드포인트에는 유효한 Verifik `Authorization: Bearer <token>` 헤더가 필요합니다.

| 메서드 | 엔드포인트 | 설명 |
| --- | --- | --- |
| `GET` | `/v3/reports-b2c/webhooks` | 구성된 Reports B2C 웹훅 목록 조회 |
| `POST` | `/v3/reports-b2c/webhooks` | 웹훅 생성 (`whsec_`로 시작하는 일회성 `secret` 반환) |
| `PATCH` | `/v3/reports-b2c/webhooks/:id` | `url`, `events`, `isActive` 또는 `description` 수정 |
| `DELETE` | `/v3/reports-b2c/webhooks/:id` | 웹훅 삭제 |
| `POST` | `/v3/reports-b2c/webhooks/:id/rotate-secret` | 24시간 이중 시크릿 유예 기간으로 서명 시크릿 순환 |
| `POST` | `/v3/reports-b2c/webhooks/:id/test` | 서명된 `webhook.test` 요청을 전송해 엔드포인트 검증 |
| `GET` | `/v3/reports-b2c/webhooks/:id/deliveries` | 최근 전달 시도 및 HTTP 응답 로그 조회 |

---

## 구독 가능한 이벤트

기본값 `"events": ["*"]`를 전달해 모든 수명 주기 이벤트를 수신하거나 특정 이벤트만 구독할 수 있습니다. 각 행을 클릭해 정확한 정규 JSON 봉투, 헤더, 필드 및 검증 코드를 확인하세요:

| 이벤트 유형 | 발생 시점 | 레퍼런스 (.md) |
| --- | --- | --- |
| `order.created` | Fired when a new Reports B2C report order is created via storefront checkout or reseller API. | [order.created](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-created.md) |
| `order.paid` | Fired when payment (or prepaid pack credit redemption) succeeds for a Reports B2C order. | [order.paid](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-paid.md) |
| `order.running` | Fired when Verifik begins querying official sources for the modules included in a paid Reports B2C order. | [order.running](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-running.md) |
| `order.completed` | Terminal success event emitted when all report modules in a Reports B2C order finish cleanly. | [order.completed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-completed.md) |
| `order.partial` | Fired when a report finishes with most modules succeeded but one or more secondary official sources were temporarily unavailable. | [order.partial](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-partial.md) |
| `order.updated` | Fired when an existing Reports B2C order's metadata, refreshed module data, or delivery state is updated. | [order.updated](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-updated.md) |
| `order.failed` | Terminal failure event emitted when report generation fails across required official sources. | [order.failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-failed.md) |
| `order.refunded` | Terminal event emitted when a Reports B2C order payment is refunded or its redeemed pack credit is reversed. | [order.refunded](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-refunded.md) |
| `order.expired` | Terminal event emitted when an unpaid or abandoned Reports B2C order expires before completion. | [order.expired](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-expired.md) |
| `order.pdf_exported` | Fired when the downloadable PDF file for a completed Reports B2C order finishes generating. | [order.pdf_exported](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-pdf-exported.md) |
| `order.share_link_created` | Fired when a tokenized public/shareable link is created for a Reports B2C order. | [order.share_link_created](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-share-link-created.md) |
| `order.share_link_revoked` | Fired when a previously issued tokenized share link for a Reports B2C order is revoked. | [order.share_link_revoked](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-share-link-revoked.md) |
| `pack_order.paid` | Fired when a prepaid report pack purchase succeeds and report credits are granted to the customer. | [pack_order.paid](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-pack-order-paid.md) |
| `pack_order.expired` | Fired when an unpaid prepaid report pack checkout expires before payment settlement. | [pack_order.expired](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-pack-order-expired.md) |
| `webhook.test` | Synthetic signed test delivery emitted by `POST /v3/reports-b2c/webhooks/:id/test` to verify connectivity and canonical JSON HMAC-SHA256 verification. | [webhook.test](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-webhook-test.md) |

---

## 서명 검증 (정규 JSON HMAC-SHA256)

모든 Reports B2C 웹훅 요청에는 다음 헤더가 포함됩니다:

| 헤더 | 설명 |
| --- | --- |
| `User-Agent` | `Verifik-Reports-Webhooks/3.0` |
| `X-Timestamp` | Unix 타임스탬프(초) — **300초** 리플레이 허용 창을 적용하세요 |
| `X-Signature-V2` | **권장:** `HMAC-SHA256(secret, canonicalJson(payload))` — 재귀적으로 키를 정렬한 압축 UTF-8 JSON |
| `X-Signature-V2-Previous` | 24시간 시크릿 순환 기간 중 포함; `HMAC-SHA256(previousSecret, canonicalJson(payload))` |
| `X-Signature-Simple` | `HMAC-SHA256(secret, "${timestamp}:${entityId}:${status}:${webhookType}")` |
| `X-Signature` | `HMAC-SHA256(secret, rawBodyUtf8)` |

### 전달 및 재시도 정책
- **타임아웃**: 시도당 `5000` ms.
- **시도 횟수**: 총 최대 **3회** (최초 전송 + `15s`, `60s` 후 재시도).
- **보안**: 프로덕션 엔드포인트는 HTTPS를 사용하고 SSRF 검증을 통과해야 합니다.

#### Node.js (Canonical JSON)

```javascript
const crypto = require('crypto');

function canonicalJson(value) {
  if (Array.isArray(value)) {
    return `[${value.map((v) => (v === undefined ? 'null' : canonicalJson(v))).join(',')}]`;
  }
  if (value && typeof value === 'object') {
    const keys = Object.keys(value)
      .filter((k) => value[k] !== undefined)
      .sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`).join(',')}}`;
  }
  return JSON.stringify(value ?? null);
}

function verifyReportsB2cWebhook(payload, headers, secret) {
  const ts = Number(headers['x-timestamp']);
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) {
    return false;
  }
  const expected = crypto
    .createHmac('sha256', secret)
    .update(canonicalJson(payload), 'utf8')
    .digest('hex');

  const candidates = [headers['x-signature-v2'], headers['x-signature-v2-previous']].filter(Boolean);
  return candidates.some((sig) => {
    const a = Buffer.from(expected, 'utf8');
    const b = Buffer.from(String(sig).trim().toLowerCase(), 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
}
```

#### Python (Canonical JSON)

```python
import hashlib
import hmac
import json
import time

def verify_reports_b2c_webhook(payload: dict, headers: dict, secret: str) -> bool:
    ts = int(headers.get("x-timestamp", "0"))
    if abs(int(time.time()) - ts) > 300:
        return False

    canonical = json.dumps(payload, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
    expected = hmac.new(secret.encode("utf-8"), canonical.encode("utf-8"), hashlib.sha256).hexdigest()

    for header_name in ("x-signature-v2", "x-signature-v2-previous"):
        candidate = headers.get(header_name)
        if candidate and hmac.compare_digest(expected, candidate.strip().lower()):
            return True
    return False
```

---

## 관련 리소스

- [웹훅 개요](/verifik-ko/resources/webhooks) — 3개 파이프라인 전체 비교
- [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks) — 코어 `/v2/webhooks` SmartBatch & SmartReports 콜백
- [SmartAccess 인증 웹훅](/verifik-ko/access/users-sessions-webhooks) — `/v3/auth/webhooks`
