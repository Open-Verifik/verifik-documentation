# 書類検証を取得する

> 一意の識別子を使って特定の書類検証レコードを取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/retrieve-a-document-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/document-validations/{id}`

一意の ObjectId で書類検証レコードを 1 件取得します。OCR 抽出結果、署名付き画像 URL（データ保持ポリシーに従う）、検証ステータス、任意で展開した関連データが含まれます。

- 無料の読み取り呼び出し（0 クレジット）
- populates[] に対応

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 取得する書類検証の一意の ObjectId。 Example: `document_validation_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `string[]` | No | — | 展開する関連オブジェクト（任意。`appRegistration`、`projectFlow`）。 Values: `appRegistration`, `projectFlow`. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "appRegistration",
    "projectFlow"
  ]
}
```

### Sample Responses

#### 200 OK

OCR 抽出結果と展開された関連データを含む、完全な書類検証レコード。

```json
{
  "data": {
    "_id": "document_validation_123456789",
    "age": "25",
    "appRegistration": {
      "_id": "reg_123456789",
      "email": "user@example.com",
      "status": "completed"
    },
    "backUrl": "https://storage.verifik.co/back.jpg?X-Amz-Signature=...",
    "client": "client_123456789",
    "country": "US",
    "documentData": {
      "firstName": "John",
      "lastName": "Doe",
      "documentNumber": "123456789",
      "birthDate": "1999-01-15"
    },
    "documentType": "id",
    "frontUrl": "https://storage.verifik.co/front.jpg?X-Amz-Signature=...",
    "ocrResults": {
      "confidence": 0.95,
      "rawText": "US DRIVER LICENSE..."
    },
    "project": "project_123456789",
    "projectFlow": {
      "_id": "flow_123456789",
      "name": "Example Flow",
      "type": "onboarding"
    },
    "status": "ACTIVE",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:32:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 Not Found

```json
{
  "error": "Document validation not found",
  "message": "DOCUMENT_VALIDATION_NOT_FOUND"
}
```

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/document-validations/{id}
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- パスパラメータ: `id`（必須）。クエリパラメータ: `populates[]`（`appRegistration`、`projectFlow`）。
