# 書類ライブネス検証を削除する

> 保存されている書類ライブネス検証レコードを完全に削除し、関連する書類画像をプライベートなオブジェクトストレージから消去します。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/delete-a-document-liveness/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-liveness/{id}`

認証済みクライアントが所有する書類ライブネスレコードを完全に削除します。saveImage: true で作成された場合は、保存済みの書類画像オブジェクトもプライベートストレージから削除されます。

- 元に戻せない完全消去
- 保存された画像とメタデータを削除

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 削除する書類ライブネスレコードの 24 文字の 16 進数 MongoDB ObjectId。形式が正しくない ID の場合は `400:invalid_id` が返されます。 Example: `69001b0d3440483cbaae2d68`. |

### Example Path Parameters

```json
{
  "id": "69001b0d3440483cbaae2d68"
}
```

### Sample Responses

#### 200 OK

書類ライブネスレコードの削除確認。

```json
{
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": true,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "createdAt": "2026-12-08T17:30:00.000Z",
    "updatedAt": "2026-12-08T17:30:00.000Z"
  }
}
```

#### 400 Invalid ID

ObjectId パラメータの形式が不正です。

```json
{
  "code": "BadRequest",
  "message": "invalid_id"
}
```

#### 403 Forbidden

スタッフ/トークンに削除権限がありません。

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404 Not Found

レコードが見つからないか、別のテナントが所有しています。

```json
{
  "code": "NotFound",
  "message": "The endpoint does not contain the data requested"
}
```

> **WARNING: 元に戻せない操作**
削除は取り消せません。検証レコードと、それに関連付けられた保存済みの画像ファイルの両方が直ちに削除されます。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
DELETE https://api.verifik.co/v2/document-liveness/{id}
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- パスパラメータ: `id`（24 文字の 16 進数 ObjectId、必須）
