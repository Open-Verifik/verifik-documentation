# 書類検証

> ユーザーの身分証を処理・検証する中核的な検証システム

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/document-validations/
### 概要

書類検証は、アプリ登録中にユーザーの身分証を処理・検証する、Verifik の中核的な検証システムです。書類が本物で読み取り可能であり、ユーザーが申告した身元と一致することを確かめる品質管理の仕組みと考えてください。

### 書類検証の仕組み

各書類検証は、ユーザーが提出した身分証を処理する 1 回の検証セッションを表します。身分証、パスポート、免許証がアップロードまたはスキャンされると、Verifik は書類検証を作成し、書類の分析、情報の抽出、真正性の確認を行います。

現在、書類検証は次の種類に対応しています。

* **validation** - 標準の書類検証プロセス
* **login** - ログインフロー用の書類検証
* **signup** - 新規ユーザー登録用の書類検証
* **ocr** - 光学文字認識による処理
* **demo** - デモとテスト用

### 書類検証で追跡する内容

書類検証は、身分証のあらゆる側面を処理する包括的な検証システムです。

#### 書類情報

* 書類の種類とカテゴリ（身分証、パスポート、免許証）
* 書類番号と識別情報
* 国と国籍の確認
* 年齢と性別の情報の抽出

#### 検証プロセス

* 入力方法（カメラ、ファイルアップロード、または未設定）
* 書類の品質と読みやすさの評価
* OCR によるテキストの抽出と検証
* セキュリティ機能の確認

#### 検証結果

* 書類の真正性の確認
* 情報の正確性の検証
* セキュリティ機能の検出
* リスク評価とスコアリング

### API エンドポイント

#### 書類検証を作成する

`POST https://api.verifik.co/v2/document-validations`

#### すべての書類検証を一覧表示する

`GET https://api.verifik.co/v2/document-validations`

#### 書類検証を取得する

`GET https://api.verifik.co/v2/document-validations/{validationId}`

#### 書類検証を更新する

`PUT https://api.verifik.co/v2/document-validations/{validationId}`

#### 書類検証を削除する

`DELETE https://api.verifik.co/v2/document-validations/{validationId}`

### Document Validation オブジェクトの構造

```json
{
  "id": "validation_123456789",
  "documentType": "passport",
  "status": "completed",
  "documentInfo": {
    "documentNumber": "123456789",
    "country": "US",
    "nationality": "American",
    "firstName": "John",
    "lastName": "Doe",
    "dateOfBirth": "1990-01-15",
    "gender": "Male"
  },
  "verificationResults": {
    "authenticity": "passed",
    "quality": "good",
    "ocrAccuracy": 0.98,
    "securityFeatures": "detected"
  },
  "riskScore": 0.15,
  "createdAt": "2024-01-15T10:30:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```

### ユースケース

* 本人確認 - 書類検証によってユーザーの本人確認を行います
* コンプライアンス - 書類検証に関する規制要件を満たします
* 不正防止 - 偽造または改ざんされた書類を検知します
* データ抽出 - 身分証から構造化データを抽出します
}
```

## Use Cases

- **Identity Verification**: Verify user identity through document validation
- **Compliance**: Meet regulatory requirements for document verification
- **Fraud Prevention**: Detect fraudulent or manipulated documents
- **Data Extraction**: Extract structured data from identity documents
