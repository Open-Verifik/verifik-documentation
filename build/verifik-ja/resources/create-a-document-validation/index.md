# 書類検証を作成

> POST /v2/document-validations を使用して新しいスタンドアロン書類検証レコードを作成します。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/create-a-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations`

documentType、documentNumber、書類画像の URL、および任意の Webhook／リダイレクトのメタデータを指定して、認証済みクライアントに新しい書類検証レコードを直接作成します。ホスト型 SmartEnroll のオンボーディングセッションについては、POST /v2/document-validations/app-registration をご覧ください。

- サーバー間での直接作成
- Webhook とリダイレクトに対応

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 書類の種類のコード（例: `CC`、`DNI`、`INE`、`PA`）。 |
| `documentNumber` | `string` | No | — | 検証レコードに関連付けられた書類番号。 Example: `1234567890`. |
| `type` | `string` | No | `validation` | 検証ワークフローの種類。 Values: `validation`, `login`, `signup`, `ocr`, `demo`. Example: `validation`. |
| `url` | `string` | No | — | 書類画像の HTTPS URL（任意）。 Example: `https://storage.verifik.co/docs/front.jpg`. |
| `redirectUrl` | `string` | No | — | 検証完了後のリダイレクト URL（任意）。 Example: `https://example.com/kyc/complete`. |
| `webhookUrl` | `string` | No | — | Webhook コールバック URL（任意）。 Example: `https://example.com/webhooks/verifik`. |
| `requires2FA` | `boolean` | No | `false` | 二要素認証が必要かどうか。 |

### Example Request Body

```json
{
  "documentType": "CC",
  "documentNumber": "1234567890",
  "type": "validation",
  "redirectUrl": "https://example.com/kyc/complete",
  "webhookUrl": "https://example.com/webhooks/verifik",
  "requires2FA": false
}
```

### Sample Responses

#### 200 OK

新しく作成された書類検証レコード。

```json
{
  "data": {
    "_id": "67a2b3c4d5e6f7a8b9c0d1e2",
    "client": "68f18d25aafc7dbd2a0bd416",
    "documentType": "CC",
    "documentNumber": "1234567890",
    "type": "validation",
    "status": "ASSESSING",
    "requires2FA": false,
    "redirectUrl": "https://example.com/kyc/complete",
    "webhookUrl": "https://example.com/webhooks/verifik",
    "createdAt": "2026-12-09T14:00:00.000Z",
    "updatedAt": "2026-12-09T14:00:00.000Z"
  }
}
```

#### 401 Unauthorized

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 409 MissingParameter

```json
{
  "code": "MissingParameter",
  "message": "Missing required fields"
}
```

## 関連エンドポイント

- For SmartEnroll App Registration document scanning (front/back Base64 OCR + Colombian barcode cross-check), use [Create an App Registration Document Validation](/verifik-ja/resources/app-registrations/create-an-app-registration-document-validation).
- 既存の検証に対して政府の公式記録による氏名検証を行うには、[氏名検証を作成する](/verifik-ja/resources/create-a-name-validation)を使用してください。

プレーンテキストの Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/document-validations
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 本文パラメータ: `documentType`、`documentNumber`、`type`（`validation` | `login` | `signup` | `ocr` | `demo`）、`url`、`redirectUrl`、`webhookUrl`、`requires2FA`。
