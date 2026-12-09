# FBI 背景核查

> 美国联邦调查局（FBI）背景核查服务。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/fbi-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/fbi`

通过 documentType 与 documentNumber，或直接使用 fullName，对 FBI 公开发布的记录进行检索。当存在匹配时，响应可包含身份字段以及指向该对象的 FBI 公开 URL。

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
    "documentNumber": "80251972",
    "fullName": "WILVER VILLEGAS PALOMINO",
    "firstName": "WILVER",
    "lastName": "VILLEGAS PALOMINO",
    "arrayName": [
      "WILVER",
      "VILLEGAS",
      "PALOMINO"
    ],
    "foundInFBI": true,
    "urlFBI": "https://www.fbi.gov/wanted/cei/wilver-villegas-palomino-"
  },
  "signature": {
    "dateTime": "June 28, 2022 12:36 PM",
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

- **身份核验：** 对照 FBI 公开信息核验证件。
- **合规审查：** 用于敏感岗位或交易的筛查。
- **欺诈预防：** 在建立合作关系之前确认身份。

### 备注

- 当存在公开的 FBI 页面时，会返回 `foundInFBI` 字段以及可选的 `urlFBI` 字段。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/fbi
```

- Query params: `documentType`, `documentNumber`, `fullName`
