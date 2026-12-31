# Document Liveness オブジェクト

> Verifik の書類ライブネス API が返す Document Liveness オブジェクトの、フィールドごとの完全なスキーマ。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/the-document-liveness-object/

Document Liveness オブジェクトは、[`POST /v2/document-liveness`](/verifik-ja/resources/create-a-document-liveness) で身分証画像に対して実行された真正性・改ざん検証の完全な結果を表します。パイプラインごとのライブネススコアと較正済みの確率（`1` = 本物の書類、`0` = 提示型攻撃または改ざん）、キャリブレーションのしきい値、画質に関する参考警告、総合的な `isLive` 判定、`decisionConfidence`、`chargesCount`、任意の AI `forensicAnalysis` レポートが含まれます。

## 属性

### 識別子と保存

| フィールド | 型 | 説明 |
| :--- | :--- | :--- |
| `_id` | `string` | 書類ライブネスレコードの一意の 24 文字の MongoDB ObjectId。 |
| `client` | `string \| object` | 所有するクライアントの ID（`populates[]=client` を指定した場合は展開されたクライアントオブジェクト）。 |
| `appRegistration` | `string \| object` | 関連する SmartEnroll の `AppRegistration` への参照（任意）。 |
| `documentValidation` | `string` | 紐付けられた `DocumentValidation` レコードへの参照（任意。`documentValidationId` を指定した場合に設定されます）。 |
| `imageSaved` | `boolean` | `saveImage: true` が指定され、クライアントのデータ保持ポリシーで許可されている場合は `true`。 |
| `imageUrl` | `string \| null` | 保存済みの書類画像の有効期限付き署名付き URL（`imageSaved` が `true` の場合）。それ以外は `null`。 |

### 総合判定と課金

| フィールド | 型 | 説明 |
| :--- | :--- | :--- |
| `isLive` | `boolean` | 真正性の総合判定。有効なすべてのパイプラインが、設定されたキャリブレーションしきい値以上の場合**にのみ** `true` になります。 |
| `aggregatedScore` | `number` | 有効なすべてのパイプラインのライブネス確率の最小値（`0`～`1`、小数点以下 4 桁に丸め）。 |
| `chargesCount` | `number` | このチェックで課金された、有効な検知パイプラインの数（`1`～`4`）。`POST` のレスポンスに含まれます。 |
| `aggregateWarnings` | `string[]` | チェック全体の参考警告（重複を除いたもの）: `DOCUMENT_CROPPED`、`COLORLESS_DOCUMENT`、`FORENSIC_REPORT_UNAVAILABLE`。 |

### パイプラインごとの設定とスコア

| フィールド | 型 | 説明 |
| :--- | :--- | :--- |
| `validateScreenReplay` | `boolean` | 画面の再撮影の検出が有効だったかどうか。 |
| `validatePrintedCopy` | `boolean` | 印刷コピーの検出が有効だったかどうか。 |
| `validatePortraitSubstitution` | `boolean` | 顔写真の差し替えの検出が有効だったかどうか。 |
| `validateDigitalManipulation` | `boolean` | デジタル改ざんの検出が有効だったかどうか。 |
| `sreenReplayCalibration` | `string` | 画面の再撮影に適用されたキャリブレーション（`SOFT`、`REGULAR`、`HARD`）。旧スキーマのキーで保存されます。`POST` では標準の `screenReplayCalibration` と `sreenReplayCalibration` の両方を使用できます。 |
| `printedCopyCalibration` | `string` | 印刷コピーに適用されたキャリブレーション（`SOFT`、`REGULAR`、`HARD`）。 |
| `portraitSubstitutionCalibration` | `string` | 顔写真の差し替えに適用されたキャリブレーション（`SOFT`、`REGULAR`、`HARD`）。 |
| `digitalManipulationCalibration` | `string` | デジタル改ざんに適用されたキャリブレーション（`SOFT`、`REGULAR`、`HARD`）。 |
| `ignoreDocumentCroppedValidation` | `boolean` | `DOCUMENT_CROPPED` 警告が抑制されたかどうか。 |
| `ignoreColourLessValidation` | `boolean` | `COLORLESS_DOCUMENT` 警告が抑制されたかどうか。 |
| `screenReplayScore` / `screenReplayProbability` | `number` | 画面の再撮影が有効な場合のライブネススコア／確率（`0`～`1`）。後方互換性のため、標準の `screenReplayScore` に加えて旧エイリアスの `sreenReplayScore` も返されます。 |
| `printedCopyScore` / `printedCopyProbability` | `number` | 印刷コピーが有効な場合のライブネススコア／確率（`0`～`1`）。 |
| `portraitSubstitutionScore` / `portraitSubstitutionProbability` | `number` | 顔写真の差し替えが有効な場合のライブネススコア／確率（`0`～`1`）。 |
| `digitalManipulationScore` / `digitalManipulationProbability` | `number` | デジタル改ざんが有効な場合のライブネススコア／確率（`0`～`1`）。 |
| `*Warnings` | `string[]` | パイプラインごとの警告の配列（`screenReplayWarnings`、`printedCopyWarnings`、`portraitSubstitutionWarnings`、`digitalManipulationWarnings`）。 |
| `*Errors` | `string[]` | パイプラインごとのエラー配列（`screenReplayErrors`、`printedCopyErrors`、`portraitSubstitutionErrors`、`digitalManipulationErrors`）。 |

