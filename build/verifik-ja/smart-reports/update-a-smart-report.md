# Smart Report を更新する

> 既存の SmartReport レコードの name、status、スナップショット、メタデータ、スコアリングサマリー、または Webhook 設定などのフィールドを更新します。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/update-a-smart-report/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-reports/{id}`

このエンドポイントは、お客様自身のクライアント別 Authorization: Bearer  を使用して Smart-Agent プロキシ経由の https://ai.verifik.co/v2/smart-reports/{id} からも利用できます。共有 x402 による実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 更新対象の SmartReport ObjectId。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | レポートの表示名。 Example: `Background Check - Applicant 42 (Reviewed)`. |
| `status` | `string` | No | — | レポートのステータス: "draft"、"generating"、"generated"、"sent"、または "failed"。 |
| `pdfUrl` | `string` | No | — | 生成された PDF アーティファクトの保存先 URL。 |
| `pdfSize` | `number` | No | — | 生成された PDF のサイズ（バイト）。 |
| `htmlSnapshot` | `string` | No | — | レンダリングされたレポートの保存済み HTML スナップショット。 |
| `pageCount` | `number` | No | — | 生成された PDF のページ数。 |
| `pdfEngine` | `string` | No | — | レンダリングエンジン: "pdfkit" または "puppeteer"。 |
| `generatedAt` | `string` | No | — | レポートが生成された日時の ISO 8601 タイムスタンプ。 |
| `generationDurationMs` | `number` | No | — | PDF 生成にかかった時間（ミリ秒）。 |
| `dataSnapshot` | `object` | No | — | レポートに使用された行データまたは入力データのスナップショット。 |
| `externalRefId` | `string` | No | — | 呼び出し元の相関識別子。 Example: `applicant-42-v2`. |
| `webhookUrl` | `string` | No | — | レポート単位の http または https Webhook 上書き URL。 Example: `https://webhooks.example.com/verifik`. |
| `rowIndex` | `number` | No | — | このレポートに関連付けられた 0 始まりの行インデックス。 |
| `createdByChannel` | `string` | No | — | 発生元チャネル: "portal"、"api"、"mcp"、"x402"、または "webhook"。 |
| `verificationScoreSummary` | `object` | No | — | 検証スコアリングのサマリーメタデータ。 |
| `error` | `object or string` | No | — | 失敗状態に対して記録されたエラーペイロードまたはメッセージ。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Background Check - Applicant 42 (Reviewed)",
  "externalRefId": "applicant-42-v2",
  "webhookUrl": "https://webhooks.example.com/verifik"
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
    "name": "Background Check - Applicant 42 (Reviewed)",
    "status": "generated",
    "externalRefId": "applicant-42-v2",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "rowIndex": 0,
    "createdByChannel": "api",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:05:00.000Z"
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
  "message": "Shared x402 execution is forbidden on this endpoint",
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
  "message": "\"status\" must be one of [draft, generating, generated, sent, failed]",
  "code": "MissingParameter"
}
```

認証済みクライアントに属する既存の `SmartReport` を更新します。変更したいフィールドのみを送信してください。リクエストから省略されたフィールドは変更されずに保持されます。

レポート ID が存在しない、または別のクライアントに属している場合、このエンドポイントは `404 Not Found`（`{ "message": "not_found", "code": "NotFound" }`）を返します。

### Webhook と MCP 統合

- `webhookUrl` または `externalRefId` を更新すると、後続の [Smart Report PDF を生成する](/verifik-ja/smart-reports/generate-smart-report-pdf) および [Smart Report をメールで送信する](/verifik-ja/smart-reports/send-smart-report-email) の呼び出しで使用されるターゲットコールバック URL と相関 ID が更新されます。詳細は [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks) を参照してください。
- AI エージェント経由で更新後のレコードを確認したりヘッドレスのレポート操作を実行したりするには、[MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents) を参照してください。

### 注記

- `SmartReport` を更新しても保存済みのレポートフィールドが変更されるだけで、PDF の再生成やメールの送信は自動的には行われません。再レンダリングや配信を行いたい場合は、[Smart Report PDF を生成する](/verifik-ja/smart-reports/generate-smart-report-pdf) または [Smart Report をメールで送信する](/verifik-ja/smart-reports/send-smart-report-email) を呼び出してください。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を取得する](/verifik-ja/smart-reports/retrieve-a-smart-report)
- [Smart Report を削除する](/verifik-ja/smart-reports/delete-a-smart-report)

プレーンテキスト Markdown リファレンス

### Endpoint

```
PUT https://api.verifik.co/v2/smart-reports/{id}
```

- Path params: `id`
- Body params: `name`, `status`, `pdfUrl`, `pdfSize`, `htmlSnapshot`, `pageCount`, `pdfEngine`, `generatedAt`, `generationDurationMs`, `dataSnapshot`, `externalRefId`, `webhookUrl`, `rowIndex`, `createdByChannel`, `verificationScoreSummary`, `error`
