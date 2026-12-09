# DEA 背景核查

> 筛查美国缉毒局（DEA）观察名单。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/dea-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/dea`

使用 documentType 与 documentNumber，或直接使用 fullName，对个人或机构在美国缉毒局（DEA）观察名单上进行筛查。该 API 会返回是否命中匹配，并在适用时返回指向 DEA 官方记录的 URL。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | 待请求的证件类型。 Example: `CC`. |
| `documentNumber` | `string` | No | — | 待查询的证件号码，不含空格或圆点。 Example: `80251972`. |
| `fullName` | `string` | No | — | 可不传 documentType 与 documentNumber，而直接传入个人或企业的姓名/名称。 |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80251972"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInDEA": true,
    "urlDEA": "https://www.dea.gov/fugitives/ismael-zambada-garcia"
  },
  "signature": {
    "dateTime": "June 28, 2022 11:41 AM",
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

> **INFO**
有关支持的**证件类型**及其专属必填参数的完整清单，请参阅 [证件类型](/background-check/document-types) 指南。

## API 参考

### 使用场景

- **监管合规：** 依据美国联邦法规筛查与 DEA 相关的风险标记。
- **欺诈预防：** 识别与管制物质执法记录相关的风险敞口。
- **KYC 与 AML：** 服务于医疗、制药、物流与金融行业的合规项目。

### 备注

- 当存在公开的 DEA 参考记录时，会返回 `foundInDEA` 字段以及可选的 `urlDEA` 字段。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/dea
```

- Query params: `documentType`, `documentNumber`, `fullName`
