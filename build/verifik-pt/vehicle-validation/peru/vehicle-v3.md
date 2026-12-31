# Peru — Informações de Veículo (v3)

> Consulte detalhes e dimensões técnicas de veículos peruanos por placa via GET /v3/pe/vehiculo/placa.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/peru/vehicle-v3/

### Endpoint

**GET** `https://api.verifik.co/v3/pe/vehiculo/placa`

O serviço v3 de Informações de Veículos do Peru retorna os dados cadastrais do veículo por plate, além da ficha técnica technicalSheet (engine, performance e dimensions, incluindo comprimento, largura, altura, entre-eixos, peso, tanque, portas e ocupantes) quando disponível.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Número da placa a consultar, sem espaços ou pontos. Example: `ABC123`. |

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
    "brand": "TOYOTA",
    "chasisSerial": "CH000001",
    "color": "PLATA METALICO",
    "engineSerial": "EN000001",
    "model": "COROLLA XLI",
    "office": "LIMA",
    "owners": [
      "SANDBOX OWNER"
    ],
    "plate": "ABC10001",
    "serial": "CH000001",
    "status": "EN CIRCULACION",
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.5L",
        "fuel": "GASOLINA",
        "powerHp": "105"
      },
      "performance": {
        "cityConsumption": "12 km/L",
        "highwayConsumption": "15 km/L"
      },
      "dimensions": {
        "length": "4630 mm",
        "width": "1780 mm",
        "height": "1435 mm",
        "wheelbase": "2700 mm",
        "curbWeight": "1280 kg",
        "fuelTank": "50 l",
        "doors": "4",
        "occupants": "5"
      }
    },
    "vin": "CH000001",
    "year": "2022"
  },
  "signature": {
    "dateTime": "November 13, 2026 5:43 PM",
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

### Notas

- `technicalSheet` (incluindo `dimensions`: `length`, `width`, `height`, `wheelbase`, `curbWeight`, `fuelTank`, `doors` e `occupants`) pode retornar `null` ou parcial caso não haja ficha técnica correspondente.
- Em **modo sandbox**, placas `ABC10001`–`ABC10010` retornam perfis estáveis de exemplo.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v3/pe/vehiculo/placa
```

- Parâmetros de consulta: `plate`
