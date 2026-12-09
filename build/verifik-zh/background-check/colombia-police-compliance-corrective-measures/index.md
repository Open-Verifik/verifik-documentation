# 警方矫正措施合规核查

> 核查哥伦比亚个人是否对警方下发的矫正措施保持合规。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/colombia-police-compliance-corrective-measures/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/rnmc`

警方 RNMC 服务用于核查某人是否存在尚未履行的矫正措施。提交姓名、证件类型、证件号码及核查日期后，可获取与待履行矫正措施相关的详细信息。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 证件类型。允许取值：CC、CE。 |
| `documentNumber` | `string` | Yes | — | 待查询人员的证件号码，不含空格或圆点。 Example: `123456789`. |
| `date` | `string` | Yes | — | 证件签发日期，格式：DD/MM/YYYY。 Example: `10/10/2020`. |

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
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "correctiveMeasures": [
      {
        "attribution": "INSPECTOR DE POLICÍA",
        "address": "KR 12 26 25",
        "status": "IMPONER O RATIFICAR MEDIDA",
        "measure": "Multa General Tipo 2",
        "referredTo": "INSPECCION PERMANENTE TURNO 3"
      }
    ],
    "date": "22/07/2005",
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "MATEO",
    "fullName": "MATEO VERIFIK",
    "lastName": "VERIFIK",
    "records": [
      {
        "date": "16/12/2023 01:46:37 p. m.",
        "department": "CALDAS",
        "file": "17-001-6-2023-20697",
        "format": "002",
        "identification": "123456789",
        "municipality": "MANIZALES",
        "offender": "MATEO VERIFIK"
      }
    ]
  },
  "signature": {
    "dateTime": "April 18, 2024 6:33 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "12NC7"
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
  "message": "documentType must be one of: [CC,CE]"
}
```

> **INFO**
有关支持的**证件类型**及其专属必填参数的完整清单，请参阅 [证件类型](/background-check/document-types) 指南。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/policia/rnmc
```

- Query params: `documentType`, `documentNumber`, `date`
