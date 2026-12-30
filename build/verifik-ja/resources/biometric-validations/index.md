# 生体認証

> ユーザーの生体データを処理・検証する中核的な検証システム

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/biometric-validations/
### 概要

生体認証検証は、認証や登録の過程でユーザーの生体データを処理・検証する、Verifik の中核的な検証システムです。顔認識とライブネス検知によって、ユーザーが本人であることを確かめるセキュリティのチェックポイントと考えてください。

### 生体認証の仕組み

各生体認証検証は、ユーザーが送信した生体データを処理する 1 回の検証セッションを表します。サインアップ、ログイン、アカウント確認の際にユーザーが自撮りを撮影するか生体データを提供すると、Verifik は生体認証検証を作成してデータを分析し、本人であることを確認します。

現在、生体認証は次の種類に対応しています。

* **validation** - 標準の生体認証プロセス
* **login** - ユーザー認証のための生体認証
* **onboarding** - 新規ユーザー登録のための生体認証
* **liveness** - ライブネス検知となりすまし防止

### 生体認証で追跡する内容

生体認証検証は、生体認証のあらゆる側面を処理する包括的な検証システムです。

#### 生体情報:
* 顔認識と本人照合
* ライブネス検知となりすまし防止
* 品質評価と画像分析
* ユーザーの本人確認

#### 検証プロセス:
* 画像の撮影と処理
* 生体テンプレートの生成
* 本人照合と比較
* ライブネスの検知と検証

#### セキュリティ機能:
* なりすまし防止と不正検知
* 品質の評価と検証
* テンプレートの照合と比較
* リスク評価とスコアリング

### API エンドポイント

#### 生体認証検証を作成する
```http
POST https://api.verifik.co/v2/biometric-validations
```

#### すべての生体認証検証を一覧表示する
```http
GET https://api.verifik.co/v2/biometric-validations
```

#### 生体認証検証を取得する
```http
GET https://api.verifik.co/v2/biometric-validations/{validationId}
```

### 生体認証オブジェクトの構造

```json
{
  "id": "biometric_validation_123456789",
  "userId": "user_123456789",
  "status": "completed",
  "type": "validation",
  "biometricData": {
    "faceImage": "base64_encoded_image",
    "template": "biometric_template_data",
    "quality": "good"
  },
  "verificationResults": {
    "livenessDetection": "passed",
    "identityMatch": "passed",
    "qualityScore": 0.95,
    "antiSpoofing": "passed"
  },
  "riskScore": 0.05,
  "createdAt": "2024-01-15T10:30:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```

### ユースケース

- **ユーザー認証**: 生体認証によって本人確認を行います
- **アカウント登録**: 登録時に本人確認を実施
- **不正防止**: 生体情報によるなりすまし攻撃を検知して防ぎます
- **セキュリティ**: 生体認証によってアカウントの安全性を高めます
