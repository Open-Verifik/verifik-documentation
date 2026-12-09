# テンプレート HTML をプレビューする

> データベースに保存したり Chromium を起動したりすることなく、メモリ上で Smart Report テンプレートを HTML にレンダリングします
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/preview-template-html/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/preview-html`

Smart-Agent プロキシ（https://ai.verifik.co）も同じ /v2/... パスを公開しており、お客様自身の Authorization: Bearer ...</head><body>...</body></html>",
    "verificationScore": {
      "profile": "cabify_driver",
      "scale": "percent",
      "score": 92
    }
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

#### 409（unknown_score_profile）

```json
{
  "message": "unknown_score_profile",
  "code": "Conflict"
}
```

#### 409（MissingParameter）

```json
{
  "message": "\"pageSize\" must be one of [A4, Letter, Legal]",
  "code": "MissingParameter"
}
```

任意の Smart Report テンプレート定義を、完全にメモリ上でスタンドアロンの HTML ドキュメントへとレンダリングします。データベースレコードの作成や更新は行われず、プレビューのレンダリング中に Chromium も起動されないため、対話型テンプレートエディタ、CI 検証チェック、および AI デザインループでの応答時間を高速に保てます。

ヘッドレスおよび AI パイプラインでは、[レポートテンプレートを作成する](/verifik-ja/smart-reports/create-a-report-template) や [レポートテンプレートを更新する](/verifik-ja/smart-reports/update-a-report-template) でテンプレートを永続化する前に、`sections`、`reportTheme`、余白、および検証スコア設定（`score`、`scoreProfile`、`scoreScale`）を反復調整するためにこのエンドポイントを使用します。`sampleData` 内に `steps` や `results` を指定せずにテーマ付きまたはスコア付きのテンプレートをレンダリングした場合、プレビューが完全な状態になるようレンダラーが合成ドライバーサンプルデータを自動的に挿入します。

### 注記

- 検証スコアリングが有効な場合（`score: true` または `reportTheme` で有効化）にのみ、`data` に `verificationScore` が含まれます。
- このエンドポイントはデータベース書き込みや Chromium 起動を行わずに完全にメモリ上でレンダリングするため、最終的な PDF 改ページ確認のために [テンプレートサンプルをダウンロードする](/verifik-ja/smart-reports/download-template-sample) を呼び出す前の迅速なレイアウト反復調整に最適です。
- プレビューしたデザインを [レポートテンプレートを作成する](/verifik-ja/smart-reports/create-a-report-template) または [レポートテンプレートを更新する](/verifik-ja/smart-reports/update-a-report-template) で永続化する際は、トップレベルのプレビュー用ヘルパー（`scoreScale`、`themeTokens`、`scoreSettings`）を `reportTheme` 内（`reportTheme.scoreScale`、`reportTheme.tokens`、`reportTheme.scoreEnabled`/`reportTheme.scoreProfile`）に配置してください。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [スコアプロファイル一覧を取得する](/verifik-ja/smart-reports/list-score-profiles)
- [テンプレートレイアウトを生成する](/verifik-ja/smart-reports/generate-template-layout)
- [テンプレートサンプルをダウンロードする](/verifik-ja/smart-reports/download-template-sample)
- [レポートテンプレートを作成する](/verifik-ja/smart-reports/create-a-report-template)

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/preview-html
```

- Body params: `name`, `preview`, `score`, `scoreProfile`, `scoreScale`, `themeTokens`, `scoreSettings`, `sections`, `reportTheme`, `sampleData`, `pageSize`, `orientation`, `margins`
