# アプリログインの生体認証を確認

> ユーザーが送信した生体データを処理して本人確認を行い、検証プロセスを完了します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/validate-an-app-login-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/validate`

ユーザーが送信した生体データを処理して本人確認を行い、検証プロセスを完了します

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | 生体認証に使用する、Base64 エンコードされたユーザーの顔画像。 Example: `base64_encoded_image_data`. |

### Example Request Body

```json
{
  "image": "base64_encoded_image_data"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "biometric_validation_123456789",
    "status": "completed",
    "verificationResults": {
      "livenessDetection": "passed",
      "identityMatch": "passed",
      "qualityScore": 0.95,
      "antiSpoofing": "passed"
    },
    "biometricData": {
      "faceImage": "base64_encoded_image",
      "template": "biometric_template_data",
      "quality": "good",
      "livenessScore": 0.95
    },
    "riskScore": 0.05,
    "completedAt": "2024-01-15T10:32:00Z",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 400

```json
{
  "error": "Invalid biometric data",
  "message": "INVALID_BIOMETRIC_DATA"
}
```

#### 400 (Liveness Failed)

```json
{
  "error": "Liveness detection failed",
  "message": "LIVENESS_DETECTION_FAILED"
}
```

#### 400 (Identity Failed)

```json
{
  "error": "Identity verification failed",
  "message": "IDENTITY_VERIFICATION_FAILED"
}
```

### 概要

生体認証（Biometric Validation）は、顔認証とライブネス検知でユーザーの本人確認を処理・検証する、Verifik システム内のインスタンスです。このエンドポイントは、ユーザーが送信した生体データを処理して本人確認を行い、検証プロセスを完了します。通常は、ユーザーがライブネス検知セッションを完了した後に使用します。

### 機能

- **生体確認**: 顔認証とライブネス検知を処理
- **品質評価**: 画像品質と生体テンプレートの品質を分析
- **なりすまし対策**: 偽の生体認証の試みに対する高度なセキュリティ
- **リスクスコア**: 認証判断のためのリスクスコアを算出
- **認証トークン**: アプリケーションにアクセスするための安全なトークンを生成
- **複数のプログラミング言語**: JavaScript、Python、PHP、Swift に対応
- **包括的な結果**: 詳細な確認結果と生体データ
- **セキュリティ機能**: ライブネスセッションの検証と安全なトークン生成

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/biometric-validations/validate
```

- 本文パラメータ: `image`
