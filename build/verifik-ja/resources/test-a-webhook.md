# Webhook テスト

> Webhook URL へライブテストペイロードを送信し（既存 Webhook の whsec_ シークレットによる署名対応）、レイテンシ・ステータスコード・ヘッダーを検証します。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/test-a-webhook/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks/test`

Webhook URL へ同期テストイベントを配信し、HTTP ステータスコード、レイテンシ、配信診断を返します。webhookId を指定すると実際の whsec_ シークレットで署名されるため、HMAC 署名検証ハンドラーをエンドツーエンドでテストできます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `string` | Yes | — | テスト POST リクエストを受信する公開 HTTPS エンドポイント URL。 Example: `https://your-app.example.com/webhooks/verifik`. |
| `webhookId` | `string` | No | — | アカウントが所有する既存 Webhook の ID（任意）。指定すると、その Webhook の有効な whsec_ シークレットで署名し、全 X-Verifik-* ヘッダーを付与します。 Example: `66df272bf82f3bfab17dea9b`. |
| `type` | `string` | No | — | 生成するサンプルイベント種別。対応値: health_check（デフォルト）、onboarding_app_registration_completed、onboarding_document_liveness_failed、document_liveness_completed、smart_batch_batch_completed、fleet_alert。 |

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "webhookId": "66df272bf82f3bfab17dea9b",
  "type": "onboarding_document_liveness_failed"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "success": true,
    "statusCode": 200,
    "latencyMs": 142,
    "signed": true,
    "type": "onboarding_document_liveness_failed",
    "headersSent": [
      "Content-Type",
      "User-Agent",
      "X-Verifik-Event",
      "X-Verifik-Event-Id",
      "X-Verifik-Timestamp",
      "X-Verifik-Attempt",
      "X-Verifik-Signature"
    ]
  }
}
```

#### 400 Bad Request

```json
{
  "code": "InvalidParameter",
  "message": "url must be a valid public HTTPS endpoint"
}
```

## サンプルイベント種別

| `type` の値 | シミュレーション内容 |
| --- | --- |
| `health_check` *(デフォルト)* | 接続性と署名検証を確認する軽量ピングペイロード |
| `onboarding_app_registration_completed` | `zelfKey` HumanID メタデータを含む SmartEnroll 完了イベント |
| `onboarding_document_liveness_failed` | フォレンジックスコア要約付き SmartEnroll ステップ 2 書類ライブネス失敗（`isLive: false`） |
| `document_liveness_completed` | 単体 / SmartScan 書類ライブネス完了イベント |
| `smart_batch_batch_completed` | 完了した SmartBatch / SmartReports ジョブサマリー |
| `fleet_alert` | SmartFleet モニタリングアラートイベント |

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/webhooks/test
```

- ボディパラメータ: `url`（必須）、`webhookId`（任意）、`type`（任意）
