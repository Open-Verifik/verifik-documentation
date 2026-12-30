# Project オブジェクト

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/projects/the-project-object/
### 概要

Project オブジェクトは、Verifik アカウント内のプロジェクトを表します。プロジェクトには、Verifik が提供する認証・検証サービスを利用する会社または団体に関するすべての情報が保存されます。これは、Verifik のサービスを利用する際にブランドが正しく表示されるようにするためです。

### 属性

#### `name`
**型:** String
**必須:** はい

プロジェクト名。

#### `allowedCountries`
**型:** String の配列
**必須:** はい

登録を許可する国（地域の許可リスト）。具体的な国名（例: `"Colombia"`、`"United States"`）を指定するか、すべての国を許可する場合は `"All"` を使用します。受け付ける書類の種類は自動設定**されません**。プロジェクトフローの書類ステップで国ごとに設定します。

#### `contactEmail`
**型:** String
**必須:** はい

プロジェクト所有者の主なメールアドレス。

#### `privacyUrl`
**型:** String
**必須:** はい

プライバシーポリシーへのリンク。

#### `termsAndConditionsUrl`
**型:** String
**必須:** はい

利用規約へのリンク。

#### `client`
**型:** string（参照 ID）
**必須:** はい

このプロジェクトを所有するクライアントへの参照。

#### `status`
**型:** String
**必須:** いいえ

プロジェクトのステータス。指定可能な値:
* `active` - プロジェクトは有効
* `inactive` - プロジェクトは無効
* `pending` - プロジェクトは承認待ち

#### `branding`
**型:** Object
**必須:** いいえ

プロジェクトのブランディング情報:
* `logo` - プロジェクトロゴの URL
* `primaryColor` - ブランドのメインカラー
* `secondaryColor` - ブランドのサブカラー
* `customDomain` - プロジェクトのカスタムドメイン

#### `settings`
**型:** Object
**必須:** いいえ

プロジェクト固有の設定（一部のドキュメント例に残る旧形式のネストされたオブジェクト）:
* `timezone` - プロジェクトのタイムゾーン
* `webhookUrl` - 通知用のデフォルト Webhook URL

#### `defaultLanguage`
**型:** String
**必須:** いいえ

リクエストに `language` がなく、ユーザーがブラウザに別の設定を保存していない場合に、SmartEnroll / SmartAccess の画面と OTP メールで使われるデフォルト言語です。主な値: `en`、`es`、`br`、`fr`、`ja`、`kr`、`cn`。デフォルト: `"en"`。登録者はフロー内の言語選択で変更でき、その場合 SDK は OTP リクエストにその `language` を送信します。

#### `createdAt`
**型:** Date
**必須:** はい

プロジェクトの作成日時。

#### `updatedAt`
**型:** Date
**必須:** はい

プロジェクトの最終更新日時。

### 許可された国

すべての国からの登録を許可するには `"All"` を使用します。よく使われる国は次のとおりです。

| 国 | 国 | 国 |
|---------|---------|---------|
| "Argentina" | "Germany" | "Portugal" |
| "Australia" | "Guatemala" | "Puerto Rico" |
| "Austria" | "Honduras" | "Russia" |
| "Belgium" | "Ireland" | "Spain" |
| "Brazil" | "Italy" | "Sweden" |
| "Canada" | "Mexico" | "Switzerland" |
| "Chile" | "Netherlands" | "Trinidad and Tobago" |
| "Colombia" | "Nicaragua" | "United Kingdom" |
| "Costa Rica" | "Norway" | "United States" |
| "Ecuador" | "Panama" | "Uruguay" |
| "El Salvador" | "Paraguay" | "Venezuela" |
| "France" | "Peru" | "Vietnam" |
| "Yemen" | "Uzbekistan" | |

### オブジェクトの例

```json
{
  "_id": "project_123456789",
  "name": "Example Project",
  "allowedCountries": ["Colombia", "United States"],
  "defaultLanguage": "en",
  "contactEmail": "test@verifik.co",
  "privacyUrl": "https://example.com/privacy",
  "termsAndConditionsUrl": "https://example.com/terms",
  "client": "client_123456789",
  "status": "active",
  "branding": {
    "logo": "https://example.com/logo.png",
    "primaryColor": "#007bff",
    "secondaryColor": "#6c757d",
    "customDomain": "auth.example.com"
  },
  "settings": {
    "timezone": "UTC",
    "webhookUrl": "https://example.com/webhook"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```
