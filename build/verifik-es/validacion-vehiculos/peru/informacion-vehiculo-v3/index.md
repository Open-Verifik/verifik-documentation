# Perú - Información de Vehículo (v3)

> Consulta detalles de vehículos peruanos por placa mediante GET /v3/pe/vehiculo/placa, incluyendo identificadores y ficha técnica con dimensiones del vehículo cuando esté disponible.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/peru/informacion-vehiculo-v3/

### Endpoint

**GET** `https://api.verifik.co/v3/pe/vehiculo/placa`

El servicio v3 de Información de Vehículos Peruanos devuelve los datos registrados para una placa (plate): marca, modelo, año, seriales de motor y chasis, estado, propietarios cuando estén disponibles y ficha técnica estructurada (technicalSheet con engine, performance y dimensions como largo, ancho, alto, distancia entre ejes, peso, t…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Número de placa del vehículo a consultar, sin espacios ni puntos. Example: `ABC123`. |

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

- `technicalSheet` (incluidos los campos de `dimensions` como `length`, `width`, `height`, `wheelbase`, `curbWeight`, `fuelTank`, `doors` y `occupants`) puede retornar `null` o completarse parcialmente cuando no hay coincidencia exacta de ficha técnica para el modelo/año del vehículo.
- En **modo sandbox**, placas como `ABC10001`–`ABC10010` devuelven perfiles de vehículo de ejemplo estables.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v3/pe/vehiculo/placa
```

- Query params: `plate`
