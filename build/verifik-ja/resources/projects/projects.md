# プロジェクト

> プロジェクトは Verifik システムの基盤であり、貴社に関する重要な情報がすべて含まれています

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/projects/projects/
### 概要

プロジェクトは Verifik システムの基盤であり、すべての検証サービスで使用される、貴社または組織に関する重要な情報がすべて含まれています。Verifik のサービスを利用する際に、ブランドが正しく適法に表示されるようにする会社プロフィールと考えてください。

### プロジェクトの仕組み

各プロジェクトは、貴社のアイデンティティ、ブランディング、法的情報をまとめる入れ物の役割を果たします。ユーザーが検証プロセスを進める際、Verifik はプロジェクトの設定を使用して、ブランドの表示、連絡の送信、法的要件の遵守を行います。

### プロジェクトに保存される内容

プロジェクトは、ユーザーにブランドがどのように表示されるかをあらゆる面から定義する、包括的な会社プロフィールです。

#### 企業情報
* 会社名と連絡先情報
* 法的な住所と事業者情報
* サポートと連絡用のメールアドレス
* プライバシーポリシーと利用規約のリンク

#### ブランディングとデザイン
* 会社のロゴとビジュアルアイデンティティ
* ボタン、テキスト、背景の配色
* 独自の画像と配置
* 検証画面の全体的なデザイン

#### 法務とコンプライアンス
* プライバシーポリシーの要件
* 利用規約のリンク
* データ保護責任者の情報
* 規制遵守の設定

### API エンドポイント

#### プロジェクトを作成する
```
POST https://api.verifik.co/v2/projects
```

#### すべてのプロジェクトを一覧表示する
```
GET https://api.verifik.co/v2/projects
```

#### プロジェクトを取得する
```
GET https://api.verifik.co/v2/projects/{projectId}
```

#### プロジェクトを更新する
```
PUT https://api.verifik.co/v2/projects/{projectId}
```

### プロジェクトオブジェクトの構造

```json
{
  "id": "proj_123456789",
  "name": "My Company",
  "description": "Company verification project",
  "logo": "https://example.com/logo.png",
  "primaryColor": "#0066CC",
  "secondaryColor": "#FFFFFF",
  "contactEmail": "support@mycompany.com",
  "privacyPolicyUrl": "https://mycompany.com/privacy",
  "termsOfServiceUrl": "https://mycompany.com/terms",
  "dataProtectionOfficer": {
    "name": "John Doe",
    "email": "dpo@mycompany.com",
    "address": "123 Main St, City, State"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### ユースケース

- **ブランドの一貫性**: すべての検証フローでブランドが正しく表示されるようにします
- **法令遵守**: データ保護に関する規制要件を満たします
- **ユーザー体験**: ブランドを反映したスムーズな体験をユーザーに提供します
- **マルチテナント対応**: 事業部門ごとに複数のプロジェクトを管理できます
