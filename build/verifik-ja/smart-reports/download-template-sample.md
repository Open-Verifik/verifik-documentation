# テンプレートサンプルをダウンロードする

> サンプルデータまたはカスタム HTML を使用して、Smart Report テンプレートをダウンロード可能なバイナリ PDF ファイルとしてレンダリングします
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/download-template-sample/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/{id}/download-sample`

Smart-Agent プロキシ（https://ai.verifik.co）でも同じ /v2/... パスが公開されており、ご自身の Authorization: Bearer  ヘッダーが必要です。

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
| `sampleData` | `object` | No | — | サンプルペイロード（inputData、results、batchName、rowIndex）。省略した場合は template.sampleData にフォールバックします。 |
| `printHtml` | `string` | No | — | PDF へ直接レンダリングする任意の事前レンダリング済み HTML 文字列。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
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
  "message": "\"sampleData\" must be an object",
  "code": "MissingParameter"
}
```

保存済みの Smart Report テンプレート（`{id}`）をバイナリ PDF ファイルにレンダリングし、HTTP レスポンスで直接ストリーミング配信します（`Content-Type: application/pdf`）。リクエストボディに `sampleData` を指定するか、省略してテンプレートに保存されている `sampleData` にフォールバックするか、事前レンダリング済みの `printHtml` を渡すことができます。

ヘッドレスパイプラインや CI 検証スイートでは、[テンプレートの HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html)で反復調整した後にこのエンドポイントを使用し、本番の `SmartBatch` 実行へ昇格させる前に Chromium または PDFKit による実際の改ページ、カスタムフォント、透かし、ヘッダー／フッター、ページ余白をディスク上で確認できます。最大 `64MB` までの JSON リクエストボディに対応しています。

### 補足

- このエンドポイントからの `200` レスポンスに対して `res.json()` を呼び出さないでください。レスポンスをバイナリバッファ（`arraybuffer` / `bytes` / `io.Copy`）として読み取り、ディスクまたはオブジェクトストレージへ書き込んでください。
- `sampleData` と `printHtml` をどちらも省略した場合（例: `{}` を送信）、テンプレート自体に保存されている `sampleData` が使用されます。
- フル PDF を生成せずにレイアウトをすばやく反復確認するには、[テンプレートの HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html)をご利用ください。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [テンプレートサンプルを送信する](/verifik-ja/smart-reports/send-template-sample)
- [テンプレートの HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html)
- [レポートテンプレートを取得する](/verifik-ja/smart-reports/retrieve-a-report-template)

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/{id}/download-sample
```

- Path params: `id`
- Body params: `sampleData`, `printHtml`
