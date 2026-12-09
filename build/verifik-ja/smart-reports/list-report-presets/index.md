# レポートプリセット一覧

> アカウントでの利用可否、ワークフローステップ、解決済み入力スキーマを含む精選されたシステム Smart Report プリセットを一覧表示します
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/list-report-presets/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batch-presets`

クライアント単位の Authorization: Bearer  ヘッダーを使用することで、Smart-Agent プロキシ（https://ai.verifik.co/v2/smart-batch-presets）経由でもアクセスできます。共有 x402 実行はこのルートでは 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | `string` | No | — | 国コードフィルター。サーバー側でトリムおよび大文字化されます（例: CO）。 |
| `category` | `string` | No | — | プリセットカテゴリフィルター。許可値: citizen、company、または vehicle。 |
| `tier` | `string` | No | — | プリセット深度フィルター。許可値: essential または comprehensive。 |
| `search` | `string` | No | — | name、description、および systemKey に対する大文字・小文字を区別しない正規表現一致。 |
| `text` | `string` | No | — | search のエイリアス。 |

### Example Query

```json
{
  "country": "CO",
  "category": "citizen",
  "tier": "essential"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "templateId": "67d1b2c3e4f5a60718293a01",
      "systemKey": "co.citizen.essential",
      "name": "Colombia Citizen Essential",
      "description": "Core Colombian identity and registry verification for citizens.",
      "country": "CO",
      "category": "citizen",
      "tier": "essential",
      "stepCount": 2,
      "available": true,
      "presetSteps": [
        {
          "sequence": 1,
          "appFeatureCode": "co-cedula",
          "queryMode": "byDocument",
          "featureName": "Colombian Cédula Validation"
        },
        {
          "sequence": 2,
          "appFeatureCode": "co-procuraduria",
          "queryMode": "byDocument",
          "featureName": "Colombian Procuraduría Check"
        }
      ],
      "inputSchema": {
        "stepCount": 2,
        "estimatedCreditsPerRow": 0.15,
        "requiredFields": [
          {
            "field": "documentType",
            "apiField": "documentType",
            "type": "string",
            "required": true,
            "enum": [
              "CC",
              "CE"
            ]
          },
          {
            "field": "documentNumber",
            "apiField": "documentNumber",
            "type": "string",
            "required": true
          }
        ],
        "optionalFields": [],
        "jsonSchema": {
          "type": "object",
          "properties": {
            "documentType": {
              "type": "string",
              "enum": [
                "CC",
                "CE"
              ]
            },
            "documentNumber": {
              "type": "string"
            }
          },
          "required": [
            "documentType",
            "documentNumber"
          ]
        },
        "exampleInput": {
          "documentType": "CC",
          "documentNumber": "123456789"
        }
      }
    }
  ]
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

ご自身のアカウントで利用可能な、精選されたシステム Smart Report プリセットを一覧表示します。各プリセットには、`systemKey`、メタデータ（`country`、`category`、`tier`）、アカウントでの利用可否（`available`）、順序付き `presetSteps`、およびヘッドレス実行や AI エージェント向けに準備された `exampleInput` 付きの解決済み `inputSchema` が含まれます。

解決済みの `inputSchema` では、内部実行パラメータおよび連鎖した `visitaFlow` 依存関係によってすでに供給されるステップ入力が自動的に除外されるため、呼び出し元が提供する必要のあるフィールドのみが残ります。プリセットの一覧取得は読み取り専用のディスカバリー呼び出しであり、クレジットを消費しません。このエンドポイントは `smart_report_list_presets` MCP ツールとしても公開されています。

### 補足

- `country` はフィルター処理の前にトリムおよび大文字化されます（例: `co` は `CO` に一致します）。
- `search` と `text` はどちらも、`name`、`description`、および `systemKey` に対して大文字・小文字を区別しない同じ正規表現一致を実行します。
- `inputSchema.estimatedCreditsPerRow` は、プリセットの有効化されたステップ全体における 1 行あたりの予想クレジットコストを見積もります。
- `available` が `true` の場合、`presetSteps` 内のすべての機能が環境で有効になっており、[レポートプリセットを複製する](/verifik-ja/smart-reports/clone-a-report-preset)でそのまま複製できます。
- AI エージェント連携では、このエンドポイントは `smart_report_list_presets` MCP ツールに対応します。

### 関連

- [レポートプリセットを複製する](/verifik-ja/smart-reports/clone-a-report-preset)
- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/smart-batch-presets
```

- Query params: `country`, `category`, `tier`, `search`, `text`
