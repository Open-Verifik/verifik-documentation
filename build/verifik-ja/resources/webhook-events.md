# Webhook イベントと再送

> /v2/webhook-events 経由でコアプラットフォーム Webhook の配信ログ一覧取得、リトライ履歴の確認、同期、手動再送を行います。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/webhook-events/

コアプラットフォームの Webhook 配信ごとに、配信ステータス、HTTP ステータスコード、レイテンシ（`latencyMs`）、試行回数、エラー診断、送信ペイロードを記録する永続的な `WebhookEvent` レコードが作成されます。`/v2/webhook-events` で配信監査、リトライ履歴確認、手動再送を行えます。

---

## エンドポイント一覧

| メソッド | エンドポイント | 用途 |
| --- | --- | --- |
| `GET` | `/v2/webhook-events` | アカウントの Webhook 配信ログを一覧・絞り込み取得 |
| `GET` | `/v2/webhook-events/:id` | 単一の配信ログを取得（`?allSameEvents=true` で全リトライ試行を含む） |
| `PUT` | `/v2/webhook-events/:id/resend` | 過去の Webhook イベントを同期的に再送（ProjectFlow・製品イベント両対応） |
| `POST` | `/v2/webhook-events/sync` | 保留中の Webhook イベント配信状態を同期・更新 |

---

## 1. Webhook イベント一覧取得 (`GET /v2/webhook-events`)

Webhook、ProjectFlow、AppRegistration、イベント種別、または配信結果で配信ログを絞り込み検索します。

### クエリパラメータ

| パラメータ | 型 | 説明 |
| --- | --- | --- |
| `page` | `number` | ページ番号（デフォルト `1`） |
| `perPage` | `number` | 1 ページあたりの件数（デフォルト `20`） |
| `where_webhook` | `string` | Webhook の `_id` で絞り込み |
| `where_projectFlow` | `string` | ProjectFlow の `_id` で絞り込み |
| `where_appRegistration` | `string` | AppRegistration の `_id` で絞り込み |
| `where_type` | `string` | 正確なイベント `type`（例: `onboarding_app_registration_completed`、`onboarding_document_liveness_failed`） |
| `where_status` | `string` | キュー状態（`sent`、`queue`、`processing`、`received`、`failed`） |
| `where_response.status` | `string` | 結果（`success` または `fail`） |

```bash
curl -X GET "https://api.verifik.co/v2/webhook-events?where_webhook=66df272bf82f3bfab17dea9b&page=1&perPage=20" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### 配信レコードの例

```json
{
  "_id": "674fa0129c114e0019b10021",
  "eventId": "evt_674fa0129c114e0019b10021",
  "webhook": "66df272bf82f3bfab17dea9b",
  "projectFlow": "66df24f4c80823e06a348019",
  "appRegistration": "674f9e2b1d8c3a001f4b9012",
  "type": "onboarding_document_liveness_failed",
  "status": "sent",
  "attempt": 1,
  "signed": true,
  "sentAt": "2026-10-30T22:25:01.104Z",
  "response": {
    "status": "success",
    "httpStatus": 200,
    "latencyMs": 118,
    "errorCode": null
  }
}
```

---

## 2. イベントとリトライ履歴の詳細確認 (`GET /v2/webhook-events/:id`)

特定イベントの完全なペイロード詳細を取得します。`allSameEvents=true` を指定すると、同じ初回配信（`firstEvent`）に紐づく全リトライ試行が返されます。

```bash
curl -X GET "https://api.verifik.co/v2/webhook-events/674fa0129c114e0019b10021?allSameEvents=true" \
  -H "Authorization: Bearer <your_jwt_token>"
```

---

## 3. Webhook イベントの手動再送 (`PUT /v2/webhook-events/:id/resend`)

Webhook の現在の URL と有効な署名シークレットを使用して、記録済みイベントを即座に同期再送します。ProjectFlow スコープイベント（SmartEnroll）および製品単位イベント（Document Liveness、SmartFleet、SmartBatch、SmartSign）の両方で動作します。

```bash
curl -X PUT "https://api.verifik.co/v2/webhook-events/674fa0129c114e0019b10021/resend" \
  -H "Authorization: Bearer <your_jwt_token>"
```

再送では同じ `X-Verifik-Event-Id` が維持され、`X-Verifik-Attempt` がインクリメントされ、新しい `X-Verifik-Timestamp` と `X-Verifik-Signature` が生成されます。

---

## 4. Webhook イベントの同期 (`POST /v2/webhook-events/sync`)

ワークスペース内の保留中 Webhook イベント配信状態の同期を実行します。

```bash
curl -X POST "https://api.verifik.co/v2/webhook-events/sync" \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json"
```

---

## 関連リソース

- [Webhook 概要](/verifik-ja/resources/webhooks)
- [Webhook テスト](/verifik-ja/resources/test-a-webhook)
- [Webhook シークレットローテーション](/verifik-ja/resources/rotate-webhook-secret)
- [対応イベント一覧](/verifik-ja/resources/supported-events)
