# 波哥大 — Pico y Placa

> 查询哥伦比亚波哥大登记车辆的 Pico y Placa（尾号限行）实时信息。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/vehicle-validation-colombia-bogota-pico-y-placa/

### Endpoint

**GET** `https://api.verifik.co/v2/co/vehiculo/pico-y-placa`

针对在波哥大登记的车辆，获取 Pico y Placa（按号牌末位限行）的实时信息。若 plate 存在例外（残障等获批情形），响应中可能包含相关信息。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 待查车牌（无空格，波哥大号牌格式）。 Example: `ABC123`. |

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
    "placa": "ABC123",
    "causalExcepcion": "Discapacidad - Documento #: 12345678",
    "activoDesde": "16-06-2022 07:00:28 PM",
    "estado": "ACTIVO",
    "detalles": {
      "informaciónDeLaExcepcion": [
        "Tipo Excepción: Discapacidad",
        "Descripción: vehiculos de personas con discapacidad.Automotores que transporten o sean conducidos por personas con discapacidad permanente, cuya condición motora, sensorial o mental limite su movilidad, siempre y cuando cumplan las normas establecidas.",
        "Fecha Registro: 16-06-2022 05:25:29 PM"
      ],
      "observaciones": [
        "Información validada ante en RUNT. "
      ],
      "informaciónDeLaPersonaEnCondicionDeDiscapacidad": [
        "Nombres: MATEO VERIFIK",
        "No. Documento: 1112345678"
      ],
      "informaciónDelvehiculo": [
        "Placa: EHO820",
        "ACTIVO"
      ]
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 23, 2022 10:55 AM"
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
  "message": "missing plate"
}
```

### 说明

- 仅适用于在**波哥大**登记的车辆。
- 限行依据号牌**末位数字**。
- 存在**特别许可**（残障、应急等）时可能作为例外返回。
- **`ACTIVO`** 表示例外当前有效（示例）。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/vehiculo/pico-y-placa
```

- Query params: `plate`
