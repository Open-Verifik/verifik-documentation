# Webhook オブジェクト

> Webhook オブジェクトは、Verifik からイベント通知を受信するための Webhook 設定を表します。

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/the-webhook-object/
### 概要

Webhook オブジェクトは、Verifik からバックエンドへ通知を配信するための Webhook 設定を表します。

### 属性

#### `client`

**型:** string（参照 ID）
**必須:** はい

Webhook に関連付けられたクライアント参照。特定のクライアントアカウントへ紐づける必須フィールドです。

#### `projectFlow`

**型:** string 配列（参照 ID）
**必須:** いいえ

`ProjectFlow` オブジェクトへの参照配列。未指定時は空配列がデフォルトです。リンク/アンリンク時は `projectFlow.integrations.webhook` とレガシー `projectFlow.webhook` の両方が同期されます。

#### `batchConfigurations`

**型:** string 配列（参照 ID）
**必須:** いいえ

この Webhook に関連付けられた SmartBatch / SmartReports バッチ構成の参照配列です。

#### `events`

**型:** string 配列
**必須:** いいえ

購読するイベント種別の任意リスト。空配列 `[]`（または `["*"]`）は関連付けられた ProjectFlow および製品の全イベントを購読します。完全一致名（例: `onboarding_app_registration_completed`、`document_liveness_failed`）および前方一致ワイルドカード（例: `onboarding_*`、`document_liveness_*`、`fleet_*`、`smart_batch_*`）に対応します。

#### `signingSecretPreview`

**型:** String | null
**必須:** いいえ（読み取り専用）

Webhook の有効な HMAC-SHA256 署名シークレットのマスク済みプレビュー（例: `whsec_••••7e6f`）。完全な `signingSecret` は `POST /v2/webhooks` 作成時または `POST /v2/webhooks/:id/rotate-secret` ローテーション時に**一度だけ**返却され、保存時は暗号化されます。

#### `timeoutMs`

**型:** Number
**必須:** いいえ

1 リクエストあたりの HTTP 配信タイムアウト（ミリ秒）。デフォルトは `10000`（許容範囲 `2000`–`15000`）。

#### `statistics`

**型:** Object
**必須:** いいえ

Webhook に関連する統計データを保持します。デフォルトは `{}` です。

#### `isActive`

**型:** Boolean
**必須:** はい

Webhook が有効かどうか（`true` または `false`）を示します。

#### `name`

**型:** String
**必須:** はい

Webhook を識別するための名称です。

#### `url`

**型:** String
**必須:** はい

Webhook が通知を送信する HTTPS エンドポイント URL です。

#### `description`

**型:** String
**必須:** いいえ

Webhook の用途や詳細を示す任意の説明文です。

#### `notification`

**型:** Object
**必須:** いいえ

Webhook のメール通知設定を保持します。任意のサブフィールド:

* **email** - `String` - 任意 - アラート通知の送信先メールアドレス。
* **success** - `Boolean` - 任意 - 成功イベント時にメール通知を送るかどうか。デフォルトは `false`。
* **fail** - `Boolean` - 任意 - 失敗イベント時にメール通知を送るかどうか。デフォルトは `true`。

### オブジェクト例

```json
{
  "_id": "66df272bf82f3bfab17dea9b",
  "client": "613a4b978482f60fd31bd7b7",
  "projectFlow": ["613a4b978482f60fd31bd7b8", "613a4b978482f60fd31bd7b9"],
  "batchConfigurations": [],
  "events": ["onboarding_*", "document_liveness_*"],
  "signingSecretPreview": "whsec_••••7e6f",
  "timeoutMs": 10000,
  "statistics": {},
  "isActive": true,
  "name": "KYC & Document Liveness Webhook",
  "url": "https://api.example.com/webhooks/verifik",
  "description": "Receives signed SmartEnroll and Document Liveness callbacks.",
  "notification": {
    "email": "alerts@example.com",
    "success": false,
    "fail": true
  }
}
```

### 主な機能

- **クライアント紐づけ**: Webhook を特定のクライアントアカウントに関連付け
- **ProjectFlow 連携**: 複数のプロジェクトフローへ Webhook を接続
- **HMAC 署名とフィルタリング**: `whsec_` シークレット、`events` フィルター、設定可能な `timeoutMs`
- **メール通知設定**: 失敗・成功イベント時のアラート通知設定
- **統計トラッキング**: Webhook のパフォーマンスと利用状況を監視
