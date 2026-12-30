# アプリ登録

> ユーザーの登録セッションとオンボーディングフローを管理します

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/app-registrations/app-registrations/
### 概要

アプリ登録（App Registrations）は、プロジェクトフローで設定した**オンボーディングと確認のプロセス**をユーザーが進めるための、Verifik システム内の個々のユーザーセッションです。新規ユーザー登録システムにおける実際のユーザージャーニーと考えてください。

### アプリ登録の仕組み

各アプリ登録は、1 人のユーザーが設定済みのプロジェクトフローで**アカウントを作成し、本人確認を行う**試みを表します。誰かが**初めてシステムに登録**しようとすると、Verifik がアプリ登録を作成し、確認ステップの進捗を追跡します。

現在、アプリ登録は次の用途向けに設計されています。

* **onboarding** - 新規ユーザーの登録とアカウント作成

### アプリ登録で追跡する内容

アプリ登録は、新規ユーザーの確認プロセスを包括的に追跡します。

#### ユーザーの進行状況:
* 登録フォームの入力完了
* 書類確認のステータス（ID、パスポート、免許証）
* 生体確認の結果（自撮り + ライブネス）
* 基本情報の収集状況
* カスタムフォームと署名
* 犯罪歴確認の結果

#### セキュリティ監視:
* 危険信号とセキュリティ上の懸念
* 失敗した検証の試行
* アクセス制御と試行の追跡
* 不正の検知と防止

### API エンドポイント

#### アプリ登録の作成
```
POST https://api.verifik.co/v2/app-registrations
```

#### すべてのアプリ登録の一覧
```
GET https://api.verifik.co/v2/app-registrations
```

#### アプリ登録の取得
```
GET https://api.verifik.co/v2/app-registrations/{id}
```

#### アプリ登録のステータスを同期
```
PUT https://api.verifik.co/v2/app-registrations/{id}/sync
```

#### アプリ登録リンクの再送信
```
POST https://api.verifik.co/v2/app-registrations/{id}/resend-link
```

ユーザーがフローの途中で離脱した場合に、新しい SmartEnroll のホスト型 URL を発行するために使用します。[未完了の登録を再開する](/verifik-ja/smartenroll/resume)をご覧ください。

### アプリ登録オブジェクトの構造

```json
{
  "id": "reg_123456789",
  "userId": "user_123456789",
  "projectId": "proj_123456789",
  "flowId": "flow_123456789",
  "status": "completed",
  "steps": [
    {
      "type": "personal_info",
      "status": "completed",
      "timestamp": "2024-01-15T10:30:00Z"
    },
    {
      "type": "document_verification",
      "status": "completed",
      "timestamp": "2024-01-15T10:32:00Z"
    },
    {
      "type": "biometric_verification",
      "status": "completed",
      "timestamp": "2024-01-15T10:35:00Z"
    }
  ],
  "verificationResults": {
    "documentVerification": "passed",
    "biometricVerification": "passed",
    "livenessDetection": "passed"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "completedAt": "2024-01-15T10:35:00Z"
}
```

### ユースケース

- **ユーザーのオンボーディング**: 新規ユーザーの登録と確認を完了
- **本人確認**: 複数の方法でユーザーの本人確認を実施
- **コンプライアンス**: ユーザー確認に関する規制要件に対応
- **不正防止**: 不正な登録を検知・防止
