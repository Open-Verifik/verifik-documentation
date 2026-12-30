# コレクションを取得する

> 作成済みのコレクションを、その _id を指定して取得します。code パラメータと混同しないでください。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/retrieve-a-collection/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/collections/{id}`

一意の MongoDB _id を使って顔認識コレクションを 1 件取得します（UUID の code パラメータではありません）。

- 無料の読み取り呼び出し（0 クレジット）
- _id を使用（UUID コードではない）

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | コレクションの一意の識別子（レスポンスの `_id`。`code` ではありません）。 Example: `65b9592267cc4f096dbe743d`. |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Sample Responses

#### 200 OK

data に格納された単一のコレクションオブジェクト。

```json
{
  "data": {
    "_id": "65b9592267cc4f096dbe743d",
    "deleted": false,
    "name": "Ejemplo Ene 30",
    "project": "65b955fe0577440932c77481",
    "description": "default collection for project 65b955fe0577440932c77481",
    "client": "6158e492dd0767a2b8b3f829",
    "code": "d96db430-27d2-4f43-bcff-c4b239ac6d2e",
    "updatedAt": "2024-01-30T20:16:34.841Z",
    "createdAt": "2024-01-30T20:16:34.841Z",
    "__v": 0
  }
}
```

#### 401 / 403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404 Not Found

```json
{
  "message": "invalid_collection",
  "code": "ERROR"
}
```

## 注意事項

- **`id` と `code` の違い**: このルートでは、`code` フィールドではなくコレクションドキュメントの `_id` を使用します。
- **単一オブジェクト**: レスポンスでは、1 件のコレクションが `data` に格納されます。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/face-recognition/collections/{id}
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- パスパラメータ: `id`（必須の `_id`）。
