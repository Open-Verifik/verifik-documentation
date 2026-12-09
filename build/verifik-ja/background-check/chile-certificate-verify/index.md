# Registro Civil 証明書照合（チリ）

> GET /v2/cl/registro-civil/certificado により folio と検証コード（Código Verificador）でチリ Registro Civil（SRCEI）証明書を照合します。PDFメタデータと有罪判決登録の詳細を返します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/chile-certificate-verify/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/registro-civil/certificado`

folio と 検証コード（Código Verificador）を使用して Registro Civil（SRCEI） 証明書を照合します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `folio` | `string` | Yes | — | 証明書 folio（10〜15 文字）。例: 50070080804. |
| `verificationCode` | `string` | Yes | — | 検証コード。例: 2aacbb9a636a. |

### Example Query

```json
{
  "folio": "50070080804",
  "verificationCode": "2aacbb9a636a"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "response": "Certificado verificado correctamente",
    "urlPDF": "https://www.registrocivil.cl/OficinaInternet/verificacion/sandbox-50070080804.pdf",
    "pdfBase64": "JVBERi0xLjMKJeLjz9MKMSAwIG9iago8PC9UeXBlL0NhdGFsb2cv...",
    "verificationCode": "2aacbb9a636a",
    "folio": "50070080804",
    "details": {
      "name": "JUAN CARLOS PEREZ GONZALEZ",
      "run": "12.345.678-9",
      "dateOfBirth": "15/08/1985",
      "registers": [
        {
          "register": "Registro General de Condenas",
          "run": "12.345.678-9",
          "fines": "No registra anotaciones"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "June 23, 2026 10:00 AM",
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
  "message": "missing folio\n. missing verificationCode\n"
}
```

## API リファレンス

### 備考

- `folio`: **10〜15** 文字。
- **サンドボックスモード**: `folio=50070080804`、`verificationCode=2aacbb9a636a`; `folio=9004040100001` → **404**。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/cl/registro-civil/certificado
```

- Query params: `folio`, `verificationCode`
