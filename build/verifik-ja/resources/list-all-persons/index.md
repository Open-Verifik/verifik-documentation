# すべての人物を一覧表示する

> 顔認識システム内のすべての人物の一覧を取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/list-all-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons`

クライアントに保存されている登録済みの人物を返します。ページ分割、コレクション／ステータスのフィルター、任意の関連データ展開に対応しています。

- 無料の読み取り呼び出し（0 クレジット）
- ページネーション対応（最大 100 件/ページ）

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | ページ番号。 Example: `1`. |
| `limit` | `number` | No | `10` | ページサイズ（最大 `100`）。 |
| `collection` | `string` | No | — | コレクション ID で絞り込みます。 |
| `status` | `string` | No | — | 登録ステータスで絞り込みます。 Values: `active`, `inactive`, `pending`. Example: `active`. |
| `populates[]` | `string[]` | No | — | 含める関連データ（`collections`、`client`）。 Values: `collections`, `client`. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "active",
  "populates[]": [
    "collections"
  ]
}
```

### Sample Responses

#### 200 OK

ページ分割された登録済み人物の配列。

```json
{
  "id": "PL7Q1",
  "data": [
    {
      "_id": "person_123456789",
      "name": "John Doe",
      "gender": "M",
      "date_of_birth": {
        "year": 1990,
        "month": 1,
        "day": 15
      },
      "nationality": "US",
      "collections": [
        {
          "_id": "collection_123456789",
          "name": "VIP Customers"
        }
      ],
      "notes": "VIP customer",
      "status": "active",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 409 Invalid Params

```json
{
  "message": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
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

- `limit` の上限は **100** です。件数の多い結果は `page` で順に取得してください。
- ID ではなく、埋め込まれた `collections` や `client` オブジェクトが必要な場合は `populates[]` を使用してください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/face-recognition/persons
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- クエリパラメータ: `page`、`limit`、`collection`、`status`、`populates[]`。
