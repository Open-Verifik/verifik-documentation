# バッチ設定を作成する

> 順序付き検証ステップ、リトライポリシー、任意の通知設定を持つカスタムのバッチ設定を作成します
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/create-a-batch-configuration/

### Endpoint

**POST** `https://api.verifik.co/v2/batch-configurations`

クライアント単位の Authorization: Bearer  ヘッダーを使用することで、Smart-Agent プロキシ（https://ai.verifik.co/v2/batch-configurations）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 設定の表示名。トリム済み、最大 150 文字。 Example: `Colombia KYC Workflow`. |
| `country` | `string` | Yes | — | 設定の対象国スコープ。サーバー側でトリムおよび大文字化されます（例: CO）。 |
| `steps` | `object[]` | Yes | — | 検証ステップオブジェクトの順序付き配列（下記の steps[] フィールドを参照）。 |
| `description` | `string` | No | — | ワークフローの任意の概要。最大 800 文字。 Example: `Validate citizen ID and run background checks`. |
| `executor` | `string` | No | — | 実行ターゲット: queue、featureRunner、または browser。既定値は featureRunner です（browser として永続化されますが、ヘッドレスランナーは FeatureRunner 経由で実行します）。 |
| `inputFormat` | `string` | No | — | 既定の入力形式: csv、jsonl、または xlsx。既定値は csv。 |
| `outputFormat` | `string` | No | — | 既定の出力形式: csv、jsonl、または xlsx。既定値は csv。 |
| `mergeStrategy` | `string` | No | — | ステップ実行戦略: sequential、parallel-independent、または parallel-with-fallback。既定値は sequential。 |
| `notification` | `object` | No | — | 完了通知設定（webhookUrl および emailOnCompletion）。下記の notification フィールドを参照。 |
| `scheduleExpression` | `string` | No | — | 自動実行用の任意のスケジュール式。 |
| `preferredReportTemplate` | `string` | No | — | この設定配下のバッチの既定レポートテンプレートとしてリンクされる SmartReportTemplate ObjectId。 |
| `visitaFlow` | `object` | No | — | ステップ連鎖を定義するビジュアルノードグラフ。{{results.N.field}} プレースホルダーは、導出された入力スキーマの手動入力から除外されます。 |
| `isActive` | `boolean` | No | — | 設定が有効かどうか。既定値は true。 |

### Example Request Body

