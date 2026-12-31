# コレクションを作成する

> Verifik のライブネス検知サービスで生成された顔を保存する新しいコレクションを作成します。ほとんどの生体認証サービスでコレクションが必要です。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/create-a-collection/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/collections`

1:N の生体検索、重複排除、ライブネス検証のワークフローに向けて、登録済みの人物を整理する新しい顔認識コレクションを作成します。

- 顔認識の名前空間
- クライアント単位

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | コレクションの表示名。 Example: `Test Example`. |
| `description` | `string` | No | — | わかりやすい説明文（任意）。 Example: `Example on how to create a collection`. |

### Example Request Body

```json
{
  "name": "Test Example",
  "description": "コレクションの作成例"
}
```

### Sample Responses

#### 200 OK

新しく作成された顔認識コレクション。

```json
{
  "data": {
    "__v": 0,
    "_id": "65175da13e81e4fabc12345",
    "code": "dac2c81b-96a6-4f19-ab54-d1a72d55b64b",
    "name": "Test Example",
    "client": "65175da13e81e4fabc12345",
    "deleted": false,
    "createdAt": "2023-09-29T23:28:33.894Z",
    "updatedAt": "2023-09-29T23:28:33.894Z",
    "description": "Example on how to create a collection"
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

#### 409 MissingParameter

```json
{
  "message": "Validation message from server",
  "code": "MissingParameter"
}
```

#### 400 Bad Request

```json
{
  "error": "Invalid request"
}
```

## 注意事項

- **認証**: 有効な Bearer トークンを送信してください。新しいコレクションはお使いのクライアントに関連付けられます。
- **名前**: `name` は必須です。`description` は任意ですが、整理のために指定することをお勧めします。
- **エラー**: `409` / `MissingParameter` は通常、API の検証で本文のフィールドが不足しているか無効であると判断されたことを示します。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/face-recognition/collections
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- Body: `name` (required), `description` (optional).
