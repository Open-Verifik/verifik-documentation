# 🇨🇱 智利 — 车辆 SOAP

> 按号牌和保单号查询智利车辆 SOAP 证书：状态、保险公司、车主、有效期及车辆信息。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/chile/vehicle-soap/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/vehicle-soap`

通过号牌（plate）和保单号（policyNumber；服务在 AACH 登记中使用后四位）查询。常见字段包括 status、insuranceCompany、ownerName、ownerRut、validFrom、validTo、brand、model、manufactureYear、engineNumber、premium — 适用于保险合规、车队接入和理赔流程。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 智利号牌（Patente），4–6 位字母数字。 Example: `HTRT86`. |
| `policyNumber` | `string` | Yes | — | 保单号；AACH SOAP 查询使用后四位。 Example: `94596506`. |

### Example Query

```json
{
  "plate": "HTRT86",
  "policyNumber": "94596506"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "status": "VIGENTE",
    "plate": "HTRT86",
    "policyNumber": "94596506",
    "vehicleType": "AUTOMOVIL",
    "brand": "TOYOTA",
    "model": "COROLLA",
    "manufactureYear": "2019",
    "engineNumber": "ENG123456",
    "folioNumber": "FOL789",
    "insuranceCompany": "MAPFRE",
    "ownerName": "JUAN PEREZ LOPEZ",
    "ownerRut": "12.345.678-9",
    "validFrom": "01/01/2026",
    "validTo": "31/12/2026",
    "premium": "$50.000"
  },
  "signature": {
    "dateTime": "June 30, 2026 12:00 PM",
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
  "message": "missing plate\n"
}
```

智利车辆 **SOAP**（*Seguro Obligatorio de Accidentes Personales*，强制人身意外保险）查询用于验证车辆的强制性人身意外保险。通过**号牌**和**保单号**从 AACH 登记获取保险公司、车主、有效期及车辆属性。

## 车辆 SOAP 查询

### 说明

- **沙盒模式：** 号牌 **`BBCC12`**–**`BBCC21`** 返回固定 SOAP 配置（`BBCC15` = **VENCIDO**）；**`HTRT86`** + **`policyNumber=94596506`** 返回演示配置；**`ERR404`** 返回 **404**；未映射号牌返回随机 **200**。
- **沙盒示例：** `BBCC12`/`94590001`（轿车，MAPFRE）、`BBCC18`/`94590007`（皮卡，CHUBB）、`HTRT86`/`94596506`（TOYOTA COROLLA 演示）。
- 智利**普通车辆**查询见 [🇨🇱 智利 — 车辆](/verifik-zh/vehicle-validation/chile)。
- 登记**可用性**因环境而异；故障可能返回 **409** 超时。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/cl/vehicle-soap
```

- Query params: `plate`, `policyNumber`