```json
{
  "name": "Colombia KYC Workflow",
  "description": "Validate citizen ID and run background checks",
  "country": "CO",
  "inputFormat": "csv",
  "outputFormat": "csv",
  "mergeStrategy": "sequential",
  "steps": [
    {
      "appFeature": "65f0a1b2c3d4e5f607182901",
      "sequence": 1,
      "enabled": true,
      "parameterDefaults": {
        "documentType": "CC"
      },
      "maxRetries": 3,
      "retryDelayBaseSeconds": 4,
      "timeoutSeconds": 30
    }
  ],
  "notification": {
    "webhookUrl": "https://example.com/webhooks/smart-reports",
    "emailOnCompletion": [
      "ops@example.com"
    ]
  }
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67d1c100e4f5a60718293c01",
    "name": "Colombia KYC Workflow",
    "description": "Validate citizen ID and run background checks",
    "country": "CO",
    "executor": "browser",
    "inputFormat": "csv",
    "outputFormat": "csv",
    "mergeStrategy": "sequential",
    "steps": [
      {
        "_id": "67d1c100e4f5a60718293c02",
        "appFeature": "65f0a1b2c3d4e5f607182901",
        "sequence": 1,
        "enabled": true,
        "parameterDefaults": {
          "documentType": "CC"
        },
        "inputFieldMapping": {},
        "outputFieldsToKeep": [],
        "maxRetries": 3,
        "retryDelayBaseSeconds": 4,
        "timeoutSeconds": 30
      }
    ],
    "notification": {
      "webhookUrl": "https://example.com/webhooks/smart-reports",
      "emailOnCompletion": [
        "ops@example.com"
      ]
    },
    "isActive": true,
    "createdAt": "2026-10-15T15:00:00.000Z",
    "updatedAt": "2026-10-15T15:00:00.000Z"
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

#### 422

```json
{
  "message": "BatchConfiguration validation failed: name: Path `name` is required.",
  "code": "UnprocessableEntity"
}
```

認証済みクライアントアカウント上にカスタムの `BatchConfiguration` を作成します。対象の `country`、カタログ `AppFeature` ID を参照する順序付きの検証 `steps`、任意の入出力形式、リトライパラメータ、`visitaFlow` ビジュアルグラフ、および完了通知を定義します。

設定を作成しても照会は実行されず、クレジットも消費されません。なお、このエンドポイントは HTTP `201` ではなく `200` を返し、`data` に保存済みの設定を含めます。スキーマ検証は Mongoose によって直接処理されるため、無効または不足しているフィールドがある場合は `422 UnprocessableEntity` を返します。

#### `steps[]` オブジェクトのフィールド

| 名前 | 型 | 必須 | 説明 |
| ---- | ---- | ---- | ----------- |
| `appFeature` | string | はい | このステップで実行する `AppFeature` の ObjectId。 |
| `sequence` | number | はい | 1 始まりのステップ実行順序（`>= 1`）。 |
| `enabled` | boolean | いいえ | バッチ実行時にこのステップを実行するかどうか。既定値は `true`。 |
| `parameterDefaults` | object | いいえ | このステップに固定された静的パラメータ値または `{{results.N.field}}` 式。既定値は `{}`。 |
| `queryMode` | string | いいえ | 機能が複数の照会モードをサポートしている場合の任意の依存グループセレクタ。 |
| `inputFieldMapping` | object | いいえ | 入力列名を API パラメータ名にマッピングします（`inputColumn -> apiParam`）。既定値は `{}`。 |
| `outputFieldsToKeep` | string[] | いいえ | 表形式の結果に保持する出力フィールドのサブセット。既定値は `[]`。 |
| `maxRetries` | number | いいえ | 一時的なステップ失敗時の最大リトライ回数（`>= 0`）。既定値は `3`。 |
| `retryDelayBaseSeconds` | number | いいえ | 秒単位の基本バックオフ遅延（`>= 1`）。既定値は `4`。 |
| `timeoutSeconds` | number | いいえ | 秒単位のステップ実行タイムアウト（`>= 5`）。既定値は `30`。 |

#### `notification` オブジェクトのフィールド

| 名前 | 型 | 必須 | 説明 |
| ---- | ---- | ---- | ----------- |
| `webhookUrl` | string | いいえ | バッチ完了時に通知する HTTPS エンドポイント。`webhookUrl` を指定すると、クライアント用の有効な Verifik Webhook が自動的に同期されます。 |
| `emailOnCompletion` | string[] | いいえ | バッチ完了時に通知を受け取る受信者メールアドレスの一覧。 |

### 補足

- 成功時は（`201` ではなく）HTTP **`200`** を返し、`data` に作成されたドキュメントが含まれます。
- このエンドポイントには Joi ミドルウェアがありません。Mongoose のスキーマ検証が必須フィールドや数値制約を強制し、失敗時には `422 UnprocessableEntity` を返します。
- `executor` が `"featureRunner"`（既定値）の場合、サーバーは設定ドキュメントに `"browser"` として永続化しつつ、ヘッドレスランナーは引き続き `FeatureRunner` 経由で実行します。
- `notification.webhookUrl` を設定すると、クライアント用の有効な Verifik Webhook が自動的に作成または同期されます。
- 続いて、[バッチ設定の入力スキーマを取得する](/verifik-ja/smart-reports/retrieve-configuration-input-schema)を呼び出し、レポートを実行する前に導出されたフィールドと `exampleInput` を確認してください。

### 関連

- [バッチ設定一覧](/verifik-ja/smart-reports/list-batch-configurations)
- [バッチ設定の入力スキーマを取得する](/verifik-ja/smart-reports/retrieve-configuration-input-schema)
- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/batch-configurations
```

- Body params: `name`, `country`, `steps`, `description`, `executor`, `inputFormat`, `outputFormat`, `mergeStrategy`, `notification`, `scheduleExpression`, `preferredReportTemplate`, `visitaFlow`, `isActive`
