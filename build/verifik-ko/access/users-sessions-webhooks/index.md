# 인증 사용자, 세션 및 서명된 웹훅

> 통합 SmartAccess 최종 사용자 신원, 서버 측 및 셀프 서비스 AuthSession, 최종 사용자 토큰 경계 범위 지정, GDPR 삭제 및 HMAC-SHA256 서명된 auth.* 웹훅을 관리하세요
> Canonical docs: https://docs.verifik.co/verifik-ko/access/users-sessions-webhooks/

SmartAccess는 프로젝트별 통합 **`AuthUser`** 디렉터리, 서버 측 **`AuthSession`** 수명 주기 추적(운영자 관리 및 최종 사용자 셀프 서비스 모두 지원), 엄격한 **최종 사용자 토큰 경계 격리**, 실시간 백엔드 동기화를 위한 **HMAC-SHA256 서명된 `auth.*` 웹훅**을 제공합니다.

---

## 1. 통합 인증 사용자 디렉터리 (`/v3/auth/users`)

성공적인 모든 SmartAccess 인증(이메일 OTP, 전화번호 OTP, 매직 링크, 패스키, 얼굴 라이브니스 또는 HumanID)은 해당 프로젝트에 연결된 `AuthUser` 레코드를 자동으로 생성하거나 업데이트하고 검증된 `identities`를 연결합니다.

아래의 모든 엔드포인트에는 `smartAccess` 권한을 가진 운영자 JWT(`Authorization: Bearer `)가 필요합니다.

| 엔드포인트 | 메서드 | 설명 |
| --- | --- | --- |
| `/v3/auth/users` | `GET` | 페이지네이션된 디렉터리 (`project`, `search`, `status=active\|blocked\|all`, `page`, `perPage`, `sort`) |
| `/v3/auth/users/:id` | `GET` | `identities`, `mfaEnabled`, `activeSessionCount`, `recentSessions`를 포함한 상세 사용자 프로필 |
| `/v3/auth/users/:id/block` | `POST` | 사용자 차단 (`{ "reason": "fraud_check" }`) — 모든 활성 `AuthSession`과 대기 중인 매직 링크를 즉시 취소합니다 |
| `/v3/auth/users/:id/unblock` | `POST` | 차단된 사용자를 `active` 상태로 복구합니다 |
| `/v3/auth/users/:id` | `DELETE` | **GDPR 삭제** — `AuthUser`, 모든 `AuthSession`, `PasskeyCredential`, `MfaFactor` 및 대기 중인 `MagicLinkToken`을 영구 삭제합니다 |

---

## 2. 서버 측 세션 엔진 (`/v3/auth/sessions`)

`ProjectFlow.sessionSettings`에서 프로젝트별 세션 정책을 구성하세요.

| 설정 | 기본값 | 범위 | 설명 |
| --- | --- | --- | --- |
| `accessTokenTtlSeconds` | `900` (15분) | `60`–`86400` | 발급된 액세스 JWT의 수명 |
| `sessionTtlSeconds` | `86400` (24시간) | `300`–`2592000` | 서버 측 세션의 절대 수명 |
| `idleTimeoutSeconds` | `0` (비활성화) | `0`–`86400` | 슬라이딩 비활성 타임아웃 |
| `maxActiveSessions` | `10` | `1`–`100` | 사용자당 최대 동시 활성 세션 수(가장 오래된 세션부터 자동 제거) |
| `singleSessionOnly` | `false` | boolean | 새 기기에서 로그인할 때마다 기존 세션을 모두 취소합니다 |

### 세션 관리 엔드포인트 (운영자 및 최종 사용자 셀프 서비스)

| 엔드포인트 | 메서드 | 인증 | 설명 |
| --- | --- | --- | --- |
| `/v3/auth/sessions` | `GET` | 운영자 JWT 또는 최종 사용자 JWT | 세션 목록 조회(`status=active\|revoked\|expired\|all`, `page`, `perPage`). 운영자 토큰은 `project` / `authUser`로 필터링할 수 있으며, 최종 사용자 토큰은 본인의 `{ authUser, project }`에 엄격히 고정되고 활성 세션에 `isCurrent: true`를 반환합니다 |
| `/v3/auth/sessions/:id/revoke` | `POST` | 운영자 JWT 또는 최종 사용자 JWT | 단일 세션 즉시 취소(`{ "reason": "user_revoked" }`). 다른 사용자나 프로젝트의 세션에 대한 최종 사용자 호출은 fail-closed(`404:not_found`) 처리됩니다 |
| `/v3/auth/sessions/revoke-all` | `POST` | 운영자 JWT 또는 최종 사용자 JWT | 활성 세션 일괄 취소. 운영자는 `{ "authUser": "..." }` 또는 `{ "project": "..." }`를 전달하며, 최종 사용자는 본인의 활성 세션만 취소하고 `{ "excludeCurrent": true }` (기본값 `true`, 선택적 `excludeSessionId`)로 현재 호출자 세션을 유지할 수 있습니다. 셀프 서비스 호출에는 `stepUpProof` / `x-step-up-proof`가 필요할 수 있습니다(`action_type: "account.sessions.revoke_all"`의 `403:step_up_required`, `409:step_up_proof_replayed`, `401:session_invalid`) |

