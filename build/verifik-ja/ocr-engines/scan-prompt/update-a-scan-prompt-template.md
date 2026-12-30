# Scan Prompt テンプレートの更新

> 既存の Scan Prompt テンプレートを更新します
> Canonical docs: https://docs.verifik.co/verifik-ja/ocr-engines/scan-prompt/update-a-scan-prompt-template/

### Endpoint

**PUT** `https://api.verifik.co/v2/ocr/scan-prompt/template/{id}`

既存の Scan Prompt テンプレートを更新します。クライアントは自分のカスタムテンプレートを更新できますが、システムテンプレートは保護されています。

- クライアント所有のテンプレートのみ
- システムテンプレートを保護

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 更新するテンプレートの一意の ObjectId。 Example: `template_id_123`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | テンプレート名。 Example: `Updated CC Template`. |
| `description` | `string` | No | — | テンプレートの説明。 Example: `Updated description`. |
| `prompt` | `string` | No | — | プロンプトのテキスト（`50` 文字以上）。 |
| `documentTypes` | `string[]` | No | — | このテンプレートを適用する書類の種類の配列。 |
| `fields` | `string[]` | No | — | 抽出するフィールドの配列。 |
| `format` | `string` | No | — | 出力形式（例: `json`）。 |
| `requiresBackSide` | `boolean` | No | — | テンプレートに裏面画像が必要かどうか。 |
| `active` | `boolean` | No | — | テンプレートが有効かどうか。 |

### Example Path Parameters

```json
{
  "id": "template_id_123"
}
```

### Example Request Body

```json
{
  "name": "Updated CC Template",
  "description": "更新後の説明",
  "prompt": "From the provided image, extract the following fields: {{fields}} in {{format}} format.",
  "documentTypes": [
    "CC"
  ],
  "fields": [
    "firstName",
    "lastName",
    "documentNumber"
  ],
  "format": "json",
  "requiresBackSide": false,
  "active": true
}
```

### Sample Responses

#### 200 OK

更新された Scan Prompt テンプレート。

```json
{
  "data": {
    "_id": "template_id_123",
    "name": "Updated CC Template",
    "description": "Updated description",
    "documentTypes": [
      "CC"
    ],
    "fields": [
      "firstName",
      "lastName",
      "documentNumber"
    ],
    "prompt": "From the provided image, extract the following fields: {{fields}} in {{format}} format.",
    "format": "json",
    "requiresBackSide": false,
    "system": false,
    "client": "client_id_789",
    "active": true,
    "version": 1,
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

#### 403 Forbidden

システムテンプレートを変更しようとしました。

```json
{
  "code": "FORBIDDEN",
  "message": "Clients cannot update system templates"
}
```

#### 404 Not Found

テンプレート ID が見つかりません。

```json
{
  "code": "NOT_FOUND",
  "message": "Template not found"
}
```

## 機能

- **テンプレートの更新**: 既存テンプレートのプロパティを更新
- **アクセス制御**: クライアントは自分のテンプレートのみ更新できます
- **システムテンプレートの保護**: クライアントはシステムテンプレートを更新できません
- **柔軟な更新**: 必要に応じて任意のテンプレートプロパティを更新

プレーンテキスト Markdown リファレンス

### エンドポイント

```
PUT https://api.verifik.co/v2/ocr/scan-prompt/template/{id}
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- パスパラメータ: `id`（必須）。本文パラメータ: `name`、`description`、`prompt`、`documentTypes`、`fields`、`format`、`requiresBackSide`、`active`。
