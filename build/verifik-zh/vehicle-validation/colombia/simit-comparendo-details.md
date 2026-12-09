# 🇨🇴 SIMIT - 罚单详情

> 通过 GET /v2/co/simit/comparendo 查询单个 SIMIT comparendo 详情。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/simit-comparendo-details/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/comparendo`

本服务在提供证件、comparendo 编号和交通机关 ID 时，返回 单条 SIMIT comparendo 详情。它与 列表 端点 SIMIT - 罚款（GET /v2/co/simit/comparendos）配合使用。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC、CE、PA、PPT、NIT、RC、TI。 |
| `documentNumber` | `string` | Yes | — | 证件号码（无空格）。 Example: `10000001`. |
| `numeroComparendo` | `string` | Yes | — | SIMIT comparendo 编号。 Example: `2561200100010000000001`. |
| `idOrganismoTransito` | `string` | Yes | — | 交通机关标识符。 Example: `25612100`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001",
  "numeroComparendo": "2561200100010000000001",
  "idOrganismoTransito": "25612100"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "numeroComparendo": "2561200100010000000001",
    "idOrganismoTransito": "25612100",
    "direccionComparendo": "CARRERA 43A CON CALLE 10 EL POBLADO",
    "infractorComparendo": "ANDRES ACOSTA",
    "tipoVehiculo": "AUTOMOVIL",
    "servicioVehiculo": "Particular"
  },
  "signature": {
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

### 说明

- **列表** comparendos：[SIMIT - 罚款](/vehicle-validation/colombia/simit-fines)。
- Sandbox：CC `10000001`–`10000010`；`90040401` → 404。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/comparendo
```

- Query params: `documentType`, `documentNumber`, `numeroComparendo`, `idOrganismoTransito`
