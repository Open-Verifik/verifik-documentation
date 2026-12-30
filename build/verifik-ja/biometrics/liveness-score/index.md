# ライブネススコア

> 1 枚の顔画像のライブネススコア（安定版の公開 API）
> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/liveness-score/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/liveness-score`

iBeta Level 2 認証を取得した Verifik の生体認証技術により、1 枚の画像からパッシブなプレゼンテーション攻撃検知（PAD）のライブネススコアと合否結果を返します。

- iBeta レベル 2 認定
- ISO 30107 レベル 1・2 PAD
- /liveness と同じ AppFeature 課金

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `os` | `string` | Yes | — | キャプチャ元（`DESKTOP`、`IOS`、`ANDROID`）。 Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `image` | `string` | Yes | — | Base64 画像データ（data URI または生の base64）、または `https` URL（内部でダウンロード・変換）。 Example: `<base64 or https url>`. |
| `collection_id` | `string` | No | — | ライブネス判定に関連付けるコレクション（任意）。 |
| `liveness_min_score` | `number` | No | `0.6` | 合否のしきい値（`liveness_score > min_score`）。 Example: `0.6`. |

### Example Request Body

```json
{
  "os": "DESKTOP",
  "image": "<base64 or https url>",
  "liveness_min_score": 0.6
}
```

### Sample Responses

#### 200 OK

パッシブな顔ライブネススコアと合否判定。

```json
{
  "id": "JQ4RM",
  "data": {
    "passed": true,
    "min_score": 0.6,
    "liveness_score": 0.98
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 409 MissingParameter

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

## vs `/liveness`

| | `POST .../liveness` | `POST .../liveness-score` |
| --- | --- | --- |
| 用途 | 標準のライブネス検出 | スコアに特化したライブネスレスポンス |
| 課金 | ライブネス AppFeature | 同じライブネスの AppFeature（クレジット計上のためパスを書き換え） |
| 本文 | `os`、`image`、任意: `collection_id`、`liveness_min_score` | 同じ |

## 画像の要件

フレームには、全体が見えている顔が 1 つだけ含まれている必要があります。顔枠は `224x224` ピクセル以上、余白は 25 ピクセル以上、瞳孔間は 80 ピクセル以上、ピッチまたはヨーは ±30° 以内でなければなりません。[顔画像の要件](/verifik-ja/biometrics/face-image-requirements)をご覧ください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/face-recognition/liveness-score
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須の本文: `os`、`image`。任意: `collection_id`、`liveness_min_score`（デフォルト `0.6`）。
