# レポートプリセットを複製する

> システムの Smart Report プリセットを、編集可能なバッチ設定とリンクされた Smart Report テンプレートへ複製します
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/clone-a-report-preset/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batch-presets/{systemKey}/clone`

クライアント単位の Authorization: Bearer  ヘッダーを使用することで、Smart-Agent プロキシ（https://ai.verifik.co/v2/smart-batch-presets/{systemKey}/clone）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `systemKey` | `string` | Yes | — | レポートプリセット一覧から取得したプリセットキー。トリム済みで最大 120 文字、/^[a-z0-9][a-z0-9._-]{1,118}$/i に一致する必要があります。 |

### Example Path Parameters

```json
{
  "systemKey": "systemKey_123456"
}
```

### Sample Responses

#### 200 (作成済み)

```json
{
  "data": {
    "batchConfiguration": {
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
          "appFeature": {
            "_id": "65f0a1b2c3d4e5f607182901",
            "name": "Colombian Cédula Validation",
            "code": "co-cedula",
            "price": 0.05
          },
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
    },
    "template": {
      "_id": "67d1b4a1e4f5a60718293b15",
      "name": "Colombia Citizen Essential",
      "clonedFromSystemKey": "co.citizen.essential",
      "batchConfiguration": "67d1b4a0e4f5a60718293b12",
      "isActive": true,
      "createdAt": "2026-10-15T14:20:00.000Z",
      "updatedAt": "2026-10-15T14:20:00.000Z"
    },
    "reused": false
  }
}
```

#### 200 (再利用)

```json
{
  "data": {
    "batchConfiguration": {
      "_id": "67d1b4a0e4f5a60718293b12",
      "name": "Colombia Citizen Essential",
      "country": "CO",
      "executor": "browser",
      "inputFormat": "csv",
      "outputFormat": "csv",
      "mergeStrategy": "sequential",
      "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
      "isActive": true,
      "steps": []
    },
    "template": {
      "_id": "67d1b4a1e4f5a60718293b15",
      "name": "Colombia Citizen Essential",
      "clonedFromSystemKey": "co.citizen.essential",
      "batchConfiguration": "67d1b4a0e4f5a60718293b12",
      "isActive": true
    },
    "reused": true
  }
}
```

#### 401

```json
{
  "message": "unauthorized",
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
  "message": "preset_not_found",
  "code": "NotFound"
}
```

精選されたシステム Smart Report プリセットをご自身のクライアントアカウントへ複製します。この操作により `BatchConfiguration` とリンクされた `SmartReportTemplate` の両方が返され、すぐに実行することも、さらにカスタマイズすることもできます。

このエンドポイントはクライアントアカウントに対して**べき等（idempotent）**です。`{systemKey}` から複製された有効なクライアントテンプレートがすでに存在する場合、サーバーはその設定とテンプレートを再利用し（必要に応じてステップの順序を再マッピングし）、`reused: true` を返します。存在しない場合は、新しい `BatchConfiguration`（`inputFormat: "csv"`、`outputFormat: "csv"`、`mergeStrategy: "sequential"`）と、`preferredReportTemplate` でリンクされた新しいクライアント用 `SmartReportTemplate`（`clonedFromSystemKey` に `{systemKey}` を設定）を作成し、`reused: false` を返します。このエンドポイントは `smart_report_clone_preset` MCP ツールとしても公開されています。

### 補足

- プリセットを複製しても照会は実行されず、クレジットも消費されません。
- クライアントアカウントに対して同じ `{systemKey}` でこのエンドポイントを繰り返し呼び出しても安全かつべき等であり、既存の複製済み設定とテンプレートが `reused: true` とともに返されます。
- `{systemKey}` が Joi のパスバリデーションに失敗した場合（例: `120` 文字を超える、または許可されていない文字を含む）は `409 MissingParameter` が返されます。一致したプリセットにステップが設定されていない場合は `409` とともに `preset_has_no_steps` が返されます。
- プリセットに必要な機能がアカウントで利用できない場合、`500 InternalServerError` が発生することがあります。
- 複製後、行を送信する前に `batchConfiguration._id` を指定して[バッチ設定の入力スキーマを取得する](/verifik-ja/smart-reports/retrieve-configuration-input-schema)を呼び出すか、`smart_report_clone_preset` MCP ツールをご利用ください。

### 関連

- [レポートプリセット一覧](/verifik-ja/smart-reports/list-report-presets)
- [バッチ設定の入力スキーマを取得する](/verifik-ja/smart-reports/retrieve-configuration-input-schema)
- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/smart-batch-presets/{systemKey}/clone
```

- Path params: `systemKey`
