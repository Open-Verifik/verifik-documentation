# 書類ライブネス検証を作成する

> POST /v2/document-liveness で、書類の提示型攻撃（画面の再撮影、印刷コピー、顔写真の差し替え、デジタル改ざん）のリアルタイム検知と、任意の AI フォレンジック分析を実行します。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/create-a-document-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/document-liveness`

1 枚の身分証画像を、画面の再撮影、印刷コピー、顔写真の差し替え、デジタル改ざんの各パイプラインの任意の組み合わせで評価します。SOFT / REGULAR / HARD のしきい値を個別に設定でき、構造化された AI の forensicAnalysis レポートも任意で利用できます。

- ソースに接続できない場合はクレジットを返却
- フォレンジックレポート: 追加料金なし
- 4 つのパイプラインすべてで書類 1 件あたり $0.24（定価）→ エンタープライズは $0.04

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Document photo as raw Base64, `data:image/...;base64,...` data URI, or allowlisted Verifik HTTPS URL (`cdn.verifik.co`, `storage.verifik.co`, Verifik Spaces). Max **8 MB** (`JPEG`, `PNG`, `WebP`, `HEIC`). Example: `<base64-or-allowlisted-https-url>`. |
| `validateScreenReplay` | `boolean` | Conditional | `false` | 画面、モニター、タブレット、スマートフォンを撮影した写真を検知します。 |
| `validatePrintedCopy` | `boolean` | Conditional | `false` | コピーや印刷による複製を検知します。 |
| `validatePortraitSubstitution` | `boolean` | Conditional | `false` | 物理的に貼り付けられた、またはデジタルで差し替えられた顔写真を検知します。 |
| `validateDigitalManipulation` | `boolean` | Conditional | `false` | 編集されたテキスト欄、複製された背景、合成テンプレートを検知します。 |
| `screenReplayCalibration` | `string` | No | `REGULAR` | Threshold for Screen Replay (`SOFT >= 0.35`, `REGULAR >= 0.50`, `HARD >= 0.70`). Legacy alias `sreenReplayCalibration` is also accepted. Values: `SOFT`, `REGULAR`, `HARD`. |
| `printedCopyCalibration` | `string` | No | `REGULAR` | 印刷コピーのしきい値（`0.35` / `0.50` / `0.70`）。 Values: `SOFT`, `REGULAR`, `HARD`. |
| `portraitSubstitutionCalibration` | `string` | No | `REGULAR` | 顔写真の差し替えのしきい値（`0.35` / `0.50` / `0.70`）。 Values: `SOFT`, `REGULAR`, `HARD`. |
| `digitalManipulationCalibration` | `string` | No | `REGULAR` | デジタル改ざんのしきい値（`0.35` / `0.50` / `0.70`）。 Values: `SOFT`, `REGULAR`, `HARD`. |
| `ignoreDocumentCroppedValidation` | `boolean` | No | `false` | 参考用の `DOCUMENT_CROPPED` 警告を抑制します。 |
| `ignoreColourLessValidation` | `boolean` | No | `false` | 参考用の `COLORLESS_DOCUMENT` 警告を抑制します。 |
| `includeForensicReport` | `boolean` | No | `false` | Include a structured `forensicAnalysis` report (`summary`, `suspiciousRegions`, `visualIndicators`, `recommendation`) at no extra fee. Increases typical latency from `~1s` to `~6s`. |
| `saveImage` | `boolean` | No | `false` | Persist the submitted image in private storage (uploaded only on success, governed by Data Retention policy). |
| `documentValidationId` | `string` | No | — | このライブネスチェックを紐付ける、24 文字の 16 進数の `DocumentValidation` ID（任意。お使いのテナントが所有するもの）。 |

4 つの `validate*` パラメータのうち少なくとも 1 つは `true` にする必要があります。そうでない場合、API は `409 Conflict` を返します。

### Example Request Body

```json
{
  "image": "<base64-or-allowlisted-https-url>",
  "validateScreenReplay": true,
  "validatePrintedCopy": true,
  "validatePortraitSubstitution": true,
  "validateDigitalManipulation": true,
  "screenReplayCalibration": "REGULAR",
  "printedCopyCalibration": "REGULAR",
  "portraitSubstitutionCalibration": "HARD",
  "digitalManipulationCalibration": "HARD",
  "includeForensicReport": true,
  "saveImage": false
}
```

### Sample Responses

#### 200 OK (Live)

4 つのパイプラインすべてを通過した本物の身分証（AI フォレンジック分析付き）。

```json
{
  "id": "DL9X2",
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": false,
    "imageUrl": null,
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "sreenReplayCalibration": "REGULAR",
    "printedCopyCalibration": "REGULAR",
    "portraitSubstitutionCalibration": "HARD",
    "digitalManipulationCalibration": "HARD",
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "aggregateWarnings": [],
    "chargesCount": 4,
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": {
      "summary": "Document exhibits natural physical card texture, consistent field typography, and an intact portrait region with no signs of screen replay or digital tampering.",
      "suspiciousRegions": [],
      "visualIndicators": [
        "Natural surface specular response",
        "Uniform typography and baseline alignment"
      ],
      "recommendation": "APPROVE"
    }
  },
  "signature": {
    "dateTime": "December 8, 2026 5:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 OK (Spoof)

画面の再撮影による提示型攻撃を検知し、疑わしい領域を強調表示。

```json
{
  "id": "DL9X3",
  "data": {
    "_id": "69001b0d3440483cbaae2d69",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": false,
    "imageUrl": null,
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "screenReplayProbability": 0.085,
    "printedCopyProbability": 0.842,
    "portraitSubstitutionProbability": 0.911,
    "digitalManipulationProbability": 0.887,
    "isLive": false,
    "aggregatedScore": 0.085,
    "aggregateWarnings": [],
    "chargesCount": 4,
    "decisionConfidence": {
      "screenReplay": 0.962,
      "printedCopy": 0.891,
      "portraitSubstitution": 0.914,
      "digitalManipulation": 0.889,
      "overall": 0.889
    },
    "forensicAnalysis": {
      "summary": "Visible RGB moire interference and dark display bezel along the upper border indicate a photograph of an electronic screen rather than a physical ID card.",
      "suspiciousRegions": [
        {
          "region": "Upper border",
          "finding": "Visible LCD bezel and backlit glow",
          "severity": "HIGH"
        },
        {
          "region": "Card background",
          "finding": "Repeating diagonal subpixel moire grid",
          "severity": "HIGH"
        }
      ],
      "visualIndicators": [
        "LCD subpixel moire grid",
        "Monitor bezel visible at top edge"
      ],
      "recommendation": "REJECT"
    }
  },
  "signature": {
    "dateTime": "December 8, 2026 5:31 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 413 / 409 / 400

検証エラーまたはペイロードサイズのエラー（課金されません）。

```json
{
  "code": "PayloadTooLarge",
  "message": "IMAGE_TOO_LARGE"
}
```

#### 503 Unavailable

上流サービスの一時的な利用不可、または 25 秒の制限時間超過（課金されません）。

```json
{
  "code": "ServiceUnavailable",
  "message": "document_liveness_unavailable"
}
```

## 料金と信頼性

- **課金**: 4 つのパイプラインすべてを含む、書類 1 件ごとの料金です（定価 `$0.24`、SmartEnterprise では `$0.04` まで低下）。有効にしたパイプラインごとにその 4 分の 1 がかかります。`includeForensicReport: true` に追加料金はかかりません。[料金と信頼性](/verifik-ja/resources/document-liveness/capture-pricing-and-reliability)をご覧ください。
- **チェックを実行できない場合はクレジットを返却**: Verifik が主要ソースに照会できない場合（検証エラー `4xx`、`503`、または 25 秒のタイムアウト）は、クレジットが返却され、その呼び出しの費用は `$0` になります。ソースにチェックを依頼した後は、クレジットが課金されます。

## エラーリファレンス

| HTTP ステータス | `code` | 一般的な `message` | 意味と対処 | 課金の有無 |
| :--- | :--- | :--- | :--- | :--- |
| `400` | `BadRequest` | `INVALID_IMAGE_FORMAT` / `invalid_image_url` / `image_fetch_failed` | 画像データが未対応の形式である、URL が許可リストにない、または URL の取得が 10 秒の上限を超えました。 | No |
| `401` | `Unauthorized` | `Authentication required` | Bearer トークンがないか無効です。 | No |
| `403` | `Forbidden` | `forbidden` | トークンまたはスタッフに書類ライブネスの権限がありません。 | No |
| `409` | `Conflict` | `At least one validation must be selected` / `insufficient_credits` | `validate*` フラグを少なくとも 1 つ有効にするか、アカウントまたはチームのクレジットを追加してください。 | No |
| `413` | `PayloadTooLarge` | `IMAGE_TOO_LARGE` | デコード後の画像が `8 MB` の上限を超えています。送信前にサイズを縮小するか圧縮してください。 | No |
| `422` | `UnprocessableEntity` | `document_liveness_input_blocked` | 安全性またはコンテンツの制限により、送信された画像を処理できませんでした。 | No |
| `503` | `ServiceUnavailable` | `document_liveness_unavailable` | 上流サービスの一時的なエラー、または 25 秒の制限時間超過。バックオフを入れて安全に再試行できます。 | No |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/document-liveness
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須の本文: `image`（Base64 / データ URI / 許可リストに登録された Verifik の HTTPS URL、最大 8 MB）に加えて、`validateScreenReplay`、`validatePrintedCopy`、`validatePortraitSubstitution`、`validateDigitalManipulation` のうち少なくとも 1 つ。
- 任意のキャリブレーション（`SOFT` | `REGULAR` | `HARD`、既定値 `REGULAR`）: `screenReplayCalibration`、`printedCopyCalibration`、`portraitSubstitutionCalibration`、`digitalManipulationCalibration`。
- 任意のフラグ: `ignoreDocumentCroppedValidation`、`ignoreColourLessValidation`、`includeForensicReport`、`saveImage`、`documentValidationId`。
