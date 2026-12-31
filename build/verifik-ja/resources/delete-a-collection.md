# コレクションを削除する

> 一意の ID を指定して顔認識コレクションを完全に削除します。コレクションのレコードを削除し、関連するプロジェクトや人物との紐付けを解除します。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/delete-a-collection/

### Endpoint

**DELETE** `https://api.verifik.co/v2/face-recognition/collections/{id}`

クライアントが所有する顔認識コレクションを、一意の _id を指定して完全に削除します。コレクションのドキュメントを物理削除し、関連するプロジェクトや人物との紐付けを解除します。

- 完全な物理削除
- プロジェクトと人物の関連付けを解除

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 削除するコレクションの一意の識別子（レスポンスの `_id`）。 Example: `65b9592267cc4f096dbe743d`. |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Sample Responses

#### 200 OK

削除されたコレクションドキュメントのスナップショット。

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

- **取り消し不可**: 削除するとコレクションのレコードが失われ、プロジェクトや人物との紐付けも解除されます。
- **本文なし**: 必要なのはパスの `id` のみです。JSON 本文は送信しないでください。
- **レスポンス**: `data` には、監査や UI での確認に使える、削除されたコレクションオブジェクトのスナップショットが含まれます。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
DELETE https://api.verifik.co/v2/face-recognition/collections/{id}
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- パスパラメータ: `id`（必須）。
