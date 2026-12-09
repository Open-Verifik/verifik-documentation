# OFAC 背景核查

> OFAC 背景核查服务。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/ofac-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/ofac`

通过 documentType 与 documentNumber，或直接使用 fullName，对个人或机构是否出现在美国财政部海外资产控制办公室（OFAC）特别指定国民（SDN）与被冻结人员名单中进行核查。返回结果可用于制裁合规、贸易筛查及 KYC/AML 流程。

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

#### 200（未在 OFAC 中找到）

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "80927603",
    "fullName": "MATEO ANDRES VERIFIK",
    "firstName": "MATEO ANDRES",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "ANDRES",
      "VERIFIK"
    ],
    "foundInOFAC": false,
    "details": {}
  },
  "signature": {
    "dateTime": "June 27, 2025 4:33 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "U4RBQ"
}
```

#### 200（在 OFAC 中找到）

```json
{
  "data": {
    "documentType": "CURP",
    "documentNumber": "VILJ580411HSLLRN09",
    "fullName": "JUAN CARLOS VILLEGAS LOERA",
    "firstName": "JUAN CARLOS",
    "lastName": "VILLEGAS LOERA",
    "arrayName": [
      "JUAN",
      "CARLOS",
      "VILLEGAS",
      "LOERA"
    ],
    "foundInOFAC": true,
    "details": {
      "fullLink": "https://sanctionssearch.ofac.treas.gov/Details.aspx?id=15785",
      "type": "Individual",
      "list": "SDN",
      "lastName": "VILLEGAS LOERA",
      "program": "SDNTK",
      "firstName": "Juan Carlos",
      "nationality": "",
      "title": "",
      "citizenship": "",
      "dateOfBirth": "11 Apr 1958",
      "placeOfBirth": "Culiacan, Sinaloa, Mexico",
      "remarks": "(Linked To: BUENOS AIRES SERVICIOS, S.A. DE C.V.; Linked To: ESTACIONES DE SERVICIOS CANARIAS, S.A. DE C.V.; Linked To: GASODIESEL Y SERVICIOS ANCONA, S.A. DE C.V.; Linked To: GASOLINERA ALAMOS COUNTRY, S.A. DE C.V.; Linked To: GASOLINERA Y SERVICIOS VILLABONITA, S.A. DE C.V.; Linked To: PETROBARRANCOS, S.A. DE C.V.; Linked To: SERVICIOS CHULAVISTA, S.A. DE C.V.)",
      "identifications": [
        {
          "type": "C.U.R.P.",
          "idNumber": "VILJ580411HSLLRN09",
          "country": "Mexico",
          "issueDate": null,
          "expireDate": null
        }
      ],
      "addresses": [
        {
          "address": "Calle Golfo de California No. 1635",
          "city": "Culiacan",
          "stateOrProvince": "Sinaloa",
          "postalCode": "",
          "country": "Mexico"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "June 27, 2025 4:48 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1LMO7"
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
  "message": "documentType must be one of: [DNIAR]"
}
```

> **INFO**
有关支持的**证件类型**及其专属必填参数的完整清单，请参阅 [证件类型](/background-check/document-types) 指南。

## API 参考

### 使用场景

- **制裁合规：** 避免与受 OFAC 制裁的对象发生业务往来。
- **风险缓释：** 降低因违反美国及国际贸易规则而产生的处罚风险。
- **KYC 与 AML：** 加强银行、保险、房地产等行业的客户筛查。

### 备注

- 响应包含 `foundInOFAC` 字段；若命中，还可包含 OFAC 的详细元数据，例如指向 SDN 条目的 `fullLink`。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/ofac
```

- Query params: `documentType`, `documentNumber`, `fullName`
