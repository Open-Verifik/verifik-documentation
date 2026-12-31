# 顔検索 1:N（アクティブユーザー）

> アクティブなセッション向けの、ライブネスなしの 1:N 検索
> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/search-active-user/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search-active-user`

ライブネスを行わず、1 枚のプローブ画像で高速に 1:N の顔識別を行います。信頼できるアクティブユーザーのセッションや、繰り返しの認証フロー向けに設計されています。

- アクティブセッションの高速 1:N 検索
- ライブネス処理の負荷なし

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | base64 形式の顔画像文字列。 Example: `<base64>`. |
| `os` | `string` | Yes | — | キャプチャ元（`ANDROID`、`IOS`、`DESKTOP`）。 Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `min_score` | `number` | Yes | — | 照合のしきい値（`0.5`–`1.0`）。 Example: `0.7`. |
| `search_mode` | `string` | Yes | — | 検索エンジンのモード（`FAST` または `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | 検索範囲を絞り込むためのコレクション UUID `code`（任意）。 Example: `<collection_uuid_code>`. |

### Example Request Body

```json
{
  "image": "<base64>",
  "collection_id": "<collection_uuid_code>",
  "os": "DESKTOP",
  "min_score": 0.7,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

min_score を超えるアクティブユーザーの一致結果（順位付き）。

```json
{
  "id": "SAU01",
  "data": [
    {
      "id": "person_id",
      "score": 0.93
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
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

## 注意事項

- ライブネスチェックは行われません。撮影環境をすでに信頼できる場合に使用してください。
- [顔画像の要件](/verifik-ja/biometrics/face-image-requirements)をご覧ください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/face-recognition/search-active-user
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須の本文: `image`、`os`、`min_score`、`search_mode`。任意: `collection_id`。
