# 🇦🇷 Argentina - Vehículo v3

> Obtén los detalles de un vehículo argentino por placa, incluidos identificadores del vehículo, estado de la póliza y datos de ficha técnica cuando estén disponibles.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/argentina/vehicle-v3/

### Endpoint

```
GET https://api.verifik.co/v3/ar/vehicle
```

Utiliza este endpoint para obtener los detalles de un vehículo argentino a partir de la placa. La respuesta incluye identificadores normalizados como número de motor, chasis, marca, modelo, año, color, tipo de unidad, estado de póliza activa y campos de ficha técnica cuando estén disponibles.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Nombre | Tipo | Requerido | Descripción |
| ---- | ---- | -------- | ----------- |
| `plate` | string | **Yes** | Formato Mercosur `AA-123-BB` (envíe `AA123BB`, sin espacios ni signos de puntuación). |

### Solicitud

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

### Respuesta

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

### Campos de respuesta

| Campo | Tipo | Descripción |
| ----- | ---- | ----------- |
| `plate` | string | Placa del vehículo normalizada. |
| `engineNumber` | string \| null | Número de motor cuando esté disponible. |
| `chassis` | string \| null | Identificador de chasis cuando esté disponible. |
| `year` | string \| null | Año del vehículo. |
| `brand` | string \| null | Marca del vehículo. |
| `modelGroup` | string \| null | Familia o grupo del modelo. |
| `model` | string \| null | Etiqueta de modelo/versión del vehículo. |
| `color` | string \| null | Color registrado. |
| `type` | string \| null | Tipo de unidad del vehículo. |
| `isActivePolicyFound` | boolean | Indica si se encontró una póliza activa para el vehículo. |
| `technicalSheet` | object \| null | Datos de ficha técnica cuando estén disponibles. |

### Notas

- `technicalSheet` puede ser `null` o estar parcialmente poblado cuando no hay datos técnicos coincidentes.
- El servicio normaliza el formato de la placa antes de la consulta.
