# 🇪🇨 Equador — Verificação de veículo

> Consulte detalhes de registro de veículos equatorianos por placa, incluindo dados da ficha técnica quando disponíveis via GET /v3/ec/vehiculo/placa.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/ecuador/vehicle-by-plate/

### Endpoint

**GET** `https://api.verifik.co/v3/ec/vehiculo/placa`

Consulte um veículo equatoriano por plate (sem espaços nem pontos). A resposta pode incluir brand, model, year, vin, engineNumber, vehicleClass, vehicleType, color, serviceType, revision e technicalSheet (engine, performance, dimensions) quando disponíveis. Use para verificação, seguros, frotas e conformidade.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa a consultar, sem espaços ou pontos. Example: `PBB3239`. |

### Example Query

```json
{
  "plate": "PBB3239"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "brand": "CHEVROLET",
    "color": "BLANCO",
    "engineNumber": "ENG10000001",
    "manufactureCountry": "ECUADOR",
    "model": "ONIX LTZ",
    "plate": "PBB3239",
    "previousPlate": null,
    "revision": {
      "registrationFrom": "01-01-2023",
      "registrationUntil": "01-01-2028",
      "lastInspectionYear": "2024",
      "lastInspectionFrom": "01-06-2024",
      "lastInspectionTo": null,
      "inspections": []
    },
    "serviceType": "USO PARTICULAR",
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.4L",
        "fuel": "Petrol (Gasoline)",
        "powerHp": "98 Hp"
      },
      "performance": {
        "cityConsumption": "8.5 l/100 km",
        "highwayConsumption": "6.2 l/100 km"
      },
      "dimensions": {
        "doors": "4",
        "occupants": "5",
        "length": "4500 mm"
      }
    },
    "vehicleClass": "AUTOMOVIL",
    "vehicleType": "SEDAN",
    "vin": "VIN10000001",
    "year": "2019"
  },
  "signature": {
    "dateTime": "July 17, 2026 3:00 PM",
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
  "message": "plate format invalid."
}
```

Este serviço retorna informações de um veículo registrado no Equador a partir da placa (**`plate`**): marca, modelo, ano, tipo, VIN, número do motor, metadados de revisão e campos da ficha técnica quando disponíveis.

### Observações

- `technicalSheet` pode ser `null` ou parcialmente preenchido quando não há dados técnicos correspondentes.
- `revision` pode ser `null` ou parcialmente preenchido conforme a disponibilidade.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v3/ec/vehiculo/placa
```

- Parâmetros de consulta: `plate`