### 信頼度、フォレンジック分析、生データの内訳

| フィールド | 型 | 説明 |
| :--- | :--- | :--- |
| `decisionConfidence` | `object` | 有効な各パイプライン（`screenReplay`、`printedCopy`、`portraitSubstitution`、`digitalManipulation`）の較正済み信頼度（`0`～`1`）と、`overall`（最小の信頼度）。 |
| `forensicAnalysis` | `object \| null` | `includeForensicReport: true` の場合に含まれます: `{ summary, suspiciousRegions: [{ region, finding, severity }], visualIndicators: string[], recommendation: "APPROVE" \| "REVIEW" \| "REJECT" }`。要求していない場合や部分的に失敗した場合（`FORENSIC_REPORT_UNAVAILABLE`）は `null` になります。 |
| `rawResponse` | `object` | `POST` のレスポンスで返される、正規化されたパイプラインごとの内訳: `pipeline_results[]`（バージョン付きの `pipeline_name` の値: `screen-replay_2024-09`、`printed-copy_2024-09`、`portrait-substitution_2024-09`、`digital-manipulation_2025-02`、および `liveness_score`、`liveness_probability`、`fraud_probability`、`confidence`、`calibration`、`threshold`、`is_live`、`image_quality_warnings`、`status`）、`charges_count`、`aggregate_liveness_probability`、`aggregate_is_live`、`aggregate_image_quality_warnings`、サンドボックスモードでは `sandbox: true`。 |
| `createdAt` / `updatedAt` | `string` | ISO 8601 形式のタイムスタンプ。 |

## オブジェクトの例

```json
{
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
  "portraitSubstitutionCalibration": "REGULAR",
  "digitalManipulationCalibration": "REGULAR",
  "ignoreDocumentCroppedValidation": false,
  "ignoreColourLessValidation": false,
  "screenReplayScore": 0.9412,
  "screenReplayProbability": 0.9412,
  "screenReplayWarnings": [],
  "screenReplayErrors": [],
  "printedCopyScore": 0.7764,
  "printedCopyProbability": 0.7764,
  "printedCopyWarnings": [],
  "printedCopyErrors": [],
  "portraitSubstitutionScore": 0.9688,
  "portraitSubstitutionProbability": 0.9688,
  "portraitSubstitutionWarnings": [],
  "portraitSubstitutionErrors": [],
  "digitalManipulationScore": 0.9521,
  "digitalManipulationProbability": 0.9521,
  "digitalManipulationWarnings": [],
  "digitalManipulationErrors": [],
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
    "summary": "Document shows natural physical surface texture and intact portrait edges with no screen moire or digital splice artifacts.",
    "suspiciousRegions": [],
    "visualIndicators": [
      "Consistent typography and baseline alignment",
      "Natural polycarbonate specular response"
    ],
    "recommendation": "APPROVE"
  },
  "rawResponse": {
    "pipeline_results": [
      {
        "pipeline_name": "screen-replay_2024-09",
        "liveness_score": 0.9412,
        "liveness_probability": "0.9412",
        "fraud_probability": "0.0588",
        "confidence": 0.9412,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "printed-copy_2024-09",
        "liveness_score": 0.7764,
        "liveness_probability": "0.7764",
        "fraud_probability": "0.2236",
        "confidence": 0.8841,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "portrait-substitution_2024-09",
        "liveness_score": 0.9688,
        "liveness_probability": "0.9688",
        "fraud_probability": "0.0312",
        "confidence": 0.9688,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "digital-manipulation_2025-02",
        "liveness_score": 0.9521,
        "liveness_probability": "0.9521",
        "fraud_probability": "0.0479",
        "confidence": 0.9521,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      }
    ],
    "charges_count": 4,
    "aggregate_liveness_probability": "0.7764",
    "aggregate_is_live": true,
    "aggregate_image_quality_warnings": []
  },
  "createdAt": "2026-12-08T17:30:00.000Z",
  "updatedAt": "2026-12-08T17:30:00.000Z"
}
```
