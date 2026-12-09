# Peru — Informações de veículo

> Consulte detalhes de veículos peruanos por placa, incluindo identificadores e dados da ficha técnica quando disponíveis via GET /v3/pe/vehiculo/placa.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/peru/peruvian-vehicle/

O serviço peruano de informações de veículo retorna detalhes registrados para uma placa (**`plate`**): marca, modelo, ano, identificadores de motor e chassi, status, proprietários quando disponíveis e campos opcionais da ficha técnica.

### Endpoint

```
GET https://api.verifik.co/v3/pe/vehiculo/placa
```

Consulte um veículo peruano por **`plate`** (sem espaços nem pontos). A resposta pode incluir `brand`, `model`, `year`, `engineSerial`, `chasisSerial`, `vin`, `serial`, `color`, `status`, `owners` e `technicalSheet` (`engine`, `performance`, `dimensions`) quando disponíveis. Use para **verificação**, **seguros**, **frotas** e **conformidade**.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| Name    | Type   | Required | Description | Example |
| ------- | ------ | -------- | ----------- | ------- |
| `plate` | string | **Yes**  | Número da placa a consultar, sem espaços ou pontos. | `ABC123` |

### Request

#### Node.js

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v3/pe/vehiculo/placa', {
  params: { plate: 'ABC123' },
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

url = "https://api.verifik.co/v3/pe/vehiculo/placa"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "ABC123"}
response = requests.get(url, headers=headers, params=params)
print(response.json())
```

### Response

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
    "owners": ["SANDBOX OWNER"],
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
        "doors": "5",
        "occupants": "7"
      }
    },
    "vin": "CH000001",
    "year": "2022"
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
  "message": "missing plate\n"
}
```

### Notes

- `technicalSheet` pode ser `null` ou parcialmente preenchido quando não há dados técnicos correspondentes.
- Placas sandbox como `ABC10001`–`ABC10010` retornam perfis de demonstração estáveis.
