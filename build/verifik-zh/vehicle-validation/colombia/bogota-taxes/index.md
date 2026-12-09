# 波哥大 — 车辆税费

> 通过车主证件与车牌查询哥伦比亚波哥大登记车辆的税务义务与欠税状态。

> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/bogota-taxes/
### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/vehicle/tax
```

查询波哥大登记车辆的税务义务信息。须通过 **查询参数** 提供车主的 **`documentType`**、**`documentNumber`** 以及车辆 **`plate`**。响应包含车辆详情及各财政年度的义务状态。

### 请求头（Headers）

| 名称 | 取值 |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 参数（Parameters）

| 名称 | 类型 | 必填 | 描述 |
| --- | --- | --- | --- |
| `plate` | string | 是 | 待查询车牌，5–6 位，不含空格或圆点。 |
| `documentNumber` | string | 是 | 证件号码，不含空格或圆点。 |
| `documentType` | string | 是 | 证件类型。允许：`CC`、`NIT`。 |

### 请求（Request）

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/bogota/vehicle/tax", {
  params: {
    plate: "ABC123",
    documentType: "CC",
    documentNumber: "123456789"
  },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/bogota/vehicle/tax"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "ABC123", "documentType": "CC", "documentNumber": "123456789"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### 响应（Response）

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
  "signature": {"message": "Certified by Verifik.co", "dateTime": "July 3, 2024 3:59 PM"},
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
