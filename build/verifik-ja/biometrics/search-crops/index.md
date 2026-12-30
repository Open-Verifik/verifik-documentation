# 顔検索 1:N（切り抜き画像）

> 小さな顔の切り抜き向けに最適化した 1:N 検索（例: 最大 ~120×120）
> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/search-crops/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search/crops`

検出パイプラインや低解像度カメラから得られる、顔を狭く切り抜いた画像（約 120×120）に合わせて調整した 1:N 顔識別です。Base64 の切り抜き画像または HTTPS 画像 URL に対応しています。

- 顔を狭く切り抜いた画像向けに調整（~120×120）
- Base64 または HTTPS URL に対応

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `images` | `string[]` | Yes | — | 同一人物の Base64 顔切り抜き画像および／または HTTPS 画像 URL。 |
| `min_score` | `number` | Yes | — | 照合のしきい値（`0.5`–`1.0`）。 Example: `0.7`. |
| `search_mode` | `string` | Yes | — | 検索エンジンのモード（`FAST` または `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | コレクションの UUID `code`（任意）。 Example: `<collection_uuid_code>`. |
| `max_results` | `number` | No | `10` | 返す結果の最大数（上限 `100`）。 |

### Example Request Body

```json
{
  "images": [
    "<base64-small>"
  ],
  "collection_id": "<collection_uuid_code>",
  "min_score": 0.7,
  "search_mode": "FAST",
  "max_results": 10
}
```

### Sample Responses

#### 200 OK

顔の切り抜き画像に一致する候補者の順位付きリスト。

```json
{
  "id": "SC01",
  "data": [
    {
      "id": "person_id",
      "name": "John Doe",
      "score": 0.91,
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

## 関連ドキュメント

1. **[顔検索（1:N）](/verifik-ja/biometrics/search)** — 顔全体の画像による標準のギャラリー検索（`min_score` `0.2`～`1`）。
2. **[顔検索 1:N（ライブ）](/verifik-ja/biometrics/search-live-face)** — プローブ画像のライブネスを確認してから 1:N 検索を実行。
3. **[顔検索 1:N（アクティブユーザー）](/verifik-ja/biometrics/search-active-user)** — アクティブセッション向けの、ライブネスなしの 1:N 検索。
4. **[顔の検証（1:1）](/verifik-ja/biometrics/verify-face)** — 切り抜き画像または画像を、登録済みの個人 ID と照合します。
5. **[顔検出](/verifik-ja/biometrics/face-validation)** — 検索を呼び出す前に、画像内の顔を検出します。
6. **[すべての個人を一覧表示する](/verifik-ja/resources/list-all-persons)** — クライアントに登録された個人とメタデータを確認します。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/face-recognition/search/crops
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須の本文: `images`、`min_score`（`0.5`～`1.0`）、`search_mode`。任意: `collection_id`、`max_results`。
