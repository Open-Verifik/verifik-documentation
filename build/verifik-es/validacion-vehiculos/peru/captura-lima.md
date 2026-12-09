# Perú - Orden de Captura Vehicular (SAT Lima)

> Consulta la orden de captura vehicular del SAT de Lima por placa mediante GET /v2/pe/vehiculo/captura-lima. Una placa sin orden también responde HTTP 200.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/peru/captura-lima/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/captura-lima`

Consulta en el SAT de Lima si una placa tiene orden de captura en la provincia de Lima. Una placa sin orden es una respuesta exitosa: hasCaptureOrder es false y orders queda vacío. Cuando hay orden, message trae el texto oficial del SAT y cada elemento de orders incluye concept, amount en soles, period y documentNumber. status se llena…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa del vehículo, de 5 a 8 letras o dígitos, sin espacios. F1E120 tiene orden. V0R660 no. |
| `force` | `boolean` | No | — | Opcional. Envía true o 1 para omitir el resultado guardado y consultar de nuevo al SAT. |

### Example Query

```json
{
  "plate": "F1E120",
  "force": "true"
}
```

### Sample Responses

#### Sin orden

```json
{
  "data": {
    "hasCaptureOrder": false,
    "message": "El vehículo de placa V0R660 no tiene orden de captura en la provincia de Lima.",
    "orders": [],
    "plate": "V0R660",
    "reportDate": "17/11/2026"
  },
  "signature": {
    "message": "Certified by Verifik.co"
  }
}
```

#### Con orden

```json
{
  "data": {
    "hasCaptureOrder": true,
    "message": "El vehículo de placa F1E120 TIENE ORDEN DE CAPTURA por los siguientes conceptos:",
    "orders": [
      {
        "concept": "Imp. Vehicular",
        "amount": "S/ 505.86",
        "status": "",
        "period": "2016",
        "documentNumber": "11614986590",
        "date": "",
        "plate": "F1E120"
      }
    ],
    "plate": "F1E120",
    "reportDate": "17/11/2026"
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
  "message": "Placa no encontrada"
}
```

#### 409

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

### Notas

- La consulta cubre solo la provincia de Lima.
- Envía `plate` sin espacios ni guiones (de 5 a 8 caracteres alfanuméricos).
- Una placa sin orden de captura igual responde **HTTP 200**. El **404** es solo para una placa que no tenga de 5 a 8 letras o dígitos.
- `amount` va en soles (`S/ 505.86`). `status` queda vacío cuando el SAT no envía un estado.
- `F1E120` tiene orden de captura. `V0R660` no.
- Si no se puede consultar el SAT, la API responde **409** con `Endpoint_out_of_service`.
- En **modo sandbox**, `ABC10001` tiene orden de captura y `ABC10002` no.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/captura-lima
```

- Query params: `plate`, `force`
