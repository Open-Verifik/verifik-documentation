# 書類検証を更新する

> PUT /v2/document-validations/{id} で既存の書類検証レコードを更新します。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/update-a-document-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/document-validations/{id}`

_id を指定して既存の書類検証レコードを更新します。注: 現在、汎用的な更新は method_not_set を返します。対応している状態遷移には、PUT /v2/document-validations/{id}/validate（氏名検証）などの専用アクションエンドポイントを使用してください。

- 氏名検証は PUT .../validate を参照
- テナント単位

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 書類検証の一意の ObjectId。 Example: `document_validation_123456789`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `status` | `string` | No | — | 変更後の検証ステータス。 |
| `documentData` | `object` | No | — | 書類データのペイロード。 |
| `riskScore` | `number` | No | — | リスク評価スコア。 |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Example Request Body

```json
{
  "status": "ACTIVE"
}
```

### Sample Responses

#### 405 Not Implemented

書類検証の汎用的な更新は method_not_set を返します。

```json
{
  "error": "Method not allowed",
  "message": "method_not_set"
}
```

> **WARNING: 現在の更新動作**
`PUT /v2/document-validations/{id}` での汎用的な更新は、現在 `method_not_set` を返します。代わりに専用のアクションエンドポイントを使用してください。
- [氏名検証を作成する](/verifik-ja/resources/create-a-name-validation)（`PUT /v2/document-validations/{id}/validate`）
- [書類検証を作成する](/verifik-ja/resources/create-a-document-validation)（`POST /v2/document-validations`）

プレーンテキスト Markdown リファレンス

### エンドポイント

```
PUT https://api.verifik.co/v2/document-validations/{id}
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- パスパラメータ: `id`（必須）。注: `method_not_set` を返します。氏名検証には `PUT /v2/document-validations/{id}/validate` を使用してください。
