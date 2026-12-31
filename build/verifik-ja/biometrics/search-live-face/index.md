# 顔検索 1:N（ライブ）

> プローブ画像のライブネスを伴う 1:N 検索
> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/search-live-face/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search-live-face`

1 件のプローブキャプチャに対してパッシブな顔ライブネス検証を行い、liveness_min_score を満たした場合に、登録済みコレクション全体で 1:N の類似度検索を実行します。

- ライブネス + 1:N 検索
- iBeta レベル 2 PAD

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | 1 枚の顔画像の base64 文字列。 Example: `<base64>`. |
| `os` | `string` | Yes | — | キャプチャ元（`ANDROID`、`IOS`、`DESKTOP`）。 Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `liveness_min_score` | `number` | Yes | — | パッシブライブネスのしきい値（`0.5`–`1.0`）。 Example: `0.6`. |
| `min_score` | `number` | Yes | — | 顔照合のしきい値（`0.5`–`1.0`）。 Example: `0.7`. |
| `search_mode` | `string` | Yes | — | 検索エンジンのモード（`FAST` または `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | 検索範囲を絞り込むためのコレクション UUID `code`（任意）。 Example: `<collection_uuid_code>`. |

### Example Request Body

```json
{
  "image": "<base64>",
  "collection_id": "<collection_uuid_code>",
  "os": "DESKTOP",
  "liveness_min_score": 0.6,
  "min_score": 0.7,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

ライブネススコアと、一致した人物の順位付きリスト。

```json
{
  "id": "SLF01",
  "data": {
    "persons": [
      {
        "id": "person_id",
        "score": 0.97
      }
    ],
    "liveness_score": 0.92
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

## 画像の要件

ライブネスにはより厳しい撮影条件が適用されます（顔枠 `>= 224x224`、余白 `>= 25px`、瞳孔間距離 `>= 80px`、ピッチ/ヨー `<= ±30°`）。[顔画像の要件](/verifik-ja/biometrics/face-image-requirements)をご覧ください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/face-recognition/search-live-face
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須の本文: `image`、`os`、`liveness_min_score`、`min_score`、`search_mode`。任意: `collection_id`。
