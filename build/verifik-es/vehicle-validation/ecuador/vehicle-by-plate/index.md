# 🇪🇨 Ecuador - Verificación de Vehículo

> Consulta datos de registro de vehículos ecuatorianos por placa, incluidos datos de ficha técnica cuando estén disponibles mediante GET /v3/ec/vehiculo/placa.
> Canonical docs: https://docs.verifik.co/verifik-es/vehicle-validation/ecuador/vehicle-by-plate/

Este servicio devuelve información de un vehículo registrado en Ecuador a partir de la placa (**`plate`**): marca, modelo, año, tipo, VIN, número de motor, metadatos de revisión y campos de ficha técnica cuando estén disponibles.

### Endpoint

```
GET https://api.verifik.co/v3/ec/vehiculo/placa
```

Consulta un vehículo ecuatoriano por **`plate`** (sin espacios ni puntos). La respuesta puede incluir `brand`, `model`, `year`, `vin`, `engineNumber`, `vehicleClass`, `vehicleType`, `color`, `serviceType`, `revision` y `technicalSheet` (`engine`, `performance`, `dimensions`) cuando estén disponibles. Útil para **verificación**, **seguros**, **flotas** y **cumplimiento**.

### Headers

| Nombre          | Valor              |
| ------------- | ------------------ |
| Accept | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Nombre | Tipo | Requerido | Descripción | Ejemplo |
| ---- | ---- | -------- | ----------- | ------- |
| `plate` | string | **Sí** | Placa a consultar, sin espacios ni puntos. | `PBB3239` |

### Solicitud

#### Node.js

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v3/ec/vehiculo/placa', {
  params: { plate: 'PBB3239' },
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

url = "https://api.verifik.co/v3/ec/vehiculo/placa"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "PBB3239"}
response = requests.get(url, headers=headers, params=params)
print(response.json())
```

### Respuesta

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

### Notas

- `technicalSheet` puede ser `null` o estar parcialmente poblado cuando no hay datos técnicos coincidentes.
- `revision` puede ser `null` o estar parcialmente poblado según disponibilidad.
