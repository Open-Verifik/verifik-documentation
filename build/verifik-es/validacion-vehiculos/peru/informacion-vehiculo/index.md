# Perú - Información de Vehículo

> Consulta datos de vehículos peruanos por placa, incluidos identificadores y ficha técnica cuando estén disponibles mediante GET /v3/pe/vehiculo/placa.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/peru/informacion-vehiculo/

El servicio de Información de Vehículos Peruanos devuelve datos registrados para una placa (**`plate`**): marca, modelo, año, identificadores de motor y chasis, estado, propietarios cuando estén disponibles, y campos opcionales de ficha técnica.

### Endpoint

```
GET https://api.verifik.co/v3/pe/vehiculo/placa
```

Consulta un vehículo peruano por **`plate`** (sin espacios ni puntos). La respuesta puede incluir `brand`, `model`, `year`, `engineSerial`, `chasisSerial`, `vin`, `serial`, `color`, `status`, `owners` y `technicalSheet` (`engine`, `performance`, `dimensions`) cuando estén disponibles. Útil para **verificación**, **seguros**, **flotas** y **cumplimiento**.

### Headers

| Nombre          | Valor              |
| --------------- | ------------------ |
| Accept | `application/json` |
| Authorization   | `Bearer <token>`   |

### Parámetros

| Nombre    | Tipo   | Requerido | Descripción | Ejemplo |
| --------- | ------ | --------- | ----------- | ------- |
| `plate`   | string | **Sí**    | Número de placa a consultar, sin espacios ni puntos. | `ABC123` |

### Solicitud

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

### Respuesta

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

### Notas

- `technicalSheet` puede ser `null` o estar parcialmente poblado cuando no hay datos técnicos coincidentes.
- Placas de sandbox como `ABC10001`–`ABC10010` devuelven perfiles demo estables.
