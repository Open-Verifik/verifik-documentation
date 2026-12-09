# RUNT — 按车牌查询车辆（简化）

> 通过哥伦比亚 RUNT 使用车牌与车主证件号查询核心车辆信息。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/runt-vehicle-by-plate-simplified/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-plate-simplified`

RUNT 简化版车辆核查，侧重法律与物理层面的关键状态（相比完整版载荷更小）。通过 查询参数 传入 documentType、documentNumber、plate。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 车主证件类型：CC、CE、PA、NIT 之一。 |
| `documentNumber` | `string` | Yes | — | 车主证件号码（无空格和句号）。 Example: `123456789`. |
| `plate` | `string` | Yes | — | 待查车牌（按 API 校验规则通常为 5–9 位）。 Example: `ABC123`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentNumber": "31527228",
    "documentType": "CC",
    "plate": "WHH662",
    "vehicle": {
      "capacidadCarga": "0 KILO",
      "cilindraje": "4500",
      "clasificacion": "AUTOMOVIL",
      "color": "BLANCO VERDE",
      "diasMatriculado": "6686",
      "esRegrabadoChasis": "NO",
      "esRegrabadoMotor": "NO",
      "esRegrabadoSerie": "SI",
      "esRegrabadoVin": "NO",
      "homologaciones": [],
      "idTipoServicio": "2",
      "linea": "T 45",
      "marca": "MAZDA",
      "modelo": "1999",
      "mostrarSolicitudes": "SI",
      "noChasis": "T45LB00445",
      "noPlaca": "WHH662",
      "numRegraSerie": "T45LB9900385RG",
      "organismoTransito": "STRIA DE TTOyTTE MEDELLIN",
      "pasajerosSentados": "30",
      "pesoBruto": null,
      "prendas": "NO",
      "puertas": "2",
      "repotenciado": "NO",
      "seguridadEstado": "NO",
      "tarjetaServicio": "SI",
      "tieneLTImportacion": true,
      "tipoCarroceria": "CERRADA",
      "tipoCombustible": "DIESEL",
      "tipoServicio": "Público",
      "toneladas": "0.00",
      "validacionDIAN": "Exitoso",
      "vehiculoEnsenanza": "NO",
      "verValidaDIAN": false
    }
  },
  "signature": {
    "dateTime": "October 10, 2025 8:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "GVMFW"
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
  "message": "missing documentType. missing documentNumber. missing plate"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC, CE, PA, NIT]"
}
```

#### 409 (3)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

### 说明

- **简化响应**，不包含保险、年检等完整历史（与详细接口不同）。
- **ACTIVO** 表示登记有效、可上路运营的示例状态。
- 可用 **VIN**、底盘号等识别车辆。
- 适合快速核验与通行管控。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-plate-simplified
```

- Query params: `documentType`, `documentNumber`, `plate`
