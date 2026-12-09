# Perú - Información de Vehículo

> Consulta datos de vehículos peruanos por placa, incluidos identificadores y ficha técnica cuando estén disponibles mediante GET /v3/pe/vehiculo/placa.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/peru/informacion-vehiculo/

### Endpoint

**GET** `https://api.verifik.co/v3/pe/vehiculo/placa`

Consulta un vehículo peruano por plate (sin espacios ni puntos). La respuesta puede incluir brand, model, year, engineSerial, chasisSerial, vin, serial, color, status, owners y technicalSheet (engine, performance, dimensions) cuando estén disponibles. Útil para verificación, seguros, flotas y cumplimiento.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Número de placa a consultar, sin espacios ni puntos. Example: `ABC123`. |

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

El servicio de Información de Vehículos Peruanos devuelve datos registrados para una placa (**`plate`**): marca, modelo, año, identificadores de motor y chasis, estado, propietarios cuando estén disponibles, y campos opcionales de ficha técnica.

### Notas

- `technicalSheet` puede ser `null` o estar parcialmente poblado cuando no hay datos técnicos coincidentes.
- Placas de sandbox como `ABC10001`–`ABC10010` devuelven perfiles demo estables.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v3/pe/vehiculo/placa
```

- Query params: `plate`
