# Espanha

> Consulte dados de registro de veículos na Espanha pela placa (matrícula) via Verifik.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/spain/

### Endpoint

**GET** `https://api.verifik.co/v2/es/vehicle`

Retorna informações de veículo para uma placa de registro espanhola, incluindo campos como marca, modelo, ano e tipo de veículo quando há correspondência.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa a ser consultada (sem espaços). Example: `5684CCD`. |

### Example Query

```json
{
  "plate": "5684CCD"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "5684CCD",
    "brand": "MAKE",
    "model": "MODEL",
    "year": "2020",
    "vehicleType": "SEDAN"
  },
  "signature": {
    "dateTime": "April 8, 2026 11:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "VHCL1"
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
  "message": "plate format invalid."
}
```

## Casos de uso

- **Seguros e subscrição**: confirmar atributos do veículo a partir da placa.
- **Marketplaces e logística**: validar veículos de frota ou listados.
- **Conformidade**: apoiar verificações vinculadas a veículos registrados na Espanha.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/es/vehicle
```

- Parâmetros de consulta: `plate`
