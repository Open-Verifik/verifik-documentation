# 顔比較（ライブ）

> ライブプローブとライブネスしきい値による 1:1 比較
> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/compare-live/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare-live`

1 枚のライブプローブ画像を参照用の顔画像ギャラリーと比較し、同時にプローブに対して設定可能なパッシブライブネスのしきい値を適用します。

- 1:1 比較 + ライブネスの一括実行
- iBeta レベル 2 PAD

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string` | Yes | — | ライブキャプチャの base64 画像文字列（1 件）。 Example: `<base64>`. |
| `gallery` | `string[]` | Yes | — | 比較対象となる base64 画像文字列の配列。 |
| `os` | `string` | Yes | — | キャプチャ元（`DESKTOP`、`IOS`、`ANDROID`）。 Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `search_mode` | `string` | Yes | — | 比較エンジンのモード（`FAST` または `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `liveness_min_score` | `number` | Yes | — | 必須のパッシブライブネスしきい値（`0.52`～`1.0`）。 Example: `0.65`. |
| `compare_min_score` | `number` | No | — | 比較の合格しきい値（任意、`0.67`–`0.95`）。 Example: `0.8`. |

### Example Request Body

```json
{
  "probe": "<base64>",
  "gallery": [
    "<base64>"
  ],
  "os": "DESKTOP",
  "search_mode": "ACCURATE",
  "liveness_min_score": 0.65,
  "compare_min_score": 0.8
}
```

### Sample Responses

#### 200 OK

パッシブライブネス評価とあわせた 1:1 比較スコア。

```json
{
  "id": "XYZ12",
  "data": {
    "score": 0.89,
    "liveness": {
      "liveness_score": 0.92,
      "min_score": 0.65,
      "passed": true
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 409 Validation Error

```json
{
  "message": "\"liveness_min_score\" must be greater than or equal to 0.52",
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

## 画像の要件

ライブの `probe` フレームには、より厳しいライブネス撮影ルールが適用されます（顔枠 `>= 224x224`、余白 `>= 25px`、瞳孔間距離 `>= 80px`、ピッチ／ヨー `<= ±30°`）。[顔画像の要件](/verifik-ja/biometrics/face-image-requirements)をご覧ください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/face-recognition/compare-live
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須の本文: `probe`（string）、`gallery`（`string[]`）、`os`、`search_mode`、`liveness_min_score`（`0.52`～`1.0`）。任意: `compare_min_score`（`0.67`～`0.95`）。
