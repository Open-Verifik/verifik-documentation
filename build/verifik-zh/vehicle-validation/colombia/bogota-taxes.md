# 波哥大 — 车辆税费

> 通过车主证件与车牌查询哥伦比亚波哥大登记车辆的税务义务与欠税状态。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/bogota-taxes/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/vehicle/tax`

查询波哥大登记车辆的税务义务信息。须通过 查询参数 提供车主的 documentType、documentNumber 以及车辆 plate。响应包含车辆详情及各财政年度的义务状态。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 待查询车牌，5–6 位，不含空格或圆点。 Example: `ABC123`. |
| `documentNumber` | `string` | Yes | — | 证件号码，不含空格或圆点。 Example: `123456789`. |
| `documentType` | `string` | Yes | — | 证件类型。允许：CC、NIT。 Values: `CC`, `NIT`. |

### Example Query

```json
{
  "plate": "ABC123",
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "details": "",
    "documentNumber": "123456789",
    "documentType": "CC",
    "obligation": {
      "vehicle": [
        {
          "brand": "MAZDA",
          "form": "2020003010100010240",
          "linea": "050365",
          "model": "2021",
          "obligation": "1.080.000",
          "obligationStatus": "Moroso",
          "plate": "ABC123",
          "reference": "0000020034588543",
          "taxableYear": "2020",
          "totalToPay": "1.080.000"
        }
      ]
    },
    "plate": "ABC123"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 3, 2024 3:59 PM"
  },
  "id": "5P20N"
}
```

#### 400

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
  "message": "missing plate"
}
```

### 说明

- **`CC`** 表示哥伦比亚公民身份证；**`NIT`** 表示税务识别号（个人或法人）。
- **`obligationStatus`** 为 **Moroso** 时表示尚有未缴税款。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/vehicle/tax
```

- Query params: `plate`, `documentNumber`, `documentType`
