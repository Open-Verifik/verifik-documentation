# 顔検索（1:N）

> コレクション内で顔を検索する（1:N 識別）
> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/search/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search`

1 枚以上のプローブ顔画像を登録済みコレクションに対して検索し（1:N）、min_score を上回る一致人物を類似度スコアの降順で返します。

- 1:N の重複排除と識別
- 順位付きの一致結果を最大 100 件

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `images` | `string[]` | Yes | — | 同一人物の base64 顔画像 1～3 枚の配列。 |
| `min_score` | `number` | Yes | — | 一致のしきい値（`0.2`～`1.0`）。必須です。省略すると `409 MissingParameter` が返されます。 Example: `0.7`. |
| `search_mode` | `string` | Yes | — | 検索エンジンのモード（`FAST` または `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | 検索範囲を絞り込むためのコレクション UUID `code`（任意）。 Example: `<collection_uuid_code>`. |
| `max_results` | `number` | No | `10` | 返す順位付き一致結果の最大数（上限 `100`）。 |

### Example Request Body

```json
{
  "images": [
    "<base64>"
  ],
  "collection_id": "<collection_uuid_code>",
  "min_score": 0.7,
  "search_mode": "FAST",
  "max_results": 10
}
```

### Sample Responses

#### 200 OK

min_score を上回る、一致した登録済み人物の順位付き配列。

```json
{
  "id": "SRCH1",
  "data": [
    {
      "id": "person_id",
      "name": "John Doe",
      "score": 0.93,
      "thumbnails": [
        {
          "id": "thumb_id",
          "thumbnail": "<base64>"
        }
      ]
    }
  ],
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "\"min_score\" is required",
  "code": "MissingParameter"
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

- 再現率を高めるには、`images` に同一人物の画像を 1～3 枚指定してください。
- `collections[].code`（36 文字の UUID）を `collection_id` として使用します。
- [顔画像の要件](/verifik-ja/biometrics/face-image-requirements)をご覧ください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/face-recognition/search
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須の本文: `images`、`min_score`（`0.2`～`1.0`）、`search_mode`（`FAST` | `ACCURATE`）。任意: `collection_id`、`max_results`。
