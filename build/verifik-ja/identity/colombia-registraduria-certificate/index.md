# 🇨🇴 コロンビア — 選挙管理庁 身分証明書有効性証明（CC）

> CC番号と発行日で Registraduría の公式有効性証明書（PDF）を取得します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/colombia-registraduria-certificate/

### Endpoint

**GET** `https://api.verifik.co/v2/co/registraduria/certificado`

CC（市民権 ID） 専用です。本番では documentType=CC、documentNumber、発行日 date（DD/MM/YYYY）が必須です。同じフィールドで POST JSON も利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC のみ。 |
| `documentNumber` | `string` | Yes | — | スペース・句読点なしの CC 番号。 Example: `123456789`. |
| `date` | `string` | Yes | — | 書類 発行日 DD/MM/YYYY。 Example: `10/10/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "10/10/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "codigoVerificacion": "ABC123XYZ",
    "novedad": "VIGENTE",
    "pdfBase64": "JVBERi0xLjQK...",
    "documento": {
      "cedula": "123456789",
      "fechaExpedicion": "10/10/2020",
      "lugarExpedicion": "BOGOTA D.C.",
      "nombre": "JUAN PEREZ"
    }
  },
  "signature": {
    "dateTime": "August 23, 2022 11:42 AM",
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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "date format required: DD/MM/YYYY\n"
}
```

### 備考（Notes）

- **`date`** は **発行日**です（生年月日ではありません）。
- **`GET`** / **`POST`** は同じハンドラです。
- **pdfBase64** に個人情報が含まれる場合があります。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/certificado
```

- Query params: `documentType`, `documentNumber`, `date`
