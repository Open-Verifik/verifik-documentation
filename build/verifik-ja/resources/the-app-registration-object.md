# App Registration オブジェクト

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/the-app-registration-object/
### 概要

App Registration オブジェクトは、Verifik プロジェクト内のユーザー登録プロセスを表します。ユーザーの登録リクエストと関連する検証プロセスの追跡・管理に必要な情報がすべて含まれています。

### 属性

#### `client`
**型:** string（参照 ID）
**必須:** はい

この登録に関連付けられたクライアント。

#### `project`
**型:** string（参照 ID）
**必須:** はい

この登録が属するプロジェクト。

#### `projectFlow`
**型:** string（参照 ID）
**必須:** はい

この登録に使用される特定のフロー設定。

#### `smartLink`
**型:** String
**必須:** いいえ

登録が **OneTimeLink**（`link.verifik.co`）経由で作成された場合の、その参照です。ホスト型 SmartEnroll の再開 URL では**ありません**。未完了の `/verify/{projectId}` セッションを再開するには、[アプリ登録リンクの再送信](/verifik-ja/resources/app-registrations/resend-an-app-registration-link)を呼び出してください。

#### `status`
**型:** String
**必須:** はい

登録プロセスの現在のステータス。次のいずれかです。
* `STARTED` - 登録リクエストが作成されたが、まだ処理されていない
* `ONGOING` - 登録が進行中
* `COMPLETED` - 登録が正常に完了
* `COMPLETED_WITHOUT_KYC` - KYC 検証なしで登録が完了
* `FAILED` - 登録に失敗
* `NEEDS_MANUAL_VERIFICATION` - 登録の手動確認が必要
* `EXPIRED` - 登録セッションの有効期限切れ

#### `email`
**型:** String
**必須:** いいえ

登録するユーザーのメールアドレス。`email` または `phone` のいずれかが必須です。

#### `phone`
**型:** String
**必須:** いいえ

登録するユーザーの電話番号。`email` または `phone` のいずれかが必須です。

#### `countryCode`
**型:** String
**必須:** いいえ

電話番号の国番号。`phone` を指定する場合は必須です。形式: `+123`

#### `fullName`
**型:** String
**必須:** いいえ

登録する人物の氏名。代わりに `firstName` と `lastName` を使用することもできます。

#### `firstName`
**型:** String
**必須:** いいえ

登録する人の名。

#### `lastName`
**型:** String
**必須:** いいえ

登録する人の姓。

#### `language`
**型:** String
**必須:** いいえ

この登録の OTP および関連メールに使用される言語（一般的な値: `en`、`es`。バックエンドは `fr`、`br`、`ja` などにも対応）。ホスト型 SmartEnroll SDK は、登録者が使用中の UI 言語からこの値を設定します。プロジェクトフローのメールテンプレートエディターで言語タブを編集しても、その言語の文面が保存されるだけで、送信される言語は変わりません。デフォルト: `"en"`。

#### `currentStep`
**型:** String
**必須:** はい

登録プロセスの現在のステップ。

#### `informationValidation`
**型:** string（参照 ID）
**必須:** いいえ

基本情報を収集した場合の Information Validation オブジェクトへの参照。

#### `emailValidation`
**型:** string（参照 ID）
**必須:** いいえ

メール検証を実施した場合の Email Validation オブジェクトへの参照。

#### `phoneValidation`
**型:** string（参照 ID）
**必須:** いいえ

電話番号検証を実施した場合の Phone Validation オブジェクトへの参照。

#### `biometricValidation`
**型:** string（参照 ID）
**必須:** いいえ

生体認証検証を実施した場合の Biometric Validation オブジェクトへの参照。

#### `documentValidation`
**型:** string（参照 ID）
**必須:** いいえ

書類検証を実施した場合の Document Validation オブジェクトへの参照。

#### `person`
**型:** string（参照 ID）
**必須:** いいえ

生体認証検証中に作成された Person オブジェクトへの参照。

#### `assignedCollection`
**型:** string（参照 ID）
**必須:** いいえ

生体データの保存先として割り当てられた Collection への参照。

#### `zelfKey`
**型:** Object または null
**必須:** いいえ

`ProjectFlow` で統合版の **HumanID (`humanAuthn`)** が有効な場合に設定されます。生成された HumanID クレデンシャルのメタデータ（`enabled`、`mode`、`outputFormat`、`storageProvider` `"ipfs" | "cloud" | "none"`、証明 URI／QR 参照）が含まれます。`onboarding_app_registration_completed` Webhook のペイロードにも含まれます。

#### `manualReviewLog`
**型:** Object の配列
**必須:** いいえ

担当者による手動検証の判断と `adminOverride` によるステータス変更を記録した、変更不可の監査証跡（審査者 ID、変更前のステータス、新しいステータス、理由／メモ、タイムスタンプ）。

#### `createdAt`
**型:** Date
**必須:** はい

アプリ登録の作成日時。

#### `updatedAt`
**型:** Date
**必須:** はい

アプリ登録の最終更新日時。

### オブジェクトの例

```json
{
  "_id": "app_registration_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "smartLink": "smart_link_123456789",
  "status": "COMPLETED",
  "email": "user@example.com",
  "phone": "1234567890",
  "countryCode": "+1",
  "fullName": "John Doe",
  "language": "en",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "emailValidation": "email_validation_123456789",
  "phoneValidation": "phone_validation_123456789",
  "biometricValidation": "biometric_validation_123456789",
  "documentValidation": "document_validation_123456789",
  "zelfKey": {
    "enabled": true,
    "mode": "human_id",
    "outputFormat": "qr_code",
    "storageProvider": "cloud"
  },
  "manualReviewLog": [],
  "ipAddress": "192.168.1.1",
  "userAgent": "Mozilla/5.0...",
  "expiresAt": "2024-01-15T11:30:00Z",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:32:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```
