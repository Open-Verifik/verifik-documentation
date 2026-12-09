# Smart Report PDF を生成する

> SmartReport から PDF をレンダリングし、任意で検証スコアを計算して生成 Webhook を発火させ、base64 出力とダウンロード URL を受け取ります。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/generate-smart-report-pdf/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-reports/{id}/generate`

このエンドポイントは（カスタム printHtml ドキュメントに対応するため）最大 64 MB の JSON ペイロードを受け付けます。お客様自身のクライアント別 Authorization: Bearer  を使用して Smart-Agent プロキシ経由の https://ai.verifik.co/v2/smart-reports/{id}/generate からも利用できます。共有 x402 による実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartReport ObjectId。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `engine` | `string` | No | — | PDF レンダリングエンジン: "pdfkit" または "puppeteer"。 |
| `rowIndex` | `number` | No | — | リンクされた SmartBatch からの 0 始まりの行インデックス。デフォルトは行 0 です。 |
| `printHtml` | `string` | No | — | <html を含むテーマなしテンプレートで使用する完全な HTML 文字列（最大 64000000 文字）。 |
| `score` | `boolean` | No | — | verificationScore を計算し、レポートに verificationScoreSummary を保存するかどうか。 Example: `true`. |
| `scoreProfile` | `string` | No | — | score が有効な場合に使用するスコアリングプロファイル識別子。最大 64 文字。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "engine": "puppeteer",
  "rowIndex": 0,
  "score": true
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d1",
    "template": "6801a2b3c4d5e6f7a8b9c0d2",
    "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
    "name": "Background Check - Applicant 42",
    "status": "generated",
    "pdfEngine": "puppeteer",
    "pdfSize": 148320,
    "generationDurationMs": 1840,
    "generatedAt": "2026-11-24T20:00:04.000Z",
    "verificationScoreSummary": {},
    "rowIndex": 0,
    "externalRefId": "applicant-42"
  },
  "pdf": {
    "buffer": "JVBERi0xLjQK...",
    "size": 148320,
    "engine": "puppeteer",
    "generationDurationMs": 1840,
    "downloadUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download",
    "htmlUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/html"
  },
  "verificationScore": {}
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

既存の `SmartReport` に対して `"puppeteer"` または `"pdfkit"` を使用して PDF をレンダリングし、任意で `verificationScore` を算出して、`downloadUrl` と `htmlUrl` とともに base64 エンコードされた PDF バッファを受け取ります。

成功すると、このエンドポイントはレポートを `status: "generated"` にマークし、スコアリングが有効な場合は `verificationScoreSummary` を保存して、`smart_batch_report_generated` Webhook を発火させます。PDF 生成が失敗した場合、レポートは `status: "failed"` にマークされ、`smart_batch_report_generation_failed` Webhook が発火されます。

#### レンダリングとスコアリングの動作

- **デフォルトの行選択**: `rowIndex` を省略すると、生成は行 `0` がデフォルトになります。範囲外の行をリクエストすると `409 Conflict`（`row_not_found`）が返ります。
- **カスタム HTML（`printHtml`）**: 完全な `<html` マークアップを提供するテーマなしテンプレートを扱う場合は、`printHtml`（最大 `64000000` 文字）を渡します。
- **検証スコアリング**: `score: true`（および任意で `scoreProfile`）を設定すると、`verificationScore` を計算してレスポンスのトップレベルに返し、`SmartReport` に `verificationScoreSummary` を保存します。不明なプロファイルは `409 Conflict`（`unknown_score_profile`）で失敗します。

#### エラーコード

| ステータス | エラーコード / 種別 | 原因 |
| --- | --- | --- |
| `401` | `Unauthorized` | JWT が欠落または無効です。 |
| `403` | `Forbidden` | 共有 x402 による実行が試行されました。クライアント別 JWT を使用してください。 |
| `404` | `not_found` | レポート ID が存在しないか、別のクライアントに属しています。 |
| `404` | `template_not_found` | リンクされたテンプレートが見つかりませんでした。 |
| `404` | `batch_not_found` | リンクされた `SmartBatch` が見つかりませんでした。 |
| `409` | `MissingParameter` | 1 つ以上のフィールドで Joi 検証に失敗しました。 |
| `409` | `row_not_found` | 要求された `rowIndex` がバッチ内に存在しません。 |
| `409` | `unknown_score_profile` | 要求された `scoreProfile` が認識されません。 |
| `422` | `UnprocessableEntity` | Mongoose 検証エラーです。 |
| `500` | `InternalServerError` | PDF レンダリングまたは内部処理の失敗（レポートを `"failed"` にマークし `smart_batch_report_generation_failed` を発火します）。 |

### Webhook と MCP 統合

- **Webhook**: PDF 作成が成功すると `smart_batch_report_generated` を発火し、レンダリングエラーが発生すると `smart_batch_report_generation_failed` を発火します（同時に `status` を `"failed"` に更新します）。詳細は [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks) を参照してください。
- **MCP 相当ツール**: AI エージェントは `smart_report_generate_pdf` MCP ツールを使用してレポート PDF を直接レンダリングできます。詳細は [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents) を参照してください。

### 注記

- `pdf.buffer` には base64 エンコードされた PDF バイト列が JSON レスポンス内に直接含まれます。バイナリ PDF ストリームをご希望の場合は、[Smart Report PDF をダウンロードする](/verifik-ja/smart-reports/download-smart-report-pdf) を呼び出してください。
- `score` が有効な場合、レスポンスに `verificationScore` が含まれます。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report PDF をダウンロードする](/verifik-ja/smart-reports/download-smart-report-pdf)
- [Smart Report をメールで送信する](/verifik-ja/smart-reports/send-smart-report-email)

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/smart-reports/{id}/generate
```

- Path params: `id`
- Body params: `engine`, `rowIndex`, `printHtml`, `score`, `scoreProfile`
