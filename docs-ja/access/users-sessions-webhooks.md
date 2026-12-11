---
id: users-sessions-webhooks
title: 認証ユーザー、セッション & 署名付き Webhook
description: 統合 SmartAccess エンドユーザー ID、サーバー側およびセルフサービス AuthSession、エンドユーザートークン境界スコープ、GDPR 消去、HMAC-SHA256 署名付き auth.* Webhook を管理します
slug: /access/users-sessions-webhooks
---

# 認証ユーザー、セッション & 署名付き Webhook

SmartAccess はプロジェクトごとに統合された **`AuthUser`** ディレクトリ、サーバー側 **`AuthSession`** ライフサイクル管理（オペレーター管理とエンドユーザーセルフサービスの両方に対応）、厳格な **エンドユーザートークン境界分離**、リアルタイムなバックエンド同期のための **HMAC-SHA256 署名付き `auth.*` Webhook** を提供します。

---

## 1. 統合認証ユーザーディレクトリ (`/v3/auth/users`)

成功した SmartAccess 認証（メール OTP、電話 OTP、マジックリンク、パスキー、顔ライブネス、または HumanID）はすべて、対象プロジェクトに紐づく `AuthUser` レコードを自動的に作成または更新し、検証済み `identities` を関連付けます。

以下のすべてのエンドポイントには `smartAccess` 権限を持つオペレーター JWT（`Authorization: Bearer <OPERATOR_JWT>`）が必要です。

| エンドポイント | メソッド | 説明 |
| --- | --- | --- |
| `/v3/auth/users` | `GET` | ページネーション対応ディレクトリ（`project`、`search`、`status=active\|blocked\|all`、`page`、`perPage`、`sort`） |
| `/v3/auth/users/:id` | `GET` | `identities`、`mfaEnabled`、`activeSessionCount`、`recentSessions` を含む詳細ユーザープロフィール |
| `/v3/auth/users/:id/block` | `POST` | ユーザーをブロック（`{ "reason": "fraud_check" }`）— すべてのアクティブな `AuthSession` と保留中マジックリンクを即座に失効させます |
| `/v3/auth/users/:id/unblock` | `POST` | ブロックされたユーザーを `active` に戻します |
| `/v3/auth/users/:id` | `DELETE` | **GDPR 消去** — `AuthUser`、すべての `AuthSession`、`PasskeyCredential`、`MfaFactor`、保留中の `MagicLinkToken` を完全に削除します |

---

## 2. サーバー側セッションエンジン (`/v3/auth/sessions`)

`ProjectFlow.sessionSettings` でプロジェクト単位のセッションポリシーを設定します。

| 設定 | デフォルト | 範囲 | 説明 |
| --- | --- | --- | --- |
| `accessTokenTtlSeconds` | `900`（15 分） | `60`–`86400` | 発行されたアクセス JWT の有効期間 |
| `sessionTtlSeconds` | `86400`（24 時間） | `300`–`2592000` | サーバー側セッションの絶対有効期限 |
| `idleTimeoutSeconds` | `0`（無効） | `0`–`86400` | スライディング非アクティブタイムアウト |
| `maxActiveSessions` | `10` | `1`–`100` | ユーザーあたりの最大同時アクティブセッション数（古いものから自動失効） |
| `singleSessionOnly` | `false` | boolean | 新しいデバイスでサインインするたびに既存セッションをすべて失効させます |

### セッション管理エンドポイント（オペレーター & エンドユーザーセルフサービス）

| エンドポイント | メソッド | 認証 | 説明 |
| --- | --- | --- | --- |
| `/v3/auth/sessions` | `GET` | オペレーター JWT またはエンドユーザー JWT | セッション一覧を取得（`status=active\|revoked\|expired\|all`、`page`、`perPage`）。オペレータートークンは `project` / `authUser` で絞り込み可能。エンドユーザートークンは自身の `{ authUser, project }` に厳密固定され、現在のセッションに `isCurrent: true` を返します |
| `/v3/auth/sessions/:id/revoke` | `POST` | オペレーター JWT またはエンドユーザー JWT | 単一セッションを即時失効（`{ "reason": "user_revoked" }`）。他ユーザーや他プロジェクトのセッションに対するエンドユーザー呼び出しはフェイルクローズ（`404:not_found`）します |
| `/v3/auth/sessions/revoke-all` | `POST` | オペレーター JWT またはエンドユーザー JWT | アクティブセッションを一括失効。オペレーターは `{ "authUser": "..." }` または `{ "project": "..." }` を指定。エンドユーザーは自身のアクティブセッションのみを失効でき、`{ "excludeCurrent": true }`（デフォルト `true`、任意で `excludeSessionId`）で現在の呼び出し元セッションを維持できます。セルフサービス呼び出しでは `stepUpProof` / `x-step-up-proof` が必要になる場合があります（`action_type: "account.sessions.revoke_all"` の `403:step_up_required`、`409:step_up_proof_replayed`、`401:session_invalid`） |

