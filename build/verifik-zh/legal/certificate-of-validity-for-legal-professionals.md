# 🇨🇴 法律专业人士资格证明（有效性）

> 查询哥伦比亚法律专业人士的注册与证明有效性（documentType 为 CC/CE，含 quality）。
> Canonical docs: https://docs.verifik.co/verifik-zh/legal/certificate-of-validity-for-legal-professionals/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/certificado/vigencia`

查询哥伦比亚法律专业人士证书与有效状态。在 query 中传入 documentType（仅 CC 或 CE）、documentNumber、quality（如 ABG、JUEZPAZ、LT）。字段 encalidad 与 API 返回拼写一致。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 仅 CC 或 CE。 |
| `documentNumber` | `string` | Yes | — | 要查询的证件号码。 Example: `123456789`. |
| `quality` | `string` | Yes | — | 职业类别代码（如 ABG、JUEZPAZ、LT）。 |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "quality": "ABG"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "certificado": "",
    "documentNumber": "123456789",
    "documentType": "CC",
    "encalidad": "Abogado",
    "estado": "Vigente",
    "fechaCreacion": "30/05/2014",
    "fechaExpedicion": "2014/05/30",
    "idHojaDeVida": "5757153a-0e73-e123-80f1-001234b16b17",
    "motivoNoVigencia": " - ",
    "numeroTarCarLice": "123456",
    "observacionesPenaAccesoria": null
  },
  "signature": {
    "dateTime": "April 5, 2024 2:17 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "CHKEH"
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
  "message": "校验错误（缺少或无效参数，或 documentType 不是 CC/CE）。"
}
```

### 说明

- **`documentType`** 仅接受 **`CC`** 与 **`CE`**（不接受 NIT）。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/certificado/vigencia
```

- Query params: `documentType`, `documentNumber`, `quality`
