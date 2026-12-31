# 書類ファイルを削除する

> 検証結果を残したまま、DigitalOcean Spaces に保存されている書類画像を消去します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/data-retention/delete-document-validation-files/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-validations/{id}/files`

1 件の検証レコードについて、書類の表面と裏面の画像ファイルをストレージから完全に削除します。検証のメタデータ、ステータス、スコアは、請求とレポートのために保持されます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 書類検証レコードの一意の識別子 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "6add0c680b29eb28766c82ce",
    "status": "ACTIVE_BUT_UNVERIFIED",
    "documentType": "CC",
    "files": [],
    "url": null,
    "backUrl": null,
    "hasFrontImage": false,
    "hasBackImage": false,
    "retention": {
      "purgedAt": "2026-10-26T22:30:00.000Z",
      "purgeReason": "manual_delete"
    }
  }
}
```

#### 403

```json
{
  "message": "Manual erase is disabled by policy",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "Document validation not found",
  "code": "NotFound"
}
```

プレーンテキスト Markdown リファレンス

### エンドポイント

```
DELETE https://api.verifik.co/v2/document-validations/{id}/files
```

- パスパラメータ: `id`
