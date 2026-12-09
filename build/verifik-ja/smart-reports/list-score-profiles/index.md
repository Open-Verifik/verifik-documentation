# スコアプロファイル一覧を取得する

> Smart Report テンプレートおよびプレビューで利用可能な検証スコアプロファイルを一覧取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/list-score-profiles/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/score-profiles`

Smart-Agent プロキシ（https://ai.verifik.co）も同じ /v2/... パスを公開しており、お客様自身の Authorization: Bearer  ヘッダーが必要です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "id": "cabify_driver",
      "name": "Cabify Driver"
    },
    {
      "id": "kyc",
      "name": "KYC"
    },
    {
      "id": "kyb",
      "name": "KYB"
    },
    {
      "id": "fleet",
      "name": "Fleet"
    },
    {
      "id": "vehicle_purchase",
      "name": "Vehicle Purchase"
    },
    {
      "id": "identity_lookup",
      "name": "Identity Lookup"
    },
    {
      "id": "background_check",
      "name": "Background Check"
    },
    {
      "id": "lending",
      "name": "Lending"
    },
    {
      "id": "healthcare_professional",
      "name": "Healthcare Professional"
    },
    {
      "id": "biometrics",
      "name": "Biometrics"
    }
  ]
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

Smart Report テンプレート（`reportTheme.scoreProfile`）に設定できる、または [テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html)（`scoreProfile`）に渡せる、サポート済みのすべての検証スコアプロファイルを一覧取得します。

ヘッドレス設定 UI や AI エージェントのワークフローでは、スコアリングを有効にする前にこのエンドポイントに照会することで、アプリケーションが `scoreProfile` 識別子を動的に検証でき、HTML プレビューやレポートレンダリング時の `409`（`unknown_score_profile`）エラーを回避できます。利用可能なプロファイルは、ドライバー、本人確認、法人、フリート、車両、融資、医療、生体認証のワークフローをカバーしています。

- `cabify_driver`
- `kyc`
- `kyb`
- `fleet`
- `vehicle_purchase`
- `identity_lookup`
- `background_check`
- `lending`
- `healthcare_professional`
- `biometrics`

### 注記

- テンプレートの作成または更新時には返却された `id` 値を `reportTheme.scoreProfile` に指定し、[テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html) では `scoreProfile` として指定してください。
- 認識されない `scoreProfile` を `POST /v2/smart-report-templates/preview-html` に送信すると `409`（`unknown_score_profile`）が返ります。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html)
- [テーマスターター一覧を取得する](/verifik-ja/smart-reports/list-theme-starters)
- [レポートテンプレートを作成する](/verifik-ja/smart-reports/create-a-report-template)

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/score-profiles
```
