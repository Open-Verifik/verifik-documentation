# レポートテンプレートを作成する

> ブランディング、レイアウトセクション、テーマ設定、PDF 設定を備えたカスタム Smart Report テンプレートを作成します
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/create-a-report-template/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates`

Smart-Agent プロキシ（https://ai.verifik.co）も同じ /v2/... パスを公開しており、お客様自身の Authorization: Bearer  ヘッダーが必要です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | テンプレートの表示名。最大 150 文字。 Example: `Colombia Driver Onboarding Report`. |
| `description` | `string` | No | — | テンプレートの人間可読な説明。最大 500 文字。 Example: `Themed driver verification report for fleet onboarding`. |
| `batchConfiguration` | `string` | No | — | 関連付ける SmartBatch 設定の ObjectId。 |
| `country` | `string` | No | — | 国の識別子またはラベル。最大 60 文字。 Example: `CO`. |
| `category` | `string` | No | — | 検証ドメイン: "citizen"、"company"、または "vehicle"。 |
| `isActive` | `boolean` | No | — | テンプレートを有効にするかどうか。デフォルトは true です。 |
| `logo` | `string` | No | — | ブランドロゴの URL または base64 データ URI。 |
| `primaryColor` | `string` | No | — | メインブランドアクセントの 16 進カラーコード。デフォルトは "#4F46E5" です。 |
| `identityColor` | `string` | No | — | セカンダリ/アイデンティティアクセントの 16 進カラーコード。デフォルトは "#000000" です。 Example: `#111827`. |
| `pageBackgroundColor` | `string` | No | — | ページ背景の 16 進カラーコード。デフォルトは "#ffffff" です。 |
| `header` | `object` | No | — | カスタムヘッダーのレイアウトおよびコンテンツ設定。 |
| `footer` | `object` | No | — | カスタムフッターのレイアウトおよびコンテンツ設定。 |
| `legend` | `string` | No | — | フッターの凡例またはコンプライアンス注記テキスト。最大 2000 文字。 |
| `legendPosition` | `string` | No | — | 凡例の配置: "left"、"center"、または "right"。 |
| `termsAndConditions` | `string` | No | — | 法的利用規約テキスト。最大 4000 文字。 |
| `termsPosition` | `string` | No | — | 利用規約の配置: "left"、"center"、または "right"。 |
| `sections` | `object[]` | No | — | コンテンツブロックとデータバインディングを定義する ReportSection オブジェクトの順序付き配列（ReportSection のプロパティ を参照）。 |
| `pageSize` | `string` | No | — | PDF 用紙サイズ: "A4"、"Letter"、または "Legal"。デフォルトは "A4" です。 |
| `layoutVersion` | `integer` | No | — | レイアウトレンダラーバージョン: 1 または 2。 |
| `orientation` | `string` | No | — | ページの向き: "portrait" または "landscape"。デフォルトは "portrait" です。 |
| `margins` | `object` | No | — | 余白オブジェクト ` { "top": 40, "right": 40, "bottom": 40, "left": 40 } 。デフォルトは四辺すべて 40` です。 |
| `pdfEngine` | `string` | No | — | PDF レンダリングエンジン: "puppeteer" または "pdfkit"。デフォルトは "puppeteer" です。 |
| `showPageNumbers` | `boolean` | No | — | レンダリングされた PDF にページ番号を表示します。 Example: `true`. |
| `pageNumberPosition` | `string` | No | — | ページ番号の位置: "top-left"、"top-center"、"top-right"、"bottom-left"、"bottom-center"、または "bottom-right"。 |
| `pageNumberDivider` | `boolean / string` | No | — | ページ番号の区切り線設定。 |
| `watermark` | `object` | No | — | 透かしオーバーレイの設定。 |
| `security` | `object` | No | — | PDF 暗号化設定 ` { "enabled": true, "password": "..." } `。 |
| `signature` | `object` | No | — | 署名ブロックの設定。 |
| `logoSettings` | `object` | No | — | ロゴのサイズおよび配置設定。 |
| `sheetImages` | `object[]` | No | — | 埋め込みテンプレート画像アセット。最大 12 件。 |
| `customFonts` | `object[]` | No | — | カスタムフォント定義（Google Fonts、外部 URL、またはアップロード済みファイル）。最大 6 件。 |
| `headerLogos` | `object[]` | No | — | ヘッダーに表示する追加ロゴ。最大 16 件。 |
| `bodyTopPadding` | `number` | No | — | ドキュメント本文の上部パディング（0〜600）。 |
| `sampleData` | `object` | No | — | プレビューやサンプルダウンロードのフォールバックデータセットとして使用されるサンプル検証ペイロード（inputData、results、batchName、rowIndex）。 |
| `endpointDesign` | `object` | No | — | エンドポイント固有のプレゼンテーションメタデータ。 |
| `reportTheme` | `string / object` | No | — | テーマプリセット ID（"premium_dark"、"light_cards"、"editorial"、"dashboard"）または完全なテーマ設定オブジェクト（テーマ設定 を参照）。 |

