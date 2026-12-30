# 顔の確認（登録済み人物との 1:1 照合）

> プローブの顔画像を、ID で指定した登録済みの人物と照合します
> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/verify-face/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/verify`

1 枚以上のプローブ顔画像が、MongoDB の _id で指定した登録済みの人物と一致するかを検証し、min_score を満たした場合に登録済みプロファイルと類似度スコアを返します。

- 登録済み人物 ID との 1:1 照合
- コレクション範囲の指定（任意）

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 検証対象となる登録済み人物の MongoDB `_id`。 Example: `68defec6a9a7b4933d5652f3`. |
| `images` | `string[]` | Yes | — | 対象者の生の base64 顔画像。 |
| `min_score` | `number` | Yes | — | 照合のしきい値（`0.5`–`1.0`）。 Example: `0.75`. |
| `search_mode` | `string` | Yes | — | エンジンモード（`FAST` または `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | 人物が複数のコレクションに属する場合に指定する、任意のコレクション範囲。 |

### Example Request Body

```json
{
  "id": "68defec6a9a7b4933d5652f3",
  "images": [
    "<base64>",
    "<base64>"
  ],
  "min_score": 0.75,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

検証された登録済み人物のプロファイルと類似度スコア。

```json
{
  "id": "9DVKW",
  "data": {
    "match": {
      "id": "68defec6a9a7b4933d5652f3",
      "name": "Jane Doe",
      "score": 0.9132,
      "gender": "F",
      "date_of_birth": "1990-01-15",
      "thumbnails": [
        {
          "id": "thumb-uuid",
          "thumbnail": "<base64>"
        }
      ],
      "collections": []
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 9, 2026 12:12 AM"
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

- [顔検索（1:N）](/verifik-ja/biometrics/search)とは異なり、照合する登録済み人物の `id` がすでにわかっている場合に使用します。
- 登録済みの `id` なしで任意の 2 つの画像セットを比較するには、[顔比較](/verifik-ja/biometrics/compare)を使用してください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/face-recognition/verify
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須の本文: `id`、`images`、`min_score`（`0.5`～`1.0`）、`search_mode`。任意: `collection_id`。
