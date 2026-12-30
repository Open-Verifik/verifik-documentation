# 顔比較

> 本人確認のための 1:1 顔比較
> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/compare/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare`

プローブの顔画像を 1 枚以上のギャラリー顔画像と比較し（例: セルフィーと身分証の顔写真）、正規化された類似度スコアを返します。

- 1:1 顔照合
- FAST モードと ACCURATE モード

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string[]` | Yes | — | 生の base64 顔画像文字列を 1 つ以上含む配列。 |
| `gallery` | `string[]` | Yes | — | 比較対象となる生の base64 顔画像文字列の配列。 |
| `search_mode` | `string` | Yes | — | 速度優先か精度優先かのエンジンモード（`FAST` または `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `compare_min_score` | `number` | No | `0.85` | 比較スコアの合格しきい値（`0.67`～`0.95`）。 Example: `0.85`. |

### Example Request Body

```json
{
  "probe": [
    "<base64>"
  ],
  "gallery": [
    "<base64>",
    "<base64>"
  ],
  "search_mode": "ACCURATE",
  "compare_min_score": 0.85
}
```

### Sample Responses

#### 200 OK

認証済みの Verifik エンベロープで返される 1:1 の類似度スコア。

```json
{
  "id": "AB12C",
  "data": {
    "score": 0.91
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
  "message": "\"search_mode\" is required",
  "code": "MissingParameter"
}
```

#### 412 Base64 Required

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

## 顔照合のしきい値

| コンテキスト | 標準値 / 許容値 |
| --- | --- |
| ホスト型 SmartEnroll / プロジェクトフローの既定値 | **`0.85`** (`compareMinScore`) |
| ホスト型 SmartEnroll / プロジェクトフローの許容範囲 | **`0.65`–`0.95`** |
| 直接 API（`compare_min_score`） | **`0.67`–`0.95`**（省略時のデフォルトは `0.85`） |

身分証に印刷された顔写真とライブセルフィーの比較は、ライブ画像同士の比較よりスコアが低くなることがよくあります。[顔画像の要件](/verifik-ja/biometrics/face-image-requirements)をご覧ください。

## 注意事項

- `probe` と `gallery` は base64 文字列でなければなりません。約 100 文字より短い画像では `412:only_images_in_base64` が返されます。
- サーバー側の `cropFace` は、比較エンドポイントではサポートされていません。
- SmartEnroll の顔比較結果を読み取るには、[`GET /v2/app-registrations/:id?populates[]=compareFaceVerification`](/verifik-ja/resources/app-registrations/retrieve-an-app-registration) を使用します。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/face-recognition/compare
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須の本文: `probe`（`string[]`）、`gallery`（`string[]`）、`search_mode`（`FAST` | `ACCURATE`）。任意: `compare_min_score`（`0.67`～`0.95`）。
