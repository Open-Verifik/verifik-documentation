# バッチ設定を削除する

> クライアントアカウントが所有するバッチ設定を削除し、削除されたドキュメントを受け取ります
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/delete-a-batch-configuration/

### Endpoint

**DELETE** `https://api.verifik.co/v2/batch-configurations/{id}`

クライアント単位の Authorization: Bearer  ヘッダーを使用することで、Smart-Agent プロキシ（https://ai.verifik.co/v2/batch-configurations/{id}）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 削除する BatchConfiguration の ObjectId。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67d1b4a0e4f5a60718293b12",
    "name": "Colombia Citizen Essential",
    "description": "Core Colombian identity and registry verification for citizens.",
    "country": "CO",
    "executor": "browser",
    "inputFormat": "csv",
    "outputFormat": "csv",
    "mergeStrategy": "sequential",
    "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
    "isActive": true,
    "steps": [
      {
        "_id": "67d1b4a0e4f5a60718293b13",
        "appFeature": "65f0a1b2c3d4e5f607182901",
        "sequence": 1,
        "enabled": true,
        "parameterDefaults": {},
        "queryMode": "byDocument",
        "inputFieldMapping": {},
        "outputFieldsToKeep": [],
        "maxRetries": 3,
        "retryDelayBaseSeconds": 4,
        "timeoutSeconds": 30
      }
    ],
    "createdAt": "2026-10-15T14:20:00.000Z",
    "updatedAt": "2026-10-15T14:20:00.000Z"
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
  "message": "Access forbidden",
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

クライアントアカウントが所有する `BatchConfiguration` を削除します。このエンドポイントは設定ドキュメントを削除し、削除されたドキュメントを `data` に返します。

`{id}` が存在しないか別のクライアントアカウントに属している場合、エンドポイントは `404`（`not_found`）を返します。設定を削除しても照会は実行されず、クレジットも消費されません。

### 補足

- 設定を削除すると、`data` 内に削除されたドキュメントが返されます。その後同じ `{id}` に対して `GET`、`PUT`、または `DELETE` リクエストを行ってもレコードは見つかりません（`GET` は `data: null` を返し、`GET /input-schema`、`PUT`、`DELETE` は `404` `not_found` を返します）。
- 設定を削除してもクレジットは消費されません。

### 関連

- [バッチ設定一覧](/verifik-ja/smart-reports/list-batch-configurations)
- [バッチ設定を作成する](/verifik-ja/smart-reports/create-a-batch-configuration)
- [バッチ設定を取得する](/verifik-ja/smart-reports/retrieve-a-batch-configuration)
- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)

プレーンテキスト Markdown リファレンス

### Endpoint

```
DELETE https://api.verifik.co/v2/batch-configurations/{id}
```

- Path params: `id`
