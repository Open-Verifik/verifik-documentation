# すべての書類検証を一覧表示する

> すべての書類検証の一覧を取得します。フィルタリングとページ分割も利用できます
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/list-all-document-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/document-validations`

認証済みクライアントが所有する書類検証の一覧を、ページ分割とフィルター付きで取得します。status、documentType、validationMethod、type、inputMethod で絞り込み、関連エンティティを展開できます。

- 無料の読み取り呼び出し（0 クレジット）
- ページネーションと絞り込みに対応

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | ページ番号（`1` から開始）。 |
| `perPage` | `number` | No | `25` | 1 ページあたりの件数。 Example: `10`. |
| `populates[]` | `string[]` | No | — | 展開する関連エンティティ。 Values: `appRegistration`, `projectFlow`. |
| `where_status` | `string` | No | — | 検証ステータスで絞り込みます。 Values: `ASSESSING`, `ACTIVE`, `FAILED`, `NEEDS_MANUAL_VERIFICATION`, `NOT_FOUND`, `EXPIRED`, `ACTIVE_BUT_UNVERIFIED`. Example: `ACTIVE`. |
| `where_documentType` | `string` | No | — | 書類の種類で絞り込みます（例: `CC`、`driver_license`、`passport`）。 |
| `where_validationMethod` | `string` | No | — | 抽出／検証方法で絞り込みます。 Values: `MANUAL`, `OCR`, `SCAN_PROMPT`, `SCAN_STUDIO`, `SCAN_AGENT`. Example: `OCR`. |
| `where_type` | `string` | No | — | ワークフローの種類で絞り込みます。 Values: `validation`, `login`, `signup`, `ocr`, `demo`. |
| `where_inputMethod` | `string` | No | — | 撮影・入力方法で絞り込みます。 Values: `CAMERA`, `FILE_UPLOAD`, `NOT_SET`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_status": "ACTIVE",
  "where_documentType": "driver_license",
  "where_validationMethod": "OCR"
}
```

### Sample Responses

#### 200 OK

ページ分割された書類検証レコードの一覧。

```json
{
  "data": [
    {
      "_id": "document_validation_123456789",
      "documentType": "driver_license",
      "status": "ACTIVE",
      "validationMethod": "OCR",
      "country": "US",
      "documentData": {
        "firstName": "John",
        "lastName": "Doe",
        "documentNumber": "123456789"
      },
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 400 Invalid Params

```json
{
  "error": "Invalid query parameters",
  "message": "INVALID_PARAMETERS"
}
```

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/document-validations
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- クエリパラメータ: `page`、`perPage`、`populates[]`、`where_status`、`where_documentType`、`where_validationMethod`、`where_type`、`where_inputMethod`。
