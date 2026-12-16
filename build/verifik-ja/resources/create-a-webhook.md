# Webhook 作成

> Verifik の署名付き通知を受信する新しい Webhook を作成します。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/create-a-webhook/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks`

アカウント内に新しい Webhook を作成します。このステップまたは後の更新で ProjectFlow に紐づけることができます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `string` | Yes | — | Verifik が POST でイベントを送信する HTTPS URL。 Example: `https://your-app.example.com/webhooks/verifik`. |
| `name` | `string` | Yes | — | Webhook を識別しやすい名前。 Example: `KYC Onboarding Events`. |
| `isActive` | `boolean` | Yes | — | 必要に応じて Webhook を有効/無効化する真偽値。 Example: `true`. |
| `description` | `string` | No | — | 送信されるイベント内容を把握するための任意の説明。 Example: `Receives signed KYC verification completion events`. |
| `link` | `array` | No | — | 即座に紐づける ProjectFlow ID の配列（integrations.webhook とレガシー webhook の両方を同期）。 Example: `["66df24f4c80823e06a348019"]`. |
| `events` | `array` | No | — | 任意のイベント購読フィルター。空配列 [] ですべてのイベントを購読します。完全一致名または前方一致ワイルドカード（例: onboarding_*、document_liveness_*）に対応。 Example: `["onboarding_*", "document_liveness_*"]`. |
| `notification` | `object` | No | — | メールアラート設定（{ email, success, fail }）。デフォルトは { success: false, fail: true }。 Example: `{"email":"alerts@example.com","success":false,"fail":true}`. |
| `timeoutMs` | `number` | No | — | 配信タイムアウト（ミリ秒。2000〜15000 に制限、デフォルト 10000）。 |

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "name": "KYC Onboarding Events",
  "isActive": true,
  "description": "Receives signed KYC verification completion events",
  "link": [
    "66df24f4c80823e06a348019"
  ],
  "events": [
    "onboarding_*",
    "document_liveness_*"
  ],
  "notification": {
    "email": "alerts@example.com",
    "success": false,
    "fail": true
  },
  "timeoutMs": 10000
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [
      "66df24f4c80823e06a348019"
    ],
    "events": [
      "onboarding_*",
      "document_liveness_*"
    ],
    "isActive": true,
    "name": "KYC Onboarding Events",
    "url": "https://your-app.example.com/webhooks/verifik",
    "timeoutMs": 10000,
    "signingSecret": "whsec_4f8e2a1b9c3d7e6f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d",
    "signingSecretPreview": "whsec_••••4c5d",
    "notification": {
      "email": "alerts@example.com",
      "success": false,
      "fail": true,
      "_id": "66df272bf82f3bfab17dea9a"
    },
    "_id": "66df272bf82f3bfab17dea9b",
    "updatedAt": "2026-10-30T16:49:47.373Z",
    "createdAt": "2026-10-30T16:49:47.373Z",
    "__v": 0
  }
}
```

#### 400 Bad Request

```json
{
  "code": "MissingParameter",
  "message": "missing url\n"
}
```

:::important 一度だけ表示される `signingSecret` を保存してください
平文の `signingSecret`（`whsec_...`）は `POST /v2/webhooks` レスポンスで**一度だけ**返却されます。直ちにシークレットマネージャーまたは環境変数に保存してください。以降の `GET` リクエストでは `signingSecretPreview` のみ返されます。紛失した場合は [Webhook シークレットローテーション](/verifik-ja/resources/rotate-webhook-secret) を実行してください。

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/webhooks
```

- ボディパラメータ: `url`, `name`, `isActive`, `description`, `link`, `events`, `notification`, `timeoutMs`