### Example Request Body

```json
{
  "name": "Colombia Driver Onboarding Report",
  "description": "Themed driver verification report for fleet onboarding",
  "country": "CO",
  "category": "citizen",
  "isActive": true,
  "pageSize": "A4",
  "layoutVersion": 2,
  "orientation": "portrait",
  "margins": {
    "top": 40,
    "right": 40,
    "bottom": 40,
    "left": 40
  },
  "pdfEngine": "puppeteer",
  "primaryColor": "#4F46E5",
  "identityColor": "#111827",
  "pageBackgroundColor": "#ffffff",
  "showPageNumbers": true,
  "pageNumberPosition": "bottom-right",
  "reportTheme": {
    "id": "light_cards",
    "scoreEnabled": true,
    "scoreProfile": "cabify_driver",
    "scoreScale": "percent",
    "locale": "en",
    "showVerifiedBadge": true
  },
  "sections": [
    {
      "id": "sec-header",
      "type": "header",
      "order": 0,
      "label": "Driver Verification Report"
    },
    {
      "id": "sec-score",
      "type": "scoreGauge",
      "order": 1,
      "label": "Verification Score"
    },
    {
      "id": "sec-subject",
      "type": "keyValueGrid",
      "order": 2,
      "label": "Subject Details",
      "dataPath": "inputData",
      "columnsPerRow": 2
    }
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report",
    "description": "Themed driver verification report for fleet onboarding",
    "country": "CO",
    "category": "citizen",
    "isActive": true,
    "pageSize": "A4",
    "layoutVersion": 2,
    "orientation": "portrait",
    "margins": {
      "top": 40,
      "right": 40,
      "bottom": 40,
      "left": 40
    },
    "pdfEngine": "puppeteer",
    "primaryColor": "#4F46E5",
    "identityColor": "#111827",
    "pageBackgroundColor": "#ffffff",
    "showPageNumbers": true,
    "pageNumberPosition": "bottom-right",
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent",
      "locale": "en",
      "showVerifiedBadge": true
    },
    "sections": [
      {
        "id": "sec-header",
        "type": "header",
        "order": 0,
        "label": "Driver Verification Report"
      },
      {
        "id": "sec-score",
        "type": "scoreGauge",
        "order": 1,
        "label": "Verification Score"
      },
      {
        "id": "sec-subject",
        "type": "keyValueGrid",
        "order": 2,
        "label": "Subject Details",
        "dataPath": "inputData",
        "columnsPerRow": 2
      }
    ],
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:32:00.000Z"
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

#### 409

```json
{
  "message": "\"name\" is required",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "Validation failed",
  "code": "UnprocessableEntity"
}
```

認証済みクライアントが所有するカスタム Smart Report テンプレートを作成します。必須項目は `name` のみです。すべてのブランディング、レイアウト `sections`、`reportTheme`、`sampleData`、および PDF エンジンオプションは任意であり、後から [レポートテンプレートを更新する](/verifik-ja/smart-reports/update-a-report-template) で更新できます。

ヘッドレスおよび AI 駆動のパイプラインでは、[テンプレートレイアウトを生成する](/verifik-ja/smart-reports/generate-template-layout) で生成したレイアウトを永続化したり、[テーマスターター一覧を取得する](/verifik-ja/smart-reports/list-theme-starters) の組み込みスターターを複製してブランド設定を行ったり、コードから `SmartBatch` パイプライン向けの環境別 PDF テンプレートをプロビジョニングしたりするためにこのエンドポイントを使用します。テンプレートを保存すると非同期のサムネイル生成がトリガーされ、作成されたドキュメントを `{ "data": ... }` 内に含めて **HTTP `200`**（`201` ではありません）が返されます。

#### `ReportSection` のプロパティ

`sections` の各要素はレポート内の 1 つのブロックを表します。共通プロパティには `id`、`type`、`order`、`dataPath`、`label`、`staticContent`、`columns`、`columnsPerRow`、`keyOverrides`、`valueRules`、`chartKind`、`style`、`condition`、および `frame` があります。

サポートされる `type` の値：

- **基本レイアウト**: `header`、`text`、`table`、`field`、`image`、`divider`、`spacer`、`shape`
- **構造化ブロック**: `dataTable`、`card`、`badge`、`keyValueGrid`、`repeater`、`reportBlocks`、`themeBlock`
- **テーマ付き検証ブロック**: `coverPage`、`scoreGauge`、`categoryBreakdown`、`checkTable`、`findings`、`sources`、`sourceCards`

#### テーマ設定

`reportTheme` はプリセット文字列（`"premium_dark"`、`"light_cards"`、`"editorial"`、`"dashboard"`）または以下のプロパティを含むオブジェクトを受け付けます：

`{ id, scoreScale, scoreEnabled, scoreProfile, locale, density, eyebrow, coverTitle, headlines, legalNote, showVerifiedBadge, showWeights, showDeductions, showFields, showHowItWorks, blocks, tokens }`

[テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html) でテストしたペイロードを移行する場合は、保存する前にトップレベルのプレビュー用ヘルパー（`scoreScale`、`themeTokens`、`scoreSettings`）を `reportTheme` 内（`reportTheme.scoreScale`、`reportTheme.tokens`、`reportTheme.scoreEnabled`、`reportTheme.scoreProfile`）へ移動してください。

### 注記

- 作成に成功すると HTTP **`200`**（`201` ではありません）が返され、バックグラウンドで非同期のサムネイル生成がトリガーされます。
- [テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html) で使用されるトップレベルのプレビュー用ヘルパー（`scoreScale`、`themeTokens`、`scoreSettings`）は、トップレベルのテンプレートフィールドとしては保存されません。テンプレートを永続化する際は、これらを `reportTheme` 内（`scoreScale`、`tokens`、`scoreEnabled`/`scoreProfile`）に配置してください。
- 返された `_id` を保存しておくと、サンプル PDF のレンダリング、関係者へのプレビュー送信、自動化された `SmartBatch` ジョブへのテンプレート紐付けに使用できます。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [レポートテンプレート一覧を取得する](/verifik-ja/smart-reports/list-report-templates)
- [テンプレートレイアウトを生成する](/verifik-ja/smart-reports/generate-template-layout)
- [テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html)
- [テーマスターター一覧を取得する](/verifik-ja/smart-reports/list-theme-starters)

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates
```

- Body params: `name`, `description`, `batchConfiguration`, `country`, `category`, `isActive`, `logo`, `primaryColor`, `identityColor`, `pageBackgroundColor`, `header`, `footer`, `legend`, `legendPosition`, `termsAndConditions`, `termsPosition`, `sections`, `pageSize`, `layoutVersion`, `orientation`, `margins`, `pdfEngine`, `showPageNumbers`, `pageNumberPosition`, `pageNumberDivider`, `watermark`, `security`, `signature`, `logoSettings`, `sheetImages`, `customFonts`, `headerLogos`, `bodyTopPadding`, `sampleData`, `endpointDesign`, `reportTheme`
