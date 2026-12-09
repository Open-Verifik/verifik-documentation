# Peru - Ordem de captura veicular (SAT Lima)

> Consulte uma ordem de captura veicular do SAT de Lima pela placa via GET /v2/pe/vehiculo/captura-lima. Uma placa sem ordem ainda retorna HTTP 200.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/peru/captura-lima/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/captura-lima`

Consulte no SAT de Lima se uma placa tem ordem de captura na província de Lima. Uma placa sem ordem é uma resposta bem-sucedida: hasCaptureOrder é false e orders fica vazio. Quando há ordem, message traz o texto oficial do SAT e cada item de orders inclui concept, amount em soles, period e documentNumber. status só é preenchido quando…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa do veículo, de 5 a 8 letras ou dígitos, sem espaços. F1E120 tem ordem. V0R660 não. |
| `force` | `boolean` | No | — | Opcional. Envie true ou 1 para ignorar o resultado armazenado e consultar o SAT novamente. |

### Example Query

```json
{
  "plate": "F1E120",
  "force": "true"
}
```

### Sample Responses

#### Sem ordem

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

#### Com ordem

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

- A consulta cobre apenas a província de Lima.
- Envie `plate` sem espaços nem hífens (de 5 a 8 caracteres alfanuméricos).
- Uma placa sem ordem de captura ainda retorna **HTTP 200**. O **404** é apenas para uma placa que não tenha de 5 a 8 letras ou dígitos.
- `amount` é formatado em soles (`S/ 505.86`). `status` fica vazio quando o SAT não envia um estado.
- `F1E120` tem ordem de captura. `V0R660` não.
- Quando o SAT não pode ser consultado, a API retorna **409** com `Endpoint_out_of_service`.
- No **modo sandbox**, `ABC10001` tem ordem de captura e `ABC10002` não.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/captura-lima
```

- Query params: `plate`, `force`
