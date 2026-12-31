# Document Validation オブジェクト

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/the-document-validation-object/
### 概要

Document Validation オブジェクトは、Verifik プロジェクト内の書類検証プロセスを表します。書類のスキャン、OCR 処理、検証結果など、書類検証リクエストの追跡・管理に必要な情報がすべて含まれています。

### 属性

#### `appRegistration`

型: string（参照 ID）
必須: いいえ

この書類検証に関連付けられた AppRegistration オブジェクトへの参照。

#### `client`

型: string（参照 ID）
必須: いいえ

この書類検証に関連付けられた Client オブジェクトへの参照。

#### `project`

型: string（参照 ID）
必須: いいえ

この書類検証に関連付けられた Project オブジェクトへの参照。

#### `projectFlow`

型: string（参照 ID）
必須: いいえ

この書類検証に関連付けられた ProjectFlow オブジェクトへの参照。

#### `status`

型: String
必須: はい

書類検証プロセスの現在のステータス。次のいずれかです。

* `"new"` - 検証リクエストは作成済みで未処理（デフォルト）
* `"pending"` - 書類を処理中
* `"completed"` - 書類検証が正常に完了
* `"failed"` - 書類検証に失敗
* `"expired"` - 検証セッションの有効期限切れ

#### `documentType`

型: String
必須: はい

検証対象の書類の種類:

* `"id"` - 国民身分証
* `"passport"` - パスポート
* `"driver_license"` - 運転免許証
* `"other"` - その他の種類の書類

#### `country`

型: String
必須: はい

書類が発行された国のコード（例: "US"、"CO"、"MX"）。

#### `documentData`

Type: Object
必須: いいえ

抽出された書類データが含まれます。

* `firstName` - 書類に記載された名
* `lastName` - 書類に記載された姓
* `middleName` - 書類に記載されたミドルネーム
* `documentNumber` - 書類番号
* `birthDate` - 生年月日
* `expirationDate` - 書類の有効期限
* `issueDate` - 書類の発行日
* `gender` - 性別
* `nationality` - 国籍

#### `ocrResults`

Type: Object
必須: いいえ

OCR 処理の結果が含まれます。

* `confidence` - OCR の信頼度スコア
* `rawText` - 抽出された生テキスト
* `fields` - 構造化されたフィールドの抽出結果

#### `validationResults`

Type: Object
必須: いいえ

検証結果が含まれます。

* `documentAuthenticity` - 書類の真正性チェックの結果
* `dataConsistency` - データ整合性チェックの結果
* `livenessDetection` - ライブネス検出の結果
* `antiSpoofing` - なりすまし検知の結果

#### `images`

Type: Object
必須: いいえ

書類画像が含まれます。

* `frontImage` - 表面の画像（base64）
* `backImage` - 裏面の画像（base64）
* `selfieImage` - 比較用の自撮り画像

#### `riskScore`

型: Number
必須: いいえ

検証のリスク評価スコア。

#### `age`

型: String
必須: いいえ

生年月日から算出した年齢。

#### `backUrl`

型: String
必須: いいえ

検証後に戻る先のリダイレクト URL。

#### `frontUrl`

型: String
必須: いいえ

検証後にフロントへリダイレクトする URL。

#### `documentLiveness`

Type: string (reference id) | Object
必須: いいえ

紐付けられた [`DocumentLiveness`](/verifik-ja/resources/the-document-liveness-object) レコードへの参照（または展開された要約オブジェクト）。SmartEnroll のステップ 2（`projectFlow.documents.documentLiveness.enabled`）で自動作成されるか、SmartScan の再実行（`documentValidationId` を指定した `POST /v2/document-liveness`）によって付加されます。`isLive`、`aggregatedScore`、パイプラインごとの確率、`decisionConfidence`、任意の `forensicAnalysis` が含まれます。

#### `manualReviewLog`

Type: Array of Object
必須: いいえ

手動の書類検証と手動の氏名審査（`PUT /v2/document-validations/:id/manual-verification` と `PUT /v2/document-validations/:id/manual-name-review`）の監査履歴。審査者、`namesMatch`、`note`、`reviewedAt` を記録します。

#### `createdAt`

型: Date
必須: はい

書類検証の作成日時。

#### `updatedAt`

型: Date
必須: はい

書類検証の最終更新日時。

#### `completedAt`

型: Date
必須: いいえ

書類検証が正常に完了した日時。

### オブジェクトの例

```json
{
  "_id": "document_validation_123456789",
  "appRegistration": "reg_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "status": "VALIDATED",
  "documentType": "CC",
  "country": "CO",
  "documentData": {
    "firstName": "John",
    "lastName": "Doe",
    "middleName": "Michael",
    "documentNumber": "123456789",
    "birthDate": "1990-01-15",
    "expirationDate": "2030-01-15",
    "issueDate": "2020-01-15",
    "gender": "M",
    "nationality": "CO"
  },
  "ocrResults": {
    "confidence": 0.95,
    "rawText": "REPUBLICA DE COLOMBIA...",
    "fields": {
      "firstName": "John",
      "lastName": "Doe"
    }
  },
  "documentLiveness": {
    "_id": "69001b0d3440483cbaae2d68",
    "isLive": true,
    "aggregatedScore": 0.8921,
    "screenReplayScore": 0.9412
  },
  "manualReviewLog": [],
  "riskScore": 0.05,
  "age": "34",
  "createdAt": "2026-10-30T10:30:00Z",
  "updatedAt": "2026-10-30T10:32:00Z",
  "completedAt": "2026-10-30T10:32:00Z"
}
```

### 機能

- **一意の識別**: 各検証には参照用の一意の ID があります
- **複数の状態**: 検証プロセスのさまざまな状態に対応しています
- **書類の種類**: 身分証、パスポート、運転免許証などに対応しています
- **抽出データ**: 書類から抽出された完全な情報
- **OCR 処理**: 光学文字認識の結果
- **検証結果**: 真正性と整合性の確認
- **画像**: base64 形式の表面、裏面、自撮り画像
- **リスク評価**: 検証のリスクスコア
- **完全なタイムスタンプ**: 作成、更新、完了の記録
- **コンテキスト情報**: クライアント、プロジェクト、プロジェクトフローのデータ