### 최종 사용자 셀프 서비스 포털 및 토큰 경계

최종 사용자는 호스팅 `/account/security` 포털이나 셀프 서비스 `/v3/auth/sessions*` 및 `/v3/auth/passkeys*` API(명시적 기본 거부 허용 목록으로 격리됨)를 통해 활성 세션을 확인하고 패스키를 관리하며 TOTP MFA를 설정할 수 있습니다. 변경 작업이 `403:step_up_required`(`action_type`: `account.sessions.revoke_all`, `account.passkey.register`, `account.passkey.delete`)를 반환하면 클라이언트는 `POST /v3/auth/step-up/self`로 검증을 시작한 뒤 `x-step-up-proof` 또는 `stepUpProof`로 재시도합니다(`register/options` + `register/verify` 단일 증명 바인딩 및 `409:last_factor_cannot_be_removed` 보호 포함). 셀프 서비스 엔드포인트, 테넌트/주체 고정, 전체 최종 사용자 토큰 경계 허용 목록은 **[호스팅 보안 포털 및 셀프 서비스 API](/verifik-ko/access/security-portal)**를 참고하세요.

---

## 3. HMAC-SHA256 서명된 `auth.*` 웹훅

SmartAccess `ProjectFlow`에 웹훅이 연결되어 있고 서명 시크릿이 구성되어 있으면, Verifik은 모든 인증 수명 주기 이벤트가 발생할 때마다 HTTPS를 통해(SSRF 방어 적용) 표준화된 서명 JSON 이벤트를 전송합니다.

### 웹훅 서명 엔드포인트 (운영자)

| 엔드포인트 | 메서드 | 설명 |
| --- | --- | --- |
| `/v3/auth/webhooks/:projectFlowId/signing` | `GET` | 웹훅 URL, 서명 시크릿 미리보기(`whsec_••••xxxx`) 및 사용 가능한 `auth.*` 이벤트 유형 조회 |
| `/v3/auth/webhooks/:projectFlowId/signing/rotate` | `POST` | `whsec_...` 서명 시크릿 생성 또는 순환(평문은 한 번만 표시되며 저장 시 AES-256-GCM 암호화됨) |
| `/v3/auth/webhooks/:projectFlowId/test` | `POST` | 연결된 웹훅 URL로 서명된 `auth.webhook.test` 요청을 전송하고 전송 상태 반환 |

### 이벤트 카탈로그

아래의 `auth.*` 이벤트를 클릭하여 서명된 JSON 엔벨로프, HTTP 헤더, 필드 레퍼런스 및 수신 핸들러 스니펫을 확인하세요:

| 이벤트 유형 | 발생 시점 | 레퍼런스 (.md) |
| --- | --- | --- |
| `auth.login.succeeded` | Fired whenever an end user completes SmartAccess authentication and a server-side `AuthSession` + access JWT are issued. | [auth.login.succeeded](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-login-succeeded.md) |
| `auth.session.revoked` | Fired when a single `AuthSession` or all active sessions for a user are revoked by the user or an operator. | [auth.session.revoked](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-session-revoked.md) |
| `auth.user.blocked` | Fired when an operator blocks an `AuthUser`, immediately revoking all active sessions and pending magic links. | [auth.user.blocked](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-user-blocked.md) |
| `auth.user.unblocked` | Fired when an operator restores a previously blocked `AuthUser` back to `active` status. | [auth.user.unblocked](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-user-unblocked.md) |
| `auth.user.erased` | Terminal compliance event fired when an operator permanently erases an `AuthUser` along with all sessions, passkeys, MFA factors, and tokens. | [auth.user.erased](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-user-erased.md) |
| `auth.passkey.registered` | Fired when an end user registers a new FIDO2 / WebAuthn passkey credential on their SmartAccess account. | [auth.passkey.registered](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-passkey-registered.md) |
| `auth.passkey.revoked` | Fired when a FIDO2 passkey credential is deleted or revoked by the user or an operator. | [auth.passkey.revoked](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-passkey-revoked.md) |
| `auth.mfa.enrolled` | Fired when an end user confirms enrollment of a TOTP authenticator app for multi-factor authentication. | [auth.mfa.enrolled](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-mfa-enrolled.md) |
| `auth.mfa.reset` | Fired when an operator resets a user's enrolled MFA factors (for example during verified account recovery). | [auth.mfa.reset](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-mfa-reset.md) |
| `auth.account_locked` | Fired when SmartAccess Risk Shield or repeated failed OTP attempts temporarily lock an account. | [auth.account_locked](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-account-locked.md) |
| `auth.new_device` | Fired when a successful login is detected from a previously unseen device fingerprint or user agent. | [auth.new_device](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-new-device.md) |
| `auth.step_up_completed` | Fired when an end user completes an action-bound AAL2 Step-Up authentication challenge (includes `sandbox: true \| false`). | [auth.step_up_completed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-step-up-completed.md) |
| `auth.webhook.test` | Synthetic signed event dispatched by `POST /v3/auth/webhooks/:projectFlowId/test` to verify HMAC-SHA256 verification and connectivity. | [auth.webhook.test](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-webhook-test.md) |

