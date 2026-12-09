# 驾驶证（秘鲁）

> 通过 GET /v2/pe/driver-license 按 DNI 查询秘鲁驾驶证。返回官方记录中可用的类别、状态、有效期、限制及签发信息。
> Canonical docs: https://docs.verifik.co/verifik-zh/driver-validation/peru-driver-license/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/driver-license`

按 DNI 查询秘鲁 驾驶证（类别、状态、有效期、限制等）。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 证件类型。取值：DNI。 |
| `documentNumber` | `string` | Yes | — | DNI 号码（6–8 位数字）。 Example: `10000001`. |

### Example Query

```json
{
  "documentType": "DNI",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "10000001",
    "firstName": "MARIA ELENA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "hasLicensesA": true,
    "hasProcedureInProgress": false,
    "hasProcedureInProgressA": false,
    "hasProcedureInProgressB": false,
    "licenses": [
      {
        "licenseNumber": "R10000001",
        "licenseCategory": "A IIb",
        "licenseStatus": "Vigente",
        "expirationDate": "14/12/2027",
        "restrictions": "SIN RESTRICCIONES"
      }
    ],
    "procedures": [
      {
        "procedure": "Revalidación",
        "category": "A IIb",
        "status": "Vigente"
      }
    ],
    "regulatoryCourses": [
      {
        "hours": 6
      }
    ],
    "tickets": [],
    "sanctions": null
  },
  "signature": {
    "dateTime": "June 23, 2026 10:00 AM",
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

### 说明

- 仅支持 `documentType=DNI`。
- 若 `hasProcedureInProgressA` 或 `hasProcedureInProgressB` 表示存在正在办理的驾照手续，则 `hasProcedureInProgress` 为 `true`。
- **沙盒模式**：`documentNumber` **10000001**–**10000010**；`90040401` → **404**。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/pe/driver-license
```

- Query params: `documentType`, `documentNumber`
