# レポートテンプレートを更新する

> カスタム Smart Report テンプレートのメタデータ、セクション、テーマ設定、または PDF 設定を更新します
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/update-a-report-template/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-report-templates/{id}`

Smart-Agent プロキシ（https://ai.verifik.co）も同じ /v2/... パスを公開しており、お客様自身の Authorization: Bearer  ヘッダーが必要です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Smart Report テンプレートの ObjectId。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 更新後のテンプレート表示名。最大 150 文字。 Example: `Colombia Driver Onboarding Report v2`. |
| `description` | `string` | No | — | 更新後のテンプレート説明。最大 500 文字。 |
| `batchConfiguration` | `string` | No | — | 関連付ける SmartBatch 設定の ObjectId。 |
| `country` | `string` | No | — | 国の識別子またはラベル。最大 60 文字。 |
| `category` | `string` | No | — | 検証ドメイン: "citizen"、"company"、または "vehicle"。 |
| `isActive` | `boolean` | No | — | テンプレートを有効または無効にします。 Example: `true`. |
| `logo` | `string` | No | — | ブランドロゴの URL または base64 データ URI。 |
| `primaryColor` | `string` | No | — | メインブランドアクセントの 16 進カラーコード。 Example: `#0F766E`. |
| `identityColor` | `string` | No | — | セカンダリ/アイデンティティアクセントの 16 進カラーコード。 |
| `pageBackgroundColor` | `string` | No | — | ページ背景の 16 進カラーコード。 |
| `header` | `object` | No | — | カスタムヘッダーのレイアウトおよびコンテンツ設定。 |
| `footer` | `object` | No | — | カスタムフッターのレイアウトおよびコンテンツ設定。 |
| `legend` | `string` | No | — | フッターの凡例またはコンプライアンス注記テキスト。最大 2000 文字。 |
| `legendPosition` | `string` | No | — | 凡例の配置: "left"、"center"、または "right"。 |
| `termsAndConditions` | `string` | No | — | 法的利用規約テキスト。最大 4000 文字。 |
| `termsPosition` | `string` | No | — | 利用規約の配置: "left"、"center"、または "right"。 |
| `sections` | `object[]` | No | — | ReportSection オブジェクトの配列（id、type、order、dataPath、label、staticContent、columns、columnsPerRow、keyOverrides、valueRules、chartKind、style、condition、frame など）。 |
| `pageSize` | `string` | No | — | PDF 用紙サイズ: "A4"、"Letter"、または "Legal"。 |
| `layoutVersion` | `integer` | No | — | レイアウトレンダラーバージョン: 1 または 2。 |
| `orientation` | `string` | No | — | ページの向き: "portrait" または "landscape"。 |
| `margins` | `object` | No | — | 余白オブジェクト ` { "top": 40, "right": 40, "bottom": 40, "left": 40 } `。 |
| `pdfEngine` | `string` | No | — | PDF レンダリングエンジン: "puppeteer" または "pdfkit"。 |
| `showPageNumbers` | `boolean` | No | — | レンダリングされた PDF にページ番号を表示します。 |
| `pageNumberPosition` | `string` | No | — | ページ番号の位置: "top-left"、"top-center"、"top-right"、"bottom-left"、"bottom-center"、または "bottom-right"。 |
| `pageNumberDivider` | `boolean / string` | No | — | ページ番号の区切り線設定。 |
| `watermark` | `object` | No | — | 透かしオーバーレイの設定。 |
| `security` | `object` | No | — | PDF 保護設定 ` { "enabled": true, "password": "..." } 。"******" を渡すか password` を省略すると、既存の暗号化済みパスワードが保持されます。 |
| `signature` | `object` | No | — | 署名ブロックの設定。 |
| `logoSettings` | `object` | No | — | ロゴのサイズおよび配置設定。 |
| `sheetImages` | `object[]` | No | — | 埋め込みテンプレート画像アセット。最大 12 件。 |
| `customFonts` | `object[]` | No | — | カスタムフォント定義（Google Fonts、外部 URL、またはアップロード済みファイル）。最大 6 件。 |
| `headerLogos` | `object[]` | No | — | ヘッダーに表示する追加ロゴ。最大 16 件。 |
| `bodyTopPadding` | `number` | No | — | ドキュメント本文の上部パディング（0〜600）。 |
| `sampleData` | `object` | No | — | プレビューやサンプルダウンロード用にテンプレートと一緒に保存されるサンプル検証ペイロード。 |
| `endpointDesign` | `object` | No | — | エンドポイント固有のプレゼンテーションメタデータ。 |
| `reportTheme` | `string / object` | No | — | テーマプリセット ID（"premium_dark"、"light_cards"、"editorial"、"dashboard"）または設定オブジェクト（id、scoreScale、scoreEnabled、scoreProfile、locale、density、eyebrow、coverTitle、headlines、legalNote、showVerifiedBadge、showWeights、showDeductions、showFields、showHowItWorks、blocks、tokens）。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Colombia Driver Onboarding Report v2",
  "primaryColor": "#0F766E",
  "isActive": true,
  "security": {
    "enabled": true,
    "password": "******"
  },
  "reportTheme": {
    "id": "light_cards",
    "scoreEnabled": true,
    "scoreProfile": "cabify_driver",
    "scoreScale": "percent",
    "density": "compact"
  }
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report v2",
    "primaryColor": "#0F766E",
    "isActive": true,
    "security": {
      "enabled": true
    },
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent",
      "density": "compact"
    },
    "updatedAt": "2026-09-10T04:10:00.000Z"
  }
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 403

