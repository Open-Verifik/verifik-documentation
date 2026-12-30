# サポートチケットオブジェクト

> サポートチケットオブジェクトは、サポートチケットとそのスレッドを表します

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/the-support-ticket-object/
### 概要

サポートチケットオブジェクトは、カスタマーサポートと問題追跡のためのチケットとスレッドを表します。サポート依頼の管理と追跡に必要なすべての情報が含まれます。

### 属性

#### `title`

**型:** String
**必須:** はい

サポートチケットのタイトルまたは件名。

#### `description`

**型:** String
**必須:** はい

問題または依頼の詳しい説明。

#### `status`

**型:** String
**必須:** はい

サポートチケットの現在のステータス。指定可能な値:

* `open` - 受付済みで応答待ち
* `pending` - 対応待ち
* `in_progress` - 対応中
* `resolved` - チケットは解決済み
* `closed` - クローズ済み

#### `priority`

**型:** String
**必須:** はい

チケットの優先度。指定可能な値:

* `low` - 優先度: 低
* `medium` - 優先度: 中
* `high` - 優先度: 高
* `urgent` - 優先度: 緊急

#### `category`

**型:** String
**必須:** はい

サポートチケットのカテゴリ。指定可能な値:

* `technical` - 技術的な問題
* `billing` - 請求と支払いの問題
* `account` - アカウント関連の問題
* `feature_request` - 機能リクエスト
* `general` - 一般的なお問い合わせ

#### `client`

**型:** string（参照 ID）
**必須:** はい

チケットを作成したクライアントへの参照。

#### `assignedTo`

**型:** string（参照 ID）
**必須:** いいえ

チケットを担当するサポート担当者への参照。

#### `threads`

**型:** Array
**必須:** いいえ

チケット内のメッセージスレッドの配列:

* `author` - メッセージの作成者
* `message` - メッセージの内容
* `timestamp` - メッセージの送信日時
* `type` - メッセージの種類（user、agent、system）

#### `attachments`

**型:** Array
**必須:** いいえ

添付ファイルの配列:

* `filename` - ファイル名
* `url` - ファイルにアクセスする URL
* `size` - ファイルサイズ（バイト）
* `type` - ファイル形式 / MIME タイプ

#### `tags`

**型:** Array
**必須:** いいえ

チケットの分類と絞り込みに使うタグの配列。

#### `resolution`

**型:** String
**必須:** いいえ

チケット解決時の詳細。

#### `createdAt`

**型:** Date
**必須:** はい

サポートチケットの作成日時。

#### `updatedAt`

**型:** Date
**必須:** はい

サポートチケットの最終更新日時。

#### `resolvedAt`

**型:** Date
**必須:** いいえ

チケットの解決日時。

#### `slaAnchorAt`

**型:** Date
**必須:** いいえ

サービスレベル契約（ANS / SLA）の計測が始まる日時。お客様が起票したチケットではデフォルトで `createdAt` です。スタッフが起票したチケット（Verifik または Pam AI からの連絡）では、お客様が最初に返信するまで `null` のままです。

#### `firstResponseDueAt`

**型:** Date
**必須:** いいえ

スタッフの初回応答の目標期限。チケットの優先度と営業時間（重大なチケットは連続計測）に基づいて計算されます。

#### `resolutionDueAt`

**型:** Date
**必須:** いいえ

チケット解決の目標期限。

#### `firstRespondedAt`

**型:** Date
**必須:** いいえ

対象となるスタッフの最初の応答がお客様に送信された日時。

#### `slaBreached`

**型:** Boolean
**必須:** いいえ
**既定値:** `false`

初回応答または解決の期限を過ぎたかどうかを示します。

#### `slaContinuous`

**型:** Boolean
**必須:** いいえ
**既定値:** `false`

SLA が営業時間外に停止せず、24 時間 365 日連続で計測されるかどうかを示します（重大な優先度や Enterprise Premium Support 契約など）。

### オブジェクトの例

```json
{
  "_id": "671e549f2b84260012e84c91",
  "number": 1678,
  "title": "API Integration Issue",
  "subject": "401 Unauthorized on Biometrics",
  "status": "pending",
  "priority": "high",
  "category": "technical",
  "client": "62e92c64b1f63b9e8fc92c64",
  "assignee": "6abf38677f9941c247005c81",
  "source": "client",
  "threads": [
    {
      "client": "62e92c64b1f63b9e8fc92c64",
      "message": "We are getting 401 errors when calling the biometric validation endpoint.",
      "createdAt": "2026-10-27T14:30:00.000Z",
      "updatedAt": "2026-10-27T14:30:00.000Z"
    }
  ],
  "slaAnchorAt": "2026-10-27T14:30:00.000Z",
  "firstResponseDueAt": "2026-10-27T18:30:00.000Z",
  "resolutionDueAt": "2026-10-29T17:00:00.000Z",
  "firstRespondedAt": null,
  "slaBreached": false,
  "slaContinuous": false,
  "createdAt": "2026-10-27T14:30:00.000Z",
  "updatedAt": "2026-10-27T14:30:00.000Z",
  "resolvedAt": null
}
```
