# メール検証

> ユーザーのメールアドレスを処理・検証する中核的な検証システム

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/email-validations/
### 概要

メール検証は、認証や登録の過程でユーザーのメールアドレスを処理・検証する、Verifik の中核的な検証システムです。安全な確認コードでメールの所有権を確認し、ユーザーが本人であることを確かめるセキュリティのチェックポイントと考えてください。

### メール検証の仕組み

各メール検証は、ユーザーが送信したメールアドレスを処理する 1 回の検証セッションを表します。サインアップ、ログイン、アカウント確認の際にメールアドレスが入力されると、Verifik はメール検証を作成し、安全な確認コードを送信してメールの所有権を確認します。

現在、メール検証は次の種類に対応しています。

* **validation** - 標準のメール検証プロセス
* **login** - ユーザー認証のためのメール検証
* **onboarding** - 新規ユーザー登録のためのメール検証
* **oneTimeLink** - 1 回限りのアクセスリンクによる検証

### メール検証で追跡する内容

メール検証は、メール確認のあらゆる側面を処理する包括的な検証システムです。

#### メール情報
* メールアドレスと所有権の確認
* ユーザー名と連絡先情報
* プロジェクトとクライアントの関連付け
* 検証方法とセキュリティ設定

#### 検証プロセス
* ワンタイムパスワード（OTP）の生成と送信
* メールの送信状況と到達確認
* コードの検証と試行回数
* 有効期限とセキュリティの管理

#### セキュリティ機能
* レート制限と不正利用の防止
* 安全なコードの生成と検証
* 配信の追跡と確認
* 不正の検知と防止

### API エンドポイント

#### メール検証を作成する
```http
POST https://api.verifik.co/v2/email-validations
```

#### すべてのメール検証を一覧表示する
```http
GET https://api.verifik.co/v2/email-validations
```

#### メール検証を取得する
```http
GET https://api.verifik.co/v2/email-validations/{validationId}
```

#### メール検証を確認する
```http
POST https://api.verifik.co/v2/email-validations/{validationId}/validate
```

### メール検証オブジェクトの構造

```json
{
  "id": "email_validation_123456789",
  "email": "user@example.com",
  "status": "completed",
  "type": "validation",
  "verificationCode": "123456",
  "attempts": 1,
  "maxAttempts": 3,
  "expiresAt": "2024-01-15T11:30:00Z",
  "deliveryStatus": "delivered",
  "validatedAt": "2024-01-15T10:32:00Z",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### ユースケース

- **ユーザー認証**: 安全なログインのためにメールの所有権を確認します
- **アカウント登録**: 登録時にメールアドレスを確認
- **パスワードの再設定**: パスワード復旧のためにメールの所有権を確認します
- **セキュリティ**: メール検証によってアカウントの安全性を高めます
