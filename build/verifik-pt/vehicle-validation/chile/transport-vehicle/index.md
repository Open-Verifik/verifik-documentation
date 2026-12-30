# 🇨🇱 Chile — Transporte público

> Registro RNT de transporte público no Chile via GET /v2/cl/transport-vehicle.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/chile/transport-vehicle/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/transport-vehicle`

Registro RNT de transporte público no Chile via GET /v2/cl/transport-vehicle.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Chilean license plate. Example: `BBCC12`. |

### Example Query

```json
{
  "plate": "BBCC12"
}
```

### Sample Responses

#### 200

```json
{
  "data": {},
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

O serviço chileno de validação de veículos de transporte público permite consultar o registro **RNT** e obter detalhes do operador, do serviço e do veículo para placas de ônibus e transporte público.

## Consulta de transporte público

### Notas

- Sandbox: plates `BBCC12`–`BBCC21`; `ERR404` → 404.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/cl/transport-vehicle
```

- Parâmetros de consulta: `plate`
