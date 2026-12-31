# コレクションを更新する

> 一意の ID を指定して既存の顔認識コレクションを更新します。名前、説明、プロジェクトを変更でき、任意でコレクションに属する人物を同期できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/update-a-collection/

### Endpoint

**PUT** `https://api.verifik.co/v2/face-recognition/collections/{id}`

所有する顔認識コレクションを、一意の _id を指定して更新します。名前の変更、説明やプロジェクトとの紐付けの更新、任意の people 配列によるコレクションのメンバー調整に対応しています。

- 顔エンジンと同期
- 人物データの整合処理（任意）

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 更新するコレクションの一意の識別子（レスポンスの `_id`）。 Example: `65b9592267cc4f096dbe743d`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | コレクションの表示名（すべての更新リクエストで必須）。 Example: `Updated name`. |
| `description` | `string` | No | — | 説明（任意）。 Example: `Updated description`. |
| `project` | `string` | No | — | コレクションに関連付けるプロジェクトの ObjectId（任意）。 |
| `people` | `object[]` | No | — | `_id` または `id` を持つ人物オブジェクトのリスト（任意）。送信すると、コレクションのメンバーがこれに合わせて調整されます。 |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Example Request Body

```json
{
  "name": "Updated name",
  "description": "更新後の説明"
}
```

### Sample Responses

#### 200 OK

更新されたコレクションオブジェクト。

```json
{
  "data": {
    "__v": 0,
    "_id": "65b9592267cc4f096dbe743d",
    "code": "d96db430-27d2-4f43-bcff-c4b239ac6d2e",
    "name": "Updated name",
    "client": "6158e492dd0767a2b8b3f829",
    "deleted": false,
    "createdAt": "2024-01-30T20:16:34.841Z",
    "updatedAt": "2024-01-30T21:00:00.000Z",
    "description": "Updated description"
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

#### 409 MissingParameter

```json
{
  "message": "Validation message from server",
  "code": "MissingParameter"
}
```

## 注意事項

- **`name`**: すべての更新リクエストの本文で必須です。
- **`people`**: 指定すると、API は列挙された人物 ID に合わせてコレクションのメンバーを調整します。
- **顔認識との同期**: 名前または説明が変更されると、サーバーはコレクションのメタデータを Verifik の顔認識サービスとも同期します。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
PUT https://api.verifik.co/v2/face-recognition/collections/{id}
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- パスパラメータ: `id`（必須）。本文: `name`（必須）、`description`、`project`、`people`。
