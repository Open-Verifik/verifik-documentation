# Email Validation オブジェクト

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/the-email-validation-object/
### 概要

Email Validation オブジェクトは、Verifik プロジェクト内のメールアドレス検証プロセスを表します。メール検証リクエストの追跡・管理に必要な情報がすべて含まれています。

### 属性

#### `client`

**型:** string（参照 ID）
**必須:** 任意

このメール検証を所有するクライアントアカウント。認証トークンに基づいて自動的に設定されます。

#### `project`

**型:** string（参照 ID）
**必須:** 任意

このメール検証が実行されるプロジェクト。プロジェクトの作成時に生成される `_id` です。

#### `projectFlow`

**型:** string（参照 ID）
**必須:** 必須

このメール検証が実行されるプロジェクトフロー。プロジェクトフローの作成時に生成される `_id` です。

#### `status`

**型:** String
**必須:** 必須

メール検証プロセスの現在のステータス。次のいずれかです。

* `"new"` - 検証リクエストは作成済みで未処理（デフォルト）
* `"sent"` - ユーザーに確認メールを送信済み
* `"validated"` - メール検証が正常に完了
* `"expired"` - 検証コードの有効期限切れ
* `"failed"` - 検証に失敗したか、拒否された

#### `email`

**型:** String
**必須:** 必須

検証対象のメールアドレス。スペースは自動的に削除され、小文字に変換されます。

#### `type`

**型:** String
**必須:** 必須

実行されるメール検証の種類:

* `"validation"` - 標準のメール検証
* `"login"` - ログイン用のメール検証
* `"onboarding"` - 新規ユーザー登録用のメール検証
* `"oneTimeLink"` - 1 回限りのアクセスリンクによる検証

#### `validationMethod`

**型:** String
**必須:** 必須

メール検証に使用する方法:

* `"verificationCode"` - メールで送信される OTP コード
* `"oneTimeLink"` - メールで送信される 1 回限りのリンク

#### `verificationCode`

**型:** String
**必須:** 任意

メール検証用に生成された OTP コード（`validationMethod` が `"verificationCode"` の場合にのみ含まれます）。

#### `expiresAt`

**型:** Date
**必須:** 任意

検証コードの有効期限の日時。

#### `redirectUrl`

**型:** String
**必須:** 任意

検証成功後のリダイレクト先 URL。

#### `webhookUrl`

**型:** String
**必須:** 任意

検証ステータス通知用の Webhook URL。

#### `identityUrl`

**型:** String
**必須:** 任意

追加の検証ステップで使用する本人確認用の URL。

#### `requires2FA`

**型:** Boolean
**必須:** 任意

二要素認証が必要かどうかを示すフラグ。

#### `ipAddress`

**型:** String
**必須:** 任意

検証を行うユーザーの IP アドレス。

#### `attempts`

**型:** Number
**必須:** 任意

実行された検証の試行回数。

#### `maxAttempts`

**型:** Number
**必須:** 任意

許可される検証の最大試行回数。

#### `createdAt`

**型:** Date
**必須:** 必須

メール検証の作成日時。

#### `updatedAt`

**型:** Date
**必須:** 必須

メール検証の最終更新日時。

#### `validatedAt`

**型:** Date
**必須:** 任意

メール検証が正常に完了した日時。

### オブジェクトの例

```json
{
  "_id": "email_validation_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "status": "validated",
  "email": "user@example.com",
  "type": "validation",
  "validationMethod": "verificationCode",
  "verificationCode": "123456",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "attempts": 1,
  "maxAttempts": 3,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:32:00Z",
  "validatedAt": "2024-01-15T10:32:00Z"
}
```
