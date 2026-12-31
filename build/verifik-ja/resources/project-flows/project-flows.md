# プロジェクトフロー

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/project-flows/project-flows/
### 概要

プロジェクトフローは、ユーザーがシステムでどのように本人確認を行うかを定義する設計図です。検証の際にどのステップに従い、どの情報を収集し、どの程度厳格に確認するかを Verifik に正確に伝える取扱説明書と考えてください。

### プロジェクトフローの仕組み

各プロジェクトフローは、ユーザー検証の全行程を定義する設定テンプレートです。誰かがシステムを利用しようとすると、Verifik はプロジェクトフローに沿って順に処理し、セキュリティとコンプライアンスの要件を満たしていることを確認します。

現在、プロジェクトフローは次の種類に対応しています。

* **onboarding** - 新規ユーザーの登録とアカウント作成
* **login** - 既存ユーザーがシステムにアクセスするためのもの

### プロジェクトフローで設定する内容

プロジェクトフローは、検証プロセスのあらゆる側面を定義する包括的な設定システムです。

#### ユーザー体験
* どのフォームをどの順序で表示するか
* どの情報が必須で、どの情報が任意か
* ユーザーが書類を提出する方法
* 署名が必要かどうか

#### セキュリティ設定
* 誰がシステムにアクセスできるか（許可リスト／拒否リスト）
* 本人確認をどの程度厳格に行うか
* どのセキュリティチェックを行うか
* 不審な行動にどう対応するか

#### 連携オプション
* どのデータベースと照合するか
* どの外部サービスを使用するか
* 検証の失敗にどう対応するか
* 独自のビジネスロジックとルール

### API エンドポイント

#### プロジェクトフローを作成する
```
POST https://api.verifik.co/v2/project-flows
```

#### すべてのプロジェクトフローを一覧表示する
```
GET https://api.verifik.co/v2/project-flows
```

#### プロジェクトフローを取得する
```
GET https://api.verifik.co/v2/project-flows/{flowId}
```

#### プロジェクトフローを更新する
```
PUT https://api.verifik.co/v2/project-flows/{flowId}
```

### プロジェクトフローオブジェクトの構造

```json
{
  "id": "flow_123456789",
  "name": "Standard Onboarding Flow",
  "type": "onboarding",
  "projectId": "proj_123456789",
  "steps": [
    {
      "type": "form",
      "name": "personal_info",
      "required": true,
      "fields": ["firstName", "lastName", "email", "phone"]
    },
    {
      "type": "document_verification",
      "name": "id_verification",
      "required": true,
      "documentTypes": ["passport", "drivers_license"]
    },
    {
      "type": "biometric_verification",
      "name": "selfie_verification",
      "required": true,
      "livenessDetection": true
    }
  ],
  "securitySettings": {
    "whitelistEnabled": false,
    "blacklistEnabled": true,
    "strictMode": true
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### ユースケース

- **オンボーディングのカスタマイズ**: 新規ユーザー向けの検証ステップを個別に定義します
- **コンプライアンス要件**: 本人確認に関する規制要件を満たします
- **リスク管理**: ユーザーの種類に応じて異なるセキュリティレベルを設定します
- **連携の柔軟性**: さまざまなビジネスニーズに合わせて検証フローをカスタマイズします
