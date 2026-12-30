# Biometric Validation オブジェクト

> Biometric Validation オブジェクトは、生体データを用いてユーザーの本人確認を行うプロセスを表します

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/the-biometric-validation-object/
### 概要

Biometric Validation オブジェクトは、Verifik プロジェクト内で生体データを用いてユーザーの本人確認を行うプロセスを表します。顔認識やライブネス検知を含む生体認証リクエストの追跡・管理に必要な情報がすべて含まれています。

### 属性

#### `client`
型: string（参照 ID）
Required: Read-Only

この生体認証検証を所有するクライアントアカウント。認証トークンに基づいて自動的に設定されます。

#### `project`
型: string（参照 ID）
必須: いいえ

この生体認証検証が実行されるプロジェクト。プロジェクトの作成時に生成される `_id` です。

#### `projectFlow`
型: string（参照 ID）
必須: はい

この生体認証検証が実行されるプロジェクトフロー。プロジェクトフローの作成時に生成される `_id` です。

#### `livenessSession`
型: string（参照 ID）
必須: いいえ

この生体認証検証に関連付けられたライブネス検知セッション。ユーザーのライブネス検証プロセスを追跡します。

#### `appRegistration`
型: string（参照 ID）
必須: いいえ

この生体認証検証に紐付けられたアプリ登録レコード。検証を特定のユーザー登録プロセスと結び付けます。

#### `status`
型: String
必須: はい

生体認証検証プロセスの現在のステータス。次のいずれかです。

* `"new"` - 検証リクエストは作成済みで未処理（デフォルト）
* `"pending"` - 検証が進行中
* `"completed"` - 生体認証が正常に完了
* `"failed"` - 生体認証に失敗
* `"expired"` - 検証セッションの有効期限切れ

#### `identifier`
型: String
必須: はい

ユーザーまたはセッションの一意の識別子（例: メールアドレス、電話番号、カスタム ID）。

#### `type`
型: String
必須: はい

実行される生体認証検証の種類:

* `"validation"` - 一般的な生体による本人確認
* `"login"` - ユーザー認証時の生体認証
* `"onboarding"` - ユーザー登録時の生体認証

#### `expiresAt`
型: Date
必須: いいえ

検証セッションの有効期限の日時。

#### `redirectUrl`
型: String
必須: いいえ

検証成功後のリダイレクト先 URL。

#### `webhookUrl`
型: String
必須: いいえ

検証ステータス通知用の Webhook URL。

#### `requires2FA`
Type: Boolean
必須: いいえ

二要素認証が必要かどうかを示すフラグ。

#### `ipAddress`
型: String
必須: いいえ

検証を行うユーザーの IP アドレス。

#### `sendViaEmail`
Type: Boolean
必須: いいえ

検証リンクをメールで送信するためのフラグ。

#### `email`
型: String
必須: いいえ

検証リンクの送信先メールアドレス（sendViaEmail が true の場合は必須）。

#### `language`
型: String
必須: いいえ

メールテンプレートの言語（en/es）。デフォルトは "en" です。

#### `biometricData`
Type: Object
必須: いいえ

生体データと検証結果が含まれます。

* `faceImage` - Base64 でエンコードした顔画像
* `template` - 生体テンプレートデータ
* `quality` - 画像品質スコア
* `livenessScore` - ライブネス検出スコア

#### `verificationResults`
Type: Object
必須: いいえ

検証結果が含まれます。

* `livenessDetection` - ライブネス検出の結果
* `identityMatch` - 本人照合の結果
* `qualityScore` - 総合品質スコア
* `antiSpoofing` - なりすまし検知の結果

#### `riskScore`
型: Number
必須: いいえ

検証のリスク評価スコア。

#### `createdAt`
型: Date
必須: はい

生体認証検証の作成日時。

#### `updatedAt`
型: Date
必須: はい

生体認証検証の最終更新日時。

#### `completedAt`
型: Date
必須: いいえ

生体認証検証が正常に完了した日時。

### オブジェクトの例

```json
{
  "_id": "biometric_validation_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "livenessSession": "liveness_123456789",
  "appRegistration": "reg_123456789",
  "status": "completed",
  "identifier": "user@example.com",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "sendViaEmail": true,
  "email": "user@example.com",
  "language": "en",
  "biometricData": {
    "faceImage": "base64_encoded_image",
    "template": "biometric_template_data",
    "quality": "good",
    "livenessScore": 0.95
  },
  "verificationResults": {
    "livenessDetection": "passed",
    "identityMatch": "passed",
    "qualityScore": 0.95,
    "antiSpoofing": "passed"
  },
  "riskScore": 0.05,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:32:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```
