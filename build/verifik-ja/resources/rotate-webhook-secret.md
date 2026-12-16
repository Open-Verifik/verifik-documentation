# Webhook シークレットローテーション

> 無停止キー更新のため、24 時間のデュアル署名猶予期間付きで Webhook の HMAC-SHA256 署名シークレットをローテーションします。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/rotate-webhook-secret/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks/{id}/rotate-secret`

Webhook の新しい whsec_ HMAC-SHA256 署名シークレットを生成し、旧シークレットを 24 時間の猶予期間へ移行します。猶予期間中、X-Verifik-Signature には 2 つの v1 署名が付与されるため無停止で新シークレットを展開できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ローテーション対象 Webhook の一意識別子（_id）。 Example: `66df272bf82f3bfab17dea9b`. |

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

## 無停止デュアル署名ローテーション

1. `POST /v2/webhooks/:id/rotate-secret` を呼び出し、一度だけ返される `signingSecret`（`whsec_...`）を安全に保存します。このレスポンス以降は再取得できません。
2. 以降の **24 時間**（`previousSigningSecretExpiresAt` まで）、すべての配信の `X-Verifik-Signature` に新旧両方の署名が含まれます:
   ```text
   X-Verifik-Signature: t=1761863100,v1=<new_secret_hmac>,v1=<previous_secret_hmac>
   ```
3. Webhook 受信サーバーへ新しいシークレットをデプロイします。標準検証ロジックはヘッダー内の**すべての** `v1=` を照合するため、デプロイ前後も途切れなく検証が成功します。
4. HMAC 署名導入以前に作成された未署名レガシー Webhook も、このエンドポイントを呼び出すことで即座に署名配信へ移行できます。

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/webhooks/{id}/rotate-secret
```

- パスパラメータ: `id`（必須）
