# Scan Prompt テンプレートの一覧

> 利用可能な Scan Prompt テンプレートの一覧を取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/ocr-engines/scan-prompt/list-of-scan-prompt-templates/

### Endpoint

**GET** `https://api.verifik.co/v2/ocr/scan-prompt/templates`

利用可能な Scan Prompt テンプレートの一覧を取得します。クライアントには、自分のカスタムテンプレートと Verifik のシステムテンプレートが表示されます。

- 無料の読み取り呼び出し（0 クレジット）
- システムテンプレートとクライアントテンプレート

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | 書類の種類による任意のフィルター（例: `CC`、`DNI`）。 |

### Example Query

```json
{
  "documentType": "CC"
}
```

### Sample Responses

#### 200 OK

該当するシステムテンプレートとクライアントテンプレートの一覧。

```json
{
  "data": [
    {
      "_id": "template_id_123",
      "name": "CC - Escaneo de cédulas de Colombia",
      "description": "Template for scanning Colombian ID cards",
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
      "requiresBackSide": true,
      "system": true,
      "active": true,
      "version": 1
    },
    {
      "_id": "template_id_456",
      "name": "Custom CC Template",
      "description": "Custom template for CC documents",
      "documentTypes": [
        "CC"
      ],
      "fields": [
        "firstName",
        "lastName",
        "documentNumber"
      ],
      "prompt": "Extract these fields from the document: {{fields}} in {{format}} format.",
      "format": "json",
      "requiresBackSide": false,
      "system": false,
      "client": "client_id_789",
      "active": true,
      "version": 1
    }
  ]
}
```

#### 401 Unauthorized

Bearer トークンがないか無効です。

```json
{
  "error": "Unauthorized",
  "message": "UNAUTHORIZED"
}
```

## 機能

- **テンプレート管理**: 利用可能なすべてのテンプレートを取得
- **フィルタリング**: 書類の種類でテンプレートを絞り込みます
- **アクセス制御**: スーパー管理者はすべてのテンプレートを、クライアントは自分のテンプレートとシステムテンプレートを閲覧できます
- **システムテンプレート**: 設定済みのシステムテンプレートを利用できます
- **クライアントテンプレート**: クライアントが作成したカスタムテンプレートを利用できます

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/ocr/scan-prompt/templates
```

- ヘッダー: `Accept: application/json`、`Authorization: Bearer <token>`
- 任意のクエリパラメータ: `documentType`。
