# Smart Report を削除する

> 認証済みクライアントに属する SmartReport を削除し、削除されたドキュメントを取得します。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/delete-a-smart-report/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-reports/{id}`

このエンドポイントは、お客様自身のクライアント別 Authorization: Bearer  を使用して Smart-Agent プロキシ経由の https://ai.verifik.co/v2/smart-reports/{id} からも利用できます。共有 x402 による実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 削除対象の SmartReport ObjectId。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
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
    "externalRefId": "applicant-42",
    "rowIndex": 0,
    "createdByChannel": "api",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:04.000Z"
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
  "message": "\"id\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

認証済みクライアントに属する `SmartReport` レコードを削除します。成功すると、API は削除された `SmartReport` ドキュメントを `{ "data": ... }` 内に返します。

レポート ID が存在しない、または別のクライアントに属している場合、このエンドポイントは `404 Not Found`（`{ "message": "not_found", "code": "NotFound" }`）を返します。レポートを削除すると `SmartReport` ドキュメントが削除されますが、基盤となる `SmartBatch` の検証データは削除されません。

### 注記

- 削除後の `GET /v2/smart-reports/{id}` 呼び出しは `{ "data": null }` を返し、`PUT`、`DELETE`、`/generate`、`/download`、`/html`、および `/send-email` は `404`（`not_found`）を返します。
- `SmartReport` を削除しても、レポート配信または生成の Webhook は発行されません。ライフサイクルの自動化の詳細については、[SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks) および [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents) を参照してください。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report 一覧を取得する](/verifik-ja/smart-reports/list-smart-reports)
- [Smart Report を作成する](/verifik-ja/smart-reports/create-a-smart-report)

プレーンテキスト Markdown リファレンス

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-reports/{id}
```

- Path params: `id`
