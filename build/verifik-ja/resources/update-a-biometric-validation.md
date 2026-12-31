# 生体検証を更新

> PUT /v2/biometric-validations/{id} を使用して既存の生体検証レコードのステータス、メタデータ、コレクション、Webhook 設定を更新します。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/update-a-biometric-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/biometric-validations/{id}`

既存の生体認証検証レコードの変更可能なフィールド（status、type、redirectUrl、webhookUrl、assignedCollection、livenessScore、失敗時のメタデータなど）を更新します。JSON 本文に少なくとも 1 つのフィールドを指定する必要があります。

- テナント単位の更新
- 本文フィールドが >= 1 個必要

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 更新する生体認証検証の 24 文字の 16 進数 ObjectId。 Example: `674de8df21c72be3cc42b8a7`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `status` | `string` | No | — | 更新後の検証ライフサイクルのステータス。 Values: `failed`, `validated`, `sent`, `new`, `expired`. Example: `validated`. |
| `type` | `string` | No | — | 検証フローのカテゴリ。 Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `redirectUrl` | `string` | No | — | 更新後のリダイレクト先 URL。 Example: `https://example.com/onboarding/done`. |
| `webhookUrl` | `string` | No | — | 更新後の Webhook コールバック URL。 Example: `https://example.com/webhooks/biometric`. |
| `url` | `string` | No | — | 保存された顔画像の URL 参照。 |
| `requires2FA` | `boolean` | No | — | 二要素認証の必須設定を切り替えます。 |
| `assignedCollection` | `string` | No | — | この生体認証レコードに割り当てられたコレクションの ObjectId。 |
| `collectionCode` | `string` | No | — | コレクションコードの文字列。 |
| `livenessScore` | `number` | No | — | 数値のライブネススコア。 |
| `failedReason` | `string` | No | — | `status` が `failed` の場合の、人が読める形式の失敗理由。 |
| `location` | `string` | No | — | 地理的位置の文字列（任意）。 |
| `response` | `object` | No | — | プロバイダーの生のレスポンスペイロードオブジェクト（任意）。 |

### Example Path Parameters

```json
{
  "id": "674de8df21c72be3cc42b8a7"
}
```

### Example Request Body

```json
{
  "status": "validated",
  "redirectUrl": "https://example.com/onboarding/done",
  "webhookUrl": "https://example.com/webhooks/biometric"
}
```

### Sample Responses

#### 200 OK

更新された生体認証レコード。

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "68f18d25aafc7dbd2a0bd416",
    "project": "507f1f77bcf86cd799439011",
    "projectFlow": "507f1f77bcf86cd799439015",
    "status": "validated",
    "type": "onboarding",
    "redirectUrl": "https://example.com/onboarding/done",
    "webhookUrl": "https://example.com/webhooks/biometric",
    "updatedAt": "2026-12-09T14:20:00.000Z"
  }
}
```

#### 409 MissingParameter

本文が空であるか、列挙値が無効です。

```json
{
  "code": "MissingParameter",
  "message": "No parameters provided to update"
}
```

#### 404 Not Found

このクライアントの生体認証検証が見つかりません。

```json
{
  "code": "NotFound",
  "message": "biometric_validation_not_found"
}
```

プレーンテキストの Markdown リファレンス

### Endpoint

```
PUT https://api.verifik.co/v2/biometric-validations/{id}
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- パスパラメータ: `id`（必須）。
- 本文パラメータ（1 つ以上）: `status`（`failed` | `validated` | `sent` | `new` | `expired`）、`type`、`redirectUrl`、`webhookUrl`、`url`、`requires2FA`、`assignedCollection`、`collectionCode`、`livenessScore`、`failedReason`、`location`、`response`。
