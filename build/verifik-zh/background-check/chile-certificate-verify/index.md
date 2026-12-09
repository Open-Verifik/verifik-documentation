# 民事登记处证明核验（智利）

> 通过 GET /v2/cl/registro-civil/certificado，使用 folio 和验证码（Código Verificador）核验智利 Registro Civil（SRCEI）证明。返回 PDF 元数据及有罪判决登记详情（如有）。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/chile-certificate-verify/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/registro-civil/certificado`

使用 folio 和 验证码（Código Verificador）核验 Registro Civil（SRCEI） 证明。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `folio` | `string` | Yes | — | 证明 folio（10–15 位）。示例：50070080804。 |
| `verificationCode` | `string` | Yes | — | 验证码。示例：2aacbb9a636a。 |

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

## API 参考

### 说明

- `folio`：**10 至 15** 位字符。
- **沙盒模式**：`folio=50070080804`，`verificationCode=2aacbb9a636a`；`folio=9004040100001` → **404**。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/cl/registro-civil/certificado
```

- Query params: `folio`, `verificationCode`
