# テンプレートサンプルを送信する

> サンプルの Smart Report PDF をレンダリングし、関係者によるレビュー用に 1 名以上の受信者へメール送信します
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/send-template-sample/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/{id}/send-sample`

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
| `recipients` | `string[]` | Yes | — | 有効な受信者メールアドレスの配列（最小 1 件）。 |
| `sampleData` | `object` | Yes | — | inputData、results、batchName、および rowIndex を含むサンプルペイロード。 |
| `subject` | `string` | No | — | カスタムメール件名。デフォルトはテンプレートの name を使用した ` Sample Report: <name> ` です。 Example: `Sample Report: Colombia Driver Onboarding`. |
| `language` | `string` | No | — | メール文面の言語: "en" または "es"。デフォルトは "es" です。 |
| `printHtml` | `string` | No | — | テンプレートの sections からレンダリングする代わりに PDF へ変換する、任意の事前レンダリング済み HTML ドキュメント。 |
| `pdfBase64` | `string` | No | — | サーバー側での PDF 生成を行わずに直接送信する、任意の base64 エンコード済み PDF 添付ファイル。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "recipients": [
    "compliance@acme.example"
  ],
  "subject": "Sample Report: Colombia Driver Onboarding",
  "language": "en",
  "sampleData": {
    "batchName": "Driver Onboarding Sample",
    "rowIndex": 0,
    "inputData": {
      "documentType": "CC",
      "documentNumber": "1020304050"
    },
    "results": {
      "identity": {
        "fullName": "Mateo Rojas",
        "status": "active"
      }
    }
  }
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "message": "Sample email sent successfully",
  "recipients": [
    "compliance@acme.example"
  ],
  "messageId": "<a1b2c3d4-5678-90ef-1234-567890abcdef@verifik.co>",
  "delivery": {
    "sentAt": "2026-09-10T04:15:22.000Z",
    "recipients": [
      "compliance@acme.example"
    ],
    "subject": "Sample Report: Colombia Driver Onboarding",
    "status": "sent",
    "messageId": "<a1b2c3d4-5678-90ef-1234-567890abcdef@verifik.co>",
    "errorMessage": null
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

#### 404

```json
{
  "message": "Template not found",
  "code": "template_not_found"
}
```

#### 409

```json
{
  "message": "\"recipients\" must contain at least 1 items",
  "code": "MissingParameter"
}
```

保存済みの Smart Report テンプレート（`{id}`）を `sampleData` でレンダリングし、生成された PDF を 1 名以上の `recipients` へ直接メール送信します。任意で `printHtml` を指定して HTML 生成をバイパスしたり、`pdfBase64` を指定して事前レンダリング済みの PDF バッファを添付したりすることもできます。

ヘッドレス CI/CD パイプライン、テンプレート承認ワークフロー、および AI エージェントの自動化では、独自のメール基盤を構築することなくコンプライアンス担当者やプロダクト関係者へフォーマット済みレポートのプレビューを配布するためにこのエンドポイントを使用します。埋め込みフォント、ロゴ、事前レンダリング済み HTML、または base64 PDF に対応するため、最大 `64MB` の JSON リクエストボディを受け付けます。

### 注記

- ペイロードを `{ "data": ... }` でラップする他のテンプレートエンドポイントとは異なり、`send-sample` はトップレベルの `success`、`message`、`recipients`、`messageId`、および `delivery` フィールドを返します。
- `language` を省略した場合、メールのデフォルトは `"es"` になります。英語の関係者向け通知には `"en"` を渡してください。
- レンダリングした PDF をメール送信せずにローカルへ保存する場合は、[テンプレートサンプルをダウンロードする](/verifik-ja/smart-reports/download-template-sample) を使用してください。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [テンプレートサンプルをダウンロードする](/verifik-ja/smart-reports/download-template-sample)
- [テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html)
- [レポートテンプレートを取得する](/verifik-ja/smart-reports/retrieve-a-report-template)

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/{id}/send-sample
```

- Path params: `id`
- Body params: `recipients`, `sampleData`, `subject`, `language`, `printHtml`, `pdfBase64`
