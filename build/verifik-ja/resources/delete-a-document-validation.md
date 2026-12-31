# 書類検証を削除する

> 特定の書類検証レコードを完全に削除します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/delete-a-document-validation/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-validations/{id}`

Verifik アカウントから特定の書類検証レコードを完全に削除します。監査用メタデータを残し、保存済みの書類画像だけを消去するには、DELETE /v2/document-validations/{id}/files を使用してください。

- 元に戻せない完全削除
- テナント単位

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 完全に削除する書類検証の一意の ObjectId。 Example: `document_validation_123456789`. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Sample Responses

#### 200 OK

書類検証が削除されました。

```json
{
  "success": true,
  "message": "Document validation deleted successfully",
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

#### 401 Unauthorized

```json
{
  "error": "Unauthorized",
  "message": "UNAUTHORIZED"
}
```

> **WARNING: 完全削除**
この操作は取り消せず、関連するアプリ登録やプロジェクトフローのレコードに影響する場合があります。削除する前に監査データをエクスポートすることをご検討ください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
DELETE https://api.verifik.co/v2/document-validations/{id}
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- パスパラメータ: `id`（必須）。
