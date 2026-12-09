# SISCONMP — 培训与备案记录

> 查询哥伦比亚 SISCONMP 登记的运输与货物相关培训记录。

> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/sisconmp-trainings/
### 端点

```
GET https://api.verifik.co/v2/co/sisconmp/trainings
```

在 **SISCONMP**（人员监控与管理系统）中核验**运输与货物从业人员**的**培训备案**。通过 **查询参数** 传入 **`documentType`**、**`documentNumber`**，可返回教育机构、课程名称、签发/有效期、证照状态等。

### 请求头

| 名称 | 值 |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 参数

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `documentType` | string | 是 | 证件类型：`CC`、`CE`、`PA` 之一。 |
| `documentNumber` | string | 是 | 参加者证件号码（无空格和句号）。 |

### 请求

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/sisconmp/trainings", {
  params: {
    documentType: "CC",
    documentNumber: "123456789",
  },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/sisconmp/trainings"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### 响应

#### 200

```json
{
  "data": {
    "DIVcodigHeadquarters": "11001000",
    "DIVnameHeadquarters": "BOGOTA",
    "NIDHeadquarters": "9131",
    "NIT_educationalInstitution": "901139908",
    "class": "",
    "dateExpedition": "2021/09/11",
    "dateExpeditionLicense": "2016/12/10",
    "descriptionClass": "",
    "documentNumber": "1030644022",
    "documentType": "CC",
    "expirationDate": "2023/09/11",
    "expirationDateLicense": "2026/12/10",
    "inactive": "No",
    "lastName": "URIBE SANCHEZ",
    "licenseNumber": "1030644022",
    "nameFile": "ejemplo",
    "nameHeadquarters": "INSTITUCION DE EDUCACION PARA EL TRABAJO Y EL DESARROLLO HUMANO CORPOIBEROAMERICANA S.A.S",
    "nameTraining": "CURSO BASICO",
    "names": "CHRISTIAN XAVIER",
    "numericalValueClass": "0",
    "typeTraining": "CURSO BASICO",
    "typeVehicle": ""
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "July 13, 2023 4:05 PM"}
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
  "message": "missing documentType. missing documentNumber"
}
```

### 说明

- SISCONMP 针对危险品运输相关人员的管理与监督。
- **CURSO BASICO** 为基础课程示例。
- 培训证明有有效期，可能需要续期。
- **`inactive: "No"`** 表示记录仍有效（示例）。
