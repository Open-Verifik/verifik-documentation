# Smart Report PDF をダウンロードする

> SmartReport 行のレンダリング済みバイナリ PDF ストリームをダウンロードします。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/download-smart-report-pdf/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports/{id}/download`

このエンドポイントは、お客様自身のクライアント別 Authorization: Bearer  を使用して Smart-Agent プロキシ経由の https://ai.verifik.co/v2/smart-reports/{id}/download からも利用できます。共有 x402 による実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/pdf` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartReport ObjectId。 |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rowIndex` | `number` | No | — | ダウンロードする 0 始まりの行インデックス。dataSnapshot.rowIndex、次いで 0 にフォールバックします。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "rowIndex": 0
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

#### 403

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "template_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "row_not_found",
  "code": "row_not_found"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

`SmartReport` のレンダリング済み PDF ファイルをバイナリストリーム（`Content-Type: application/pdf`）としてダウンロードします。バックエンド、ポータル、または統合システムで、[Smart Report PDF を生成する](/verifik-ja/smart-reports/generate-smart-report-pdf) が返す base64 JSON エンベロープではなく生の PDF バイト列が必要な場合にこのエンドポイントを使用してください。

任意の `rowIndex` クエリパラメータにより、リンクされた `SmartBatch` 内のどの行をレンダリングまたはダウンロードするかを選択できます。`rowIndex` を省略した場合、エンドポイントは `SmartReport` 上の `dataSnapshot.rowIndex` にフォールバックし、さらに `0` にフォールバックします。

#### エラーコード

| ステータス | エラーコード / 種別 | 原因 |
| --- | --- | --- |
| `401` | `Unauthorized` | JWT が欠落または無効です。 |
| `403` | `Forbidden` | 共有 x402 による実行が試行されました。クライアント別 JWT を使用してください。 |
| `404` | `not_found` | レポート ID が存在しないか、別のクライアントに属しています。 |
| `404` | `template_not_found` | リンクされたテンプレートが見つかりませんでした。 |
| `409` | `MissingParameter` | クエリまたはパスパラメータで Joi 検証に失敗しました。 |
| `409` | `row_not_found` | 解決された `rowIndex` がバッチ内に存在しません。 |
| `422` | `UnprocessableEntity` | Mongoose 検証エラーです。 |

### Webhook と MCP 統合

- **Webhook**: `downloadUrl` パス（`/v2/smart-reports/{id}/download`）は、[Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)、[Smart Report を取得する](/verifik-ja/smart-reports/retrieve-a-smart-report)、および [Smart Report PDF を生成する](/verifik-ja/smart-reports/generate-smart-report-pdf) から返されるほか、[SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks) に記載されているレポートライフサイクル通知にも含まれます。
- **MCP 相当ツール**: AI エージェントは `smart_report_download_pdf` MCP ツールを使用してレポート PDF ダウンロードを取得できます。詳細は [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents) を参照してください。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report PDF を生成する](/verifik-ja/smart-reports/generate-smart-report-pdf)
- [Smart Report HTML を取得する](/verifik-ja/smart-reports/retrieve-smart-report-html)

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}/download
```

- Path params: `id`
- Query params: `rowIndex`
