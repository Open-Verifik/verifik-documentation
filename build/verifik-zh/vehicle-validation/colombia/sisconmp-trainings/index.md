# SISCONMP — 培训与备案记录

> 查询哥伦比亚 SISCONMP 登记的运输与货物相关培训记录。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/sisconmp-trainings/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sisconmp/trainings`

在 SISCONMP（人员监控与管理系统）中核验运输与货物从业人员的培训备案。通过 查询参数 传入 documentType、documentNumber，可返回教育机构、课程名称、签发/有效期、证照状态等。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 证件类型：CC、CE、PA 之一。 |
| `documentNumber` | `string` | Yes | — | 参加者证件号码（无空格和句号）。 Example: `123456789`. |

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
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 13, 2023 4:05 PM"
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
  "message": "missing documentType. missing documentNumber"
}
```

### 说明

- SISCONMP 针对危险品运输相关人员的管理与监督。
- **CURSO BASICO** 为基础课程示例。
- 培训证明有有效期，可能需要续期。
- **`inactive: "No"`** 表示记录仍有效（示例）。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/sisconmp/trainings
```

- Query params: `documentType`, `documentNumber`
