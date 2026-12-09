# 名前で人物を検索

> 名前と任意の生年月日で人物レコードを検索します（Mongo メタデータ。1:N 顔検索ではありません）
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/lookup-a-person/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons/lookup`

クライアントに保存済みの人物を 名前（必須）と任意の 生年月日 で検索します。作成が 412 person_already_set を返す場合、または登録前に 人物 _id とコレクション code を 1:N 顔検索なしで取得したいときに使います。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 部分またはフルネーム（数字除去後、最短 3 文字）。大文字小文字を区別しない contains。 Example: `Maria Perez`. |
| `dateofbirth` | `string` | No | — | YYYY-MM-DD。指定するとその日に絞ります。 |
| `page` | `number` | No | `1` | ページ番号（デフォルト: 1）。 |
| `limit` | `number` | No | `20` | ページサイズ（デフォルト: 20、最大: 100）。 |

### Example Query

```json
{
  "name": "Maria Perez",
  "date_of_birth": "1994-02-07",
  "page": 1,
  "limit": 20
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "693c646dfd68b59e4e8d1d58",
      "name": "Maria Perez",
      "date_of_birth": "1994-02-07",
      "gender": "F",
      "thumbnails": [
        {
          "id": "thumb-1",
          "thumbnail": "<base64>"
        }
      ],
      "collections": [
        {
          "_id": "6612a020a55c329bfb3f62e6",
          "code": "ed27d231-b437-42c5-94c5-a2130c447d1e",
          "name": "CholloApp"
        }
      ]
    }
  ],
  "total": 1
}
```

#### 409

```json
{
  "message": "name is required",
  "code": "MissingParameter"
}
```

#### 401/403

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

### Notes

- 名前の一部と任意の生年月日が分かっているときは、1:N 検索よりこのヘルパー（または `412 person_already_set` の `data`）を使ってください。どちらも `thumbnails` を含むので、新しい撮影と登録済みの顔を並べて表示できます。
- 名だけでも十分です（`name=Maria`）。同名が多い場合は `date_of_birth` を追加します。
- `POST /v2/face-recognition/persons` の一意性も顔類似度ではなく、コレクション内の **名前 + 生年月日** です。
- `collections[].code` が顔検索の `collection_id` です。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons/lookup
```

- Query params: `name`, `dateofbirth`, `page`, `limit`
