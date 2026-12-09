# 秘鲁 — 车辆保险

> 秘鲁车辆 SOAT 保险（v2/pe/vehiculo/soat）。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/peru/vehicle-insurance/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/soat`

本服务可返回秘鲁车辆的保险状态信息。返回内容包括保险公司名称、保单起止日期、车辆牌号、保单号、用途类型、车辆类别及保单状态等。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 待查询的车牌，不含空格或圆点。 Example: `ABC123`. |

### Example Query

```json
{
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "ABC123",
    "soat": {
      "ConsultarSoatResult": {
        "NombreCompania": "Interseguro",
        "FechaInicio": "27/04/2022",
        "FechaFin": "27/04/2023",
        "Placa": "ABC123",
        "NúmeroPoliza": "000000000000000000001",
        "NombreUsovehiculo": "PARTICULAR",
        "NombreClasevehiculo": "AUTOMOVIL",
        "Estado": "VIGENTE",
        "CodigoUnicoPoliza": "0000000000000000000000008",
        "CodigoSBSAseguradora": "001",
        "FechaControlPolicial": "26/04/2022"
      }
    }
  },
  "signature": {
    "dateTime": "July 19, 2022 3:08 PM",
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

## 使用场景

- **SOAT 核验**：核验机动车强制责任险（SOAT）的当前状态。
- **保险服务**：核验有效保单与到期日。
- **交通管控**：核验是否符合强制保险要求。
- **运输企业**：核验车队车辆的保险情况。
- **合规核验**：确认保单的有效性。

## 功能特性

- ✅ 按车牌查询。
- ✅ 完整的 SOAT 保单信息。
- ✅ 保险公司名称。
- ✅ 保单起止日期。
- ✅ 保单状态（VIGENTE/已失效）。
- ✅ 保单唯一编码。
- ✅ SBS 保险公司代码。
- ✅ 警方控制日期。
- ✅ 响应由 Verifik.co 认证。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/soat
```

- Query params: `plate`
