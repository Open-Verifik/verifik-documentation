# 氏名検証を作成する

> 書類から抽出した氏名を政府の公式記録と照合して検証します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/create-a-name-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/document-validations/{id}/validate`

書類検証で抽出した氏名を政府の公式登録記録（コロンビア CC/DRCC、パナマ CCPA、チリ CL）と照合し、フィールドごとの一致信頼度スコアを返します。

- 政府の公式記録との照合
- signUpForm と document の完了が必要

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 照合する書類検証レコードの一意の ObjectId。 Example: `document_validation_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `force` | `boolean` | No | `false` | すでに検証済みでも再検証を強制します。 Example: `false`. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Example Query

```json
{
  "force": "false"
}
```

### Sample Responses

#### 200 OK

公式記録との氏名照合の結果と信頼度スコア。

```json
{
  "success": true,
  "data": {
    "_id": "document_validation_123456789",
    "status": "ACTIVE",
    "nameValidation": {
      "firstName": {
        "provided": "John",
        "official": "John",
        "match": true,
        "confidence": 0.95
      },
      "lastName": {
        "provided": "Doe",
        "official": "Doe",
        "match": true,
        "confidence": 0.95
      },
      "overallMatch": true,
      "validationDate": "2024-01-15T10:32:00Z"
    },
    "updatedAt": "2024-01-15T10:32:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 Unsupported Type

```json
{
  "error": "Name validation not supported for this document type",
  "message": "UNSUPPORTED_DOCUMENT_TYPE"
}
```

#### 409 Prerequisites

```json
{
  "error": "Prerequisites not met",
  "message": "MISSING_PREREQUISITES"
}
```

## 対応地域と書類の種類

| 地域       | 書類の種類 | 説明                  |
| ------------ | ------------- | ---------------------------- |
| **パナマ**   | `CCPA`        | パナマの国民身分証      |
| **コロンビア** | `CC`          | コロンビアの国民身分証   |
| **コロンビア** | `DRCC`        | コロンビアの運転免許証   |
| **チリ**    | `CL`          | チリの国民身分証     |

> **WARNING: 前提条件と課金**
氏名検証を実行するには、ユーザーが `signUpForm` ステップと `document` ステップの両方を完了している必要があります。氏名検証には、SmartEnroll プランに応じて 1 件ごとの料金がかかります。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
PUT https://api.verifik.co/v2/document-validations/{id}/validate
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- パスパラメータ: `id`（必須）。任意のクエリ: `force`（ブール値）。
