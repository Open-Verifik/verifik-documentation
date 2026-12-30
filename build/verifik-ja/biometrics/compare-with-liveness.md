# ライブネス付き比較（順次）

> しきい値付きの 1:1 比較とライブネス検出
> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/compare-with-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare-with-liveness`

最初に 1:1 の顔比較を実行し、compare_min_score を満たした場合（または省略した場合）、続けてプローブ画像のパッシブライブネス検出を実行します。ギャラリーは HTTPS URL に対応しています。

- 比較 → ライブネスの順次実行
- ギャラリーには Base64 または HTTPS URL を指定できます

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string` | Yes | — | ライブキャプチャの base64 画像文字列。 Example: `<base64>`. |
| `gallery` | `string[]` | Yes | — | base64 画像文字列または `https` URL の配列（内部で取得・変換されます）。 |
| `search_mode` | `string` | Yes | — | 比較エンジンのモード（`FAST` または `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `liveness_min_score` | `number` | No | `0.6` | パッシブライブネスのしきい値。 Example: `0.6`. |
| `compare_min_score` | `number` | No | — | 任意の比較しきい値（`0.67`～`0.95`）。ホスト型 SmartEnroll のデフォルトは `0.85` です。 |

### Example Request Body

```json
{
  "probe": "<base64>",
  "gallery": [
    "<base64>"
  ],
  "search_mode": "FAST",
  "liveness_min_score": 0.6,
  "compare_min_score": 0.8
}
```

### Sample Responses

#### 200 OK

比較とライブネスを合わせた結果。

```json
{
  "id": "CWL01",
  "data": {
    "comparison": {
      "score": 0.88
    },
    "liveness": {
      "liveness_score": 0.91,
      "min_score": 0.6,
      "passed": true
    }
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

## 注意事項

- 最初に比較が実行され、`compare_min_score` を満たした場合または省略した場合に、`probe` に対してライブネスが実行されます。
- `gallery` は `https` URL に対応し、内部でダウンロード・変換します。
- 撮影のガイドラインは[顔画像の要件](/verifik-ja/biometrics/face-image-requirements)をご覧ください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/face-recognition/compare-with-liveness
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須の本文: `probe`、`gallery`、`search_mode`。任意: `liveness_min_score`（デフォルト `0.6`）、`compare_min_score`（`0.67`～`0.95`）。
