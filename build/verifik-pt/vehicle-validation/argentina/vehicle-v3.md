# 🇦🇷 Argentina — Veículo v3

> Obtenha detalhes de um veículo argentino pela placa, incluindo identificadores, status da apólice ativa e dados da ficha técnica quando disponíveis.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/argentina/vehicle-v3/

### Endpoint

```
GET https://api.verifik.co/v3/ar/vehicle
```

Use este endpoint para recuperar detalhes de um veículo argentino a partir da placa. A resposta inclui identificadores normalizados como número do motor, chassi, marca, modelo, ano, cor, tipo de unidade, status da apólice ativa e campos da ficha técnica quando disponíveis.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| Nome | Tipo | Obrigatório | Descrição |
| ---- | ---- | -------- | ----------- |
| `plate` | string | **Yes** | Formato Mercosur `AA-123-BB` (envie `AA123BB`, sem espaços ou pontuação). |

### Request

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v3/ar/vehicle', {
  params: { plate: 'AA123BB' },
  headers: {
    Accept: 'application/json',
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});

console.log(data);
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v3/ar/vehicle"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "AA123BB"}
response = requests.get(url, headers=headers, params=params)
print(response.json())
```

### Response

#### 200

```json
{
  "data": {
    "brand": "TOYOTA",
    "chassis": "AR10000001CH",
    "color": "BLANCO",
    "engineNumber": "AR10000001M",
    "isActivePolicyFound": false,
    "model": "COROLLA 2020",
    "modelGroup": "COROLLA",
    "plate": "AA123BB",
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.6L",
        "fuel": "NAFTA",
        "powerHp": "110"
      },
      "performance": {
        "cityConsumption": "10 km/L",
        "highwayConsumption": "14 km/L"
      },
      "dimensions": {
        "doors": "4",
        "occupants": "5"
      }
    },
    "type": "AUTOMOVIL",
    "year": "2020"
  },
  "signature": {
    "dateTime": "July 1, 2026 10:00 AM",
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

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

### Campos de resposta

| Campo | Tipo | Descrição |
| ----- | ---- | ----------- |
| `plate` | string | Placa normalizada. |
| `engineNumber` | string \| null | Número do motor quando disponível. |
| `chassis` | string \| null | Identificador do chassi quando disponível. |
| `year` | string \| null | Ano do veículo. |
| `brand` | string \| null | Marca do veículo. |
| `modelGroup` | string \| null | Família ou grupo do modelo. |
| `model` | string \| null | Rótulo de modelo/versão. |
| `color` | string \| null | Cor registrada. |
| `type` | string \| null | Tipo de unidade do veículo. |
| `isActivePolicyFound` | boolean | Indica se uma apólice ativa foi encontrada. |
| `technicalSheet` | object \| null | Dados da ficha técnica quando disponíveis. |

### Notes

- `technicalSheet` pode ser `null` ou parcialmente preenchido quando não há dados técnicos correspondentes.
- O serviço normaliza o formato da placa antes da consulta.