```json
{
  "message": "system_template_readonly",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"pageSize\" must be one of [A4, Letter, Legal]",
  "code": "MissingParameter"
}
```

クライアントアカウントが所有するカスタム Smart Report テンプレートを更新します。更新可能なメタデータ、レイアウト `sections`、`reportTheme`、`sampleData`、または PDF レンダリングオプションの任意のサブセットを送信してください。ペイロードから省略されたフィールドは既存の値が維持されます。

ヘッドレスおよび AI パイプラインでは、[テンプレートレイアウトを生成する](/verifik-ja/smart-reports/generate-template-layout) で生成したレイアウトの反復調整、ブランドアセット（`logo`、`primaryColor`、`customFonts`）の更新、`SmartBatch` バインディングの更新、または `isActive` の切り替えにこのエンドポイントを使用します。組み込みの `"System"` テンプレートは読み取り専用であり、対象として指定すると `403`（`system_template_readonly`）が返されます。

### 注記

- `security.password: "******"` を渡すか `password` を省略すると、上書きする代わりにテンプレートの既存の暗号化済みパスワードが保持されます。
- 組み込みの `"System"` テンプレートは更新できません（`403` `system_template_readonly`）。システムスターターをカスタマイズする場合は、[レポートテンプレートを作成する](/verifik-ja/smart-reports/create-a-report-template) を使用してカスタムコピーを作成してください。
- 変更を保存する際は、プレビュー用ヘルパー（`scoreScale`、`themeTokens`、`scoreSettings`）を `reportTheme` 配下（`scoreScale`、`tokens`、`scoreEnabled`/`scoreProfile`）に格納してください。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [レポートテンプレートを取得する](/verifik-ja/smart-reports/retrieve-a-report-template)
- [テンプレートレイアウトを生成する](/verifik-ja/smart-reports/generate-template-layout)
- [テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html)
- [レポートテンプレートを削除する](/verifik-ja/smart-reports/delete-a-report-template)

プレーンテキスト Markdown リファレンス

### Endpoint

```
PUT https://api.verifik.co/v2/smart-report-templates/{id}
```

- Path params: `id`
- Body params: `name`, `description`, `batchConfiguration`, `country`, `category`, `isActive`, `logo`, `primaryColor`, `identityColor`, `pageBackgroundColor`, `header`, `footer`, `legend`, `legendPosition`, `termsAndConditions`, `termsPosition`, `sections`, `pageSize`, `layoutVersion`, `orientation`, `margins`, `pdfEngine`, `showPageNumbers`, `pageNumberPosition`, `pageNumberDivider`, `watermark`, `security`, `signature`, `logoSettings`, `sheetImages`, `customFonts`, `headerLogos`, `bodyTopPadding`, `sampleData`, `endpointDesign`, `reportTheme`