### 요청 헤더 및 페이로드 엔벨로프

모든 웹훅 전송에는 다음 헤더가 포함됩니다.

```http
POST https://your-backend.example.com/webhooks/verifik
Content-Type: application/json
X-Verifik-Event: auth.login.succeeded
X-Verifik-Delivery: evt_4f9b0c2e8a1d7c6b5e4a3f21
X-Verifik-Timestamp: 1796070000
X-Verifik-Signature: t=1796070000,v1=9e8f...64_hex_chars...
```

```json
{
  "id": "evt_4f9b0c2e8a1d7c6b5e4a3f21",
  "type": "auth.login.succeeded",
  "created": 1796070000,
  "projectId": "YOUR_PROJECT_ID",
  "projectFlowId": "YOUR_PROJECT_FLOW_ID",
  "data": {
    "authUserId": "USER_ID",
    "sessionId": "SESSION_ID",
    "email": "alex@example.com",
    "method": "magicLink",
    "amr": ["ema", "mlk"],
    "acr": "aal1",
    "mfaPending": false
  }
}
```

### 서명 검증 (Node.js)

항상 JSON 파싱 이전의 **정확한 원시 요청 본문 바이트**를 기준으로 `X-Verifik-Signature`를 검증하고, 재전송(replay) 공격을 방지하기 위해 5분(`300`초) 이상 지난 타임스탬프는 거부하세요.

```js
import crypto from "crypto";

export function verifyVerifikWebhook(rawBody, signatureHeader, signingSecret, toleranceSeconds = 300) {
  if (!signatureHeader || !signingSecret) return false;

  const parts = Object.fromEntries(
    signatureHeader.split(",").map((segment) => {
      const idx = segment.indexOf("=");
      return [segment.slice(0, idx).trim(), segment.slice(idx + 1).trim()];
    })
  );

  const timestamp = Number(parts.t);
  if (!Number.isFinite(timestamp) || Math.abs(Math.floor(Date.now() / 1000) - timestamp) > toleranceSeconds) {
    return false;
  }

  const expected = crypto
    .createHmac("sha256", signingSecret)
    .update(`${timestamp}.${rawBody}`, "utf8")
    .digest("hex");

  const actualBuf = Buffer.from(parts.v1 || "", "hex");
  const expectedBuf = Buffer.from(expected, "hex");
  return actualBuf.length === expectedBuf.length && crypto.timingSafeEqual(actualBuf, expectedBuf);
}
```

### 서명 검증 (Python)

```python
import hashlib
import hmac
import time

def verify_verifik_webhook(
    raw_body: bytes,
    signature_header: str,
    signing_secret: str,
    tolerance_seconds: int = 300,
) -> bool:
    if not signature_header or not signing_secret:
        return False

    parts = {}
    for segment in signature_header.split(","):
        if "=" in segment:
            k, v = segment.split("=", 1)
            parts[k.strip()] = v.strip()

    try:
        timestamp = int(parts.get("t", "0"))
    except ValueError:
        return False

    if abs(int(time.time()) - timestamp) > tolerance_seconds:
        return False

    signed_payload = f"{timestamp}.".encode("utf-8") + raw_body
    expected = hmac.new(
        signing_secret.encode("utf-8"),
        signed_payload,
        hashlib.sha256,
    ).hexdigest()

    return hmac.compare_digest(parts.get("v1", ""), expected)
```
