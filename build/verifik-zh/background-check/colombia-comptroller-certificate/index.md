# 审计长（Contraloría）证明

> 通过提交证件类型与号码，本服务可核验哥伦比亚总审计长（Contraloría General de Colombia）签发的良好行为证明，并返回查询日期及以 base64 编码的 PDF 证明文件。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/colombia-comptroller-certificate/

### Endpoint

**GET** `https://api.verifik.co/v2/co/contraloria/certificado`

通过提交证件类型与号码，本服务可核验哥伦比亚总审计长（Contraloría General de Colombia）签发的良好行为证明，并返回查询日期及以 base64 编码的 PDF 证明文件。该服务非常适合用于快速确认某哥伦比亚企业或个人的合规状态。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 证件类型。允许取值：CC、CE、PA、PEP。 |
| `documentNumber` | `string` | Yes | — | 待查询人员的证件号码，不含空格或圆点。 Example: `123456789`. |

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

#### 409（缺少参数）

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409（无效的证件类型）

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC, CE, PA, PEP]"
}
```

> **INFO**
有关支持的**证件类型**及其专属必填参数的完整清单，请参阅 [证件类型](/background-check/document-types) 指南。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/contraloria/certificado
```

- Query params: `documentType`, `documentNumber`
