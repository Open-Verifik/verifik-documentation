# テンプレートレイアウトを生成する

> AI を使用して自然言語から構造化された Smart Report セクションを生成、追加、または編集します
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/generate-template-layout/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/generate-layout`

Smart-Agent プロキシ（https://ai.verifik.co）も同じ /v2/... パスを公開しており、お客様自身の Authorization: Bearer  ヘッダーが必要です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `prompt` | `string` | Yes | — | 作成するレイアウト、追加するセクション、または編集モードで適用する変更内容を説明する自然言語の指示文。 |
| `mode` | `string` | Yes | — | 生成モード: "create"、"edit"、または "append"。 |
| `previewData` | `object` | No | — | 生成される dataPath 式や列を実際のデータ構造に合わせるためのサンプル検証 JSON（例: inputData、results、batchName）。 |
| `currentSections` | `object[]` | No | — | 既存の ReportSection 配列。新しく生成されたセクションが既存の order 連番を引き継ぐように、"append" モードでの指定を推奨します。 |
| `selectedSection` | `object / null` | No | — | mode が "edit" のときに変更対象となる ReportSection オブジェクト。"edit" モードで null または省略された場合、動作は "create" にフォールバックします。 |

### Example Request Body

```json
{
  "prompt": "Create a clean 2-column driver summary section followed by a table of traffic citations.",
  "mode": "create",
  "previewData": {
    "batchName": "Driver Onboarding",
    "rowIndex": 0,
    "inputData": {
      "documentType": "CC",
      "documentNumber": "1020304050"
    },
    "results": {
      "identity": {
        "fullName": "Mateo Rojas",
        "status": "active"
      },
      "fines": [
        {
          "code": "C02",
          "amount": 580000,
          "status": "pending"
        }
      ]
    }
  }
}
```

### Sample Responses

#### 200（create / append）

```json
{
  "data": [
    {
      "id": "sec-driver-summary",
      "type": "keyValueGrid",
      "order": 0,
      "label": "Driver Summary",
      "dataPath": "results.identity",
      "columnsPerRow": 2
    },
    {
      "id": "sec-traffic-fines",
      "type": "dataTable",
      "order": 1,
      "label": "Traffic Citations",
      "dataPath": "results.fines",
      "columns": [
        {
          "key": "code",
          "label": "Code"
        },
        {
          "key": "amount",
          "label": "Amount"
        },
        {
          "key": "status",
          "label": "Status"
        }
      ]
    }
  ]
}
```

#### 200（edit）

```json
{
  "data": {
    "id": "sec-driver-summary",
    "type": "keyValueGrid",
    "order": 0,
    "label": "Driver Identity Summary",
    "dataPath": "results.identity",
    "columnsPerRow": 3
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

#### 409

```json
{
  "message": "\"prompt\" is required",
  "code": "MissingParameter"
}
```

#### 500

```json
{
  "message": "Failed to generate valid report layout from AI response",
  "code": "InternalServerError"
}
```

Verifikのレイアウトモデル（temperature `0.2`）を使用して、自然言語の `prompt` から構造化された `ReportSection` 定義を生成、追加、または編集します。`previewData` にサンプルの検証データを渡すことで、モデルがセクションの `dataPath` バインディングや列レイアウトを実際のペイロード構造に合わせます。

ヘッドレスレポートビルダーや AI エージェントパイプラインでは、セクション JSON を手書きすることなく、完全なレイアウトのひな形作成（`"create"`）、既存テンプレートへの後続セクションの追加（`"append"`）、または単一セクションの調整（`"edit"`）にこのエンドポイントを使用します。この呼び出しと [テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html) を組み合わせてレンダリング出力を確認したうえで、[レポートテンプレートを作成する](/verifik-ja/smart-reports/create-a-report-template) または [レポートテンプレートを更新する](/verifik-ja/smart-reports/update-a-report-template) で永続化してください。

### 注記

- `"create"` および `"append"` モードでは `{ "data": [ ...ReportSection ] }`（配列）を返し、`selectedSection` が null 以外の `"edit"` モードでは `{ "data": { ...ReportSection } }`（単一オブジェクト）を返します。
- `selectedSection: null` または `selectedSection` を省略して `"edit"` を呼び出すと、`"create"` モードにフォールバックして配列を返します。
- このエンドポイントはデータベースへの書き込みを行いません。返された `sections` を [テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html) に渡して HTML を確認するか、[レポートテンプレートを作成する](/verifik-ja/smart-reports/create-a-report-template) に渡して保存してください。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [サンプルデータをイントロスペクトする](/verifik-ja/smart-reports/introspect-sample-data)
- [テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html)
- [レポートテンプレートを作成する](/verifik-ja/smart-reports/create-a-report-template)
- [レポートテンプレートを更新する](/verifik-ja/smart-reports/update-a-report-template)

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/generate-layout
```

- Body params: `prompt`, `mode`, `previewData`, `currentSections`, `selectedSection`
