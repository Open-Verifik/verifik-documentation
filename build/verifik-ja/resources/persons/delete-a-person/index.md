# 人物を削除する

> 顔認識システムから人物レコードを削除します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/persons/delete-a-person/

### Endpoint

**DELETE** `https://api.verifik.co/v2/face-recognition/persons/{id}`

顔認識インデックスから人物と登録済みの顔エンコーディングを完全に削除します。任意のクエリパラメータ collection を渡すと、1 つのコレクションからのみ外せます。

- 生体情報の完全消去
- MCP: face_recognition_persons_delete

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 人物の MongoDB `_id`。 Example: `person_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `collection` | `string` | No | — | 他のコレクションが残っている場合に、レコード全体を削除せず、そのコレクションからのみ人物を外すためのコレクション ID（任意）。 |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Sample Responses

#### 200 OK

削除された人物の確認情報。

```json
{
  "id": "PD5M1",
  "data": {
    "_id": "person_123456789"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 404 Not Found

```json
{
  "error": "Person not found",
  "message": "PERSON_NOT_FOUND"
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

## 注意事項

- **完全な削除**: 人物全体を削除すると、顔エンコーディングと関連する登録データが完全に削除されます。
- **`collection` クエリ**: 1 つのコレクションからのみ所属を外す場合に使用します。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
DELETE https://api.verifik.co/v2/face-recognition/persons/{id}
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- パスパラメータ: `id`（必須）。任意のクエリ: `collection`。