### エンドユーザーセルフサービスポータル & トークン境界

エンドユーザーはホステッド `/account/security` ポータルまたはセルフサービス `/v3/auth/sessions*`・`/v3/auth/passkeys*` API（明示的なデフォルト拒否許可リストで分離）を通じて、アクティブセッションの確認、パスキーの管理、TOTP MFA の設定を行えます。変更操作が `403:step_up_required`（`action_type`: `account.sessions.revoke_all`、`account.passkey.register`、`account.passkey.delete`）を返した場合、クライアントは `POST /v3/auth/step-up/self` で検証を開始し、`x-step-up-proof` または `stepUpProof` を付けて再試行します（`register/options` + `register/verify` 間の単一証明バインディングおよび `409:last_factor_cannot_be_removed` 保護を含む）。セルフサービスエンドポイント、テナント/主体固定、エンドユーザートークン境界許可リストの詳細は **[ホステッドセキュリティポータル & セルフサービス API](/verifik-ja/access/security-portal)** をご覧ください。

---

## 3. HMAC-SHA256 署名付き `auth.*` Webhook

SmartAccess の `ProjectFlow` に Webhook が紐づいており署名シークレットが設定されている場合、Verifik は認証ライフサイクルイベントが発生するたびに HTTPS（SSRF 保護付き）で標準化された署名付き JSON イベントを送信します。

### Webhook 署名エンドポイント（オペレーター）

| エンドポイント | メソッド | 説明 |
| --- | --- | --- |
| `/v3/auth/webhooks/:projectFlowId/signing` | `GET` | Webhook URL、署名シークレットのプレビュー（`whsec_••••xxxx`）、利用可能な `auth.*` イベント種別を取得 |
| `/v3/auth/webhooks/:projectFlowId/signing/rotate` | `POST` | `whsec_...` 署名シークレットを生成またはローテーション（平文は 1 回のみ表示され、保存時は AES-256-GCM 暗号化） |
| `/v3/auth/webhooks/:projectFlowId/test` | `POST` | 紐づけられた Webhook URL へ署名付き `auth.webhook.test` リクエストを送信し配信ステータスを返却 |

### イベントカタログ

| イベント種別 | トリガー |
| --- | --- |
| `auth.login.succeeded` | 認証後にエンドユーザーセッションおよび JWT が発行された |
| `auth.session.revoked` | 単一または複数のユーザーセッションが失効された |
| `auth.user.blocked` | オペレーターが `AuthUser` をブロックした |
| `auth.user.unblocked` | オペレーターが `AuthUser` のブロックを解除した |
| `auth.user.erased` | オペレーターが `AuthUser` の GDPR 消去を実行した |
| `auth.passkey.registered` | エンドユーザーが新しい FIDO2 パスキーを登録した |
| `auth.passkey.revoked` | ユーザーまたはオペレーターがパスキー資格情報を失効させた |
| `auth.mfa.enrolled` | エンドユーザーが TOTP 認証アプリの登録を確定した |
| `auth.mfa.reset` | オペレーターがユーザーの MFA 要素をリセットした |
| `auth.account_locked` | リスクシールドまたは OTP ロックアウトによりアカウントが一時ロックされた |
| `auth.new_device` | 未知のデバイスフィンガープリントからのログインが検知された |
| `auth.step_up_completed` | エンドユーザーがアクションバインド Step-Up チャレンジを完了した（`sandbox: true \| false` を含む） |
| `auth.webhook.test` | オペレーターがテスト Webhook 配信を実行した |

### リクエストヘッダーとペイロードエンベロープ

すべての配信には次のヘッダーが含まれます。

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

### 署名検証 (Node.js)

必ず JSON パース前の **正確な生リクエストボディバイト列** に対して `X-Verifik-Signature` を検証し、リプレイ攻撃を防ぐために 5 分（`300` 秒）より古いタイムスタンプは拒否してください。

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

### 署名検証 (Python)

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
