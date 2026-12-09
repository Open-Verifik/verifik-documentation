# Contraloría 証明書

> 本サービスでは、文書タイプと文書番号を入力するだけで、コロンビア会計検査院（Contraloría General de Colombia）が発行する善行証明書を検証できます。照会日と base64 エンコードされた PDF 証明書が返却されます。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/colombia-comptroller-certificate/

### Endpoint

**GET** `https://api.verifik.co/v2/co/contraloria/certificado`

本サービスでは、文書タイプと文書番号を入力するだけで、コロンビア会計検査院（Contraloría General de Colombia）が発行する善行証明書を検証できます。照会日と base64 エンコードされた PDF 証明書が返却されます。コロンビアの企業や個人が良好な状態にあることを迅速に確認するのに最適です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 文書タイプ。許可される値: CC, CE, PA, PEP。 |
| `documentNumber` | `string` | Yes | — | 照会対象者の文書番号。スペースやドットを含めずに入力してください。 Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1020729123",
    "searchDate": "2022-03-22T15:37:23.487Z",
    "pdfBase64": "data:application/pdf;base64,STRING_BASE_64"
  },
  "signature": {
    "dateTime": "March 22, 2022 4:37 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (パラメーター不足)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (不正な文書タイプ)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC, CE, PA, PEP]"
}
```

> **INFO**
対応する **文書タイプ** とそれぞれの必須パラメーターの一覧については、[文書タイプ](/background-check/document-types) ガイドをご参照ください。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/contraloria/certificado
```

- Query params: `documentType`, `documentNumber`
