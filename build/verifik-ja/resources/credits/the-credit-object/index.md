# Credit オブジェクト

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/credits/the-credit-object/
### 概要

Credit オブジェクトは、Verifik アカウント内のクレジットの取引と残高を表します。クレジットの購入、使用、管理操作を記録します。

### 属性

#### `amount`
型: Number
必須: いいえ

クレジット数（デフォルト: 0）。

#### `status`
型: String
必須: いいえ

クレジット取引のステータス。取りうる値は次のとおりです。

* `approved` - クレジット取引が承認済み
* `pending` - クレジット取引が保留中
* `failed` - クレジット取引に失敗
* `postPaid` - 後払いのクレジット取引

Default: null.

#### `category`
型: String
必須: いいえ

クレジットのカテゴリ。取りうる値は次のとおりです。

* `purchase` - クレジットの購入取引
* `usage` - クレジットの利用取引

Default: usage.

#### `client`
型: string（参照 ID）
必須: いいえ

クレジットを特定のクライアントアカウントに紐付ける Client モデルへの参照。デフォルト: null。

#### `superAdmin`
型: string（参照 ID）
必須: いいえ

管理上の監督に使用する SuperAdmin モデルへの参照。デフォルト: null。

#### `description`
型: String
必須: いいえ

クレジット取引の説明。

#### `transactionId`
型: String
必須: いいえ

クレジット取引の一意の識別子。

#### `paymentMethod`
型: String
必須: いいえ

クレジットの購入に使用した支払い方法（例: "credit_card"、"bank_transfer"）。

#### `currency`
型: String
必須: いいえ

取引の通貨コード（例: "USD"、"EUR"）。

#### `exchangeRate`
型: Number
必須: いいえ

取引に適用された為替レート。

#### `createdAt`
型: Date
必須: はい

クレジットレコードの作成日時。

#### `updatedAt`
型: Date
必須: はい

クレジットレコードの最終更新日時。

### オブジェクトの例
```json
{
  "_id": "credit_123456789",
  "amount": 1000,
  "status": "approved",
  "category": "purchase",
  "client": "client_123456789",
  "superAdmin": "admin_123456789",
  "description": "Credit purchase for API usage",
  "transactionId": "txn_123456789",
  "paymentMethod": "credit_card",
  "currency": "USD",
  "exchangeRate": 1.0,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```
