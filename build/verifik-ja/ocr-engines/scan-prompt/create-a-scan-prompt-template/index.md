# Scan Prompt テンプレートを作成

> POST /v2/ocr/scan-prompt/template を使用してカスタムフィールド・書類種別・プロンプト指示を定義した OCR テンプレートを作成します。
> Canonical docs: https://docs.verifik.co/verifik-ja/ocr-engines/scan-prompt/create-a-scan-prompt-template/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-prompt/template`

対象の documentTypes、抽出フィールド、出力形式、プロンプトの指示を定義する、再利用可能なクライアント単位の Scan Prompt 抽出テンプレートを作成します。

- クライアント単位のテンプレート
- Scan Prompt と Scan Agent で再利用可能

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | OCR テンプレートの表示名。 Example: `Custom CC Template`. |
| `code` | `string` | Yes | — | テンプレートを識別する、機械可読の一意のコード。 Example: `custom_cc_v1`. |
| `prompt` | `string` | Yes | — | プロンプトの指示文（`50` 文字以上）。 Example: `From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.`. |
| `documentTypes` | `string[]` | Yes | — | このテンプレートを適用する書類の種類の、空でない配列（`1`–`100`）（例: `["CC"]`）。 |
| `fields` | `string[]` | Yes | — | 抽出する構造化フィールドキーの、空でない配列（`1`–`100`）。 |
| `format` | `string` | Yes | — | 希望する出力形式（例: `json`）。 |
| `description` | `string` | No | — | わかりやすいテンプレートの説明（任意）。 Example: `Custom template for Colombian ID cards`. |
| `project` | `string` | No | — | テンプレートの適用範囲とする、任意の Project の ObjectId（16 進数 24 文字）。 |
| `version` | `number` | No | `1` | テンプレートのバージョン（任意、`0.1`–`9999`）。 |

### Example Request Body

```json
{
  "name": "Custom CC Template",
  "code": "custom_cc_v1",
  "description": "コロンビアの ID カード用カスタムテンプレート",
  "prompt": "From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.",
  "documentTypes": [
    "CC"
  ],
  "fields": [
    "firstName",
    "lastName",
    "documentNumber",
    "dateOfBirth"
  ],
  "format": "json",
  "version": 1
}
```

### Sample Responses

#### 200 OK

新しく作成された Scan Prompt テンプレート。

```json
{
  "data": {
    "_id": "67a1b2c3d4e5f6a7b8c9d0e1",
    "name": "Custom CC Template",
    "code": "custom_cc_v1",
    "description": "Custom template for Colombian ID cards",
    "documentTypes": [
      "CC"
    ],
    "fields": [
      "firstName",
      "lastName",
      "documentNumber",
      "dateOfBirth"
    ],
    "prompt": "From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.",
    "format": "json",
    "system": false,
    "client": "68f18d25aafc7dbd2a0bd416",
    "active": true,
    "version": 1,
    "createdAt": "2026-12-09T12:00:00.000Z"
  }
}
```

#### 409 MissingParameter

プロンプトが 50 文字未満、または必須フィールドが不足しています。

```json
{
  "code": "MissingParameter",
  "message": "\"prompt\" length must be at least 50 characters long"
}
```

プレーンテキストの Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/ocr/scan-prompt/template
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 本文の必須項目: `name`、`code`、`prompt`（50 文字以上）、`documentTypes`（1～100 件）、`fields`（1～100 件）、`format`。
- 任意の本文項目: `description`、`project`、`version`。
