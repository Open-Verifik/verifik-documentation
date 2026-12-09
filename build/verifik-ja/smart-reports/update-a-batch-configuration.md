# バッチ設定を更新する

> バッチ設定のワークフローステップ、形式、通知、テンプレートリンク、または有効ステータスを更新します
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/update-a-batch-configuration/

### Endpoint

**PUT** `https://api.verifik.co/v2/batch-configurations/{id}`

クライアント単位の Authorization: Bearer  ヘッダーを使用することで、Smart-Agent プロキシ（https://ai.verifik.co/v2/batch-configurations/{id}）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 更新する BatchConfiguration の ObjectId。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 設定の表示名。トリム済み、最大 150 文字。 Example: `Colombia KYC Workflow (Updated)`. |
| `description` | `string` | No | — | ワークフローの任意の概要。最大 800 文字。 |
| `country` | `string` | No | — | 対象国スコープ。サーバー側でトリムおよび大文字化されます。 |
| `steps` | `object[]` | No | — | 順序付きステップ配列を置き換えます。不足している sequence は既定で index + 1 となり、retryDelayBaseSeconds は >= 1 に、timeoutSeconds は >= 5 にクランプされます。 |
| `inputFormat` | `string` | No | — | 既定の入力形式: csv、jsonl、または xlsx。 |
| `outputFormat` | `string` | No | — | 既定の出力形式: csv、jsonl、または xlsx。 |
| `mergeStrategy` | `string` | No | — | ステップ実行戦略: sequential、parallel-independent、または parallel-with-fallback。 |
| `notification` | `object` | No | — | 完了通知設定（webhookUrl および emailOnCompletion）。webhookUrl を設定すると、有効な Verifik Webhook が自動的に同期されます。 |
| `scheduleExpression` | `string` | No | — | 自動実行用のスケジュール式。 |
| `preferredReportTemplate` | `string` | No | — | この設定にリンクする SmartReportTemplate の ObjectId。 |
| `visitaFlow` | `object` | No | — | ステップ連鎖を定義するビジュアルノードグラフ（{{results.N.field}} 式は導出された入力スキーマの手動入力から除外されます）。 |
| `isActive` | `boolean` | No | — | 設定が有効かどうか。 Example: `true`. |
| `executor` | `string` | No | — | 実行ターゲット: queue、featureRunner、または browser（featureRunner は browser として永続化されます）。変更されると終了状態でない子バッチも同期されます。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Colombia KYC Workflow (Updated)",
  "mergeStrategy": "parallel-independent",
  "notification": {
    "webhookUrl": "https://example.com/webhooks/smart-reports",
    "emailOnCompletion": [
      "compliance@example.com"
    ]
  },
  "isActive": true
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67d1b4a0e4f5a60718293b12",
    "name": "Colombia KYC Workflow (Updated)",
    "description": "Core Colombian identity and registry verification for citizens.",
    "country": "CO",
    "executor": "browser",
    "inputFormat": "csv",
    "outputFormat": "csv",
    "mergeStrategy": "parallel-independent",
    "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
    "notification": {
      "webhookUrl": "https://example.com/webhooks/smart-reports",
      "emailOnCompletion": [
        "compliance@example.com"
      ]
    },
    "isActive": true,
    "steps": [
      {
        "_id": "67d1b4a0e4f5a60718293b13",
        "appFeature": {
          "_id": "65f0a1b2c3d4e5f607182901",
          "name": "Colombian Cédula Validation",
          "code": "co-cedula",
          "url": "/v2/co/cedula",
          "method": "GET",
          "price": 0.05,
          "smartCheckPrice": 0.05,
          "country": "Colombia"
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
    "updatedAt": "2026-10-15T15:45:00.000Z"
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

#### 422

```json
{
  "message": "BatchConfiguration validation failed: mergeStrategy: `invalid` is not a valid enum value for path `mergeStrategy`.",
  "code": "UnprocessableEntity"
}
```

クライアントアカウントが所有する既存の `BatchConfiguration` を更新します。変更したいフィールドのみを送信してください。省略されたフィールドは現在の値を保持します。

`steps` を指定すると、サーバーは不足している `sequence` 値を `index + 1` に正規化し、`retryDelayBaseSeconds`（`>= 1`）および `timeoutSeconds`（`>= 5`）をクランプします。`notification` を更新すると関連付けられた Verifik Webhook が自動的に同期され、`executor` を変更すると終了状態でない子バッチにも新しい executor が伝播されます。設定を更新しても照会は実行されず、クレジットも消費されません。

### 補足

- `steps` を送信すると、設定上の `steps` 配列全体が置き換えられます（個別のステップだけを部分更新するわけではありません）。
- `steps` 内で不足している `sequence` 値は `index + 1` に正規化され、`retryDelayBaseSeconds` は `>= 1`、`timeoutSeconds` は `>= 5` にクランプされます。
- `executor` を変更すると、この設定に属する終了状態でない子バッチが同期されます。
- ID が存在しないか他クライアントに属している場合は `404`（`not_found`）が返され、Mongoose のスキーマ検証エラーは `422`（`UnprocessableEntity`）が返されます。

### 関連

- [バッチ設定を取得する](/verifik-ja/smart-reports/retrieve-a-batch-configuration)
- [バッチ設定の入力スキーマを取得する](/verifik-ja/smart-reports/retrieve-configuration-input-schema)
- [バッチ設定を削除する](/verifik-ja/smart-reports/delete-a-batch-configuration)
- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)

プレーンテキスト Markdown リファレンス

### Endpoint

```
PUT https://api.verifik.co/v2/batch-configurations/{id}
```

- Path params: `id`
- Body params: `name`, `description`, `country`, `steps`, `inputFormat`, `outputFormat`, `mergeStrategy`, `notification`, `scheduleExpression`, `preferredReportTemplate`, `visitaFlow`, `isActive`, `executor`
