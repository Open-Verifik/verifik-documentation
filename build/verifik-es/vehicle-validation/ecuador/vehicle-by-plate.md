# 🇪🇨 Ecuador - Verificación de Vehículo

> Consulta datos de registro de vehículos ecuatorianos por placa, incluidos datos de ficha técnica cuando estén disponibles mediante GET /v3/ec/vehiculo/placa.
> Canonical docs: https://docs.verifik.co/verifik-es/vehicle-validation/ecuador/vehicle-by-plate/

### Endpoint

**GET** `https://api.verifik.co/v3/ec/vehiculo/placa`

Consulta un vehículo ecuatoriano por plate (sin espacios ni puntos). La respuesta puede incluir brand, model, year, vin, engineNumber, vehicleClass, vehicleType, color, serviceType, revision y technicalSheet (engine, performance, dimensions) cuando estén disponibles. Útil para verificación, seguros, flotas y cumplimiento.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa a consultar, sin espacios ni puntos. Example: `PBB3239`. |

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

Este servicio devuelve información de un vehículo registrado en Ecuador a partir de la placa (**`plate`**): marca, modelo, año, tipo, VIN, número de motor, metadatos de revisión y campos de ficha técnica cuando estén disponibles.

### Notas

- `technicalSheet` puede ser `null` o estar parcialmente poblado cuando no hay datos técnicos coincidentes.
- `revision` puede ser `null` o estar parcialmente poblado según disponibilidad.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v3/ec/vehiculo/placa
```

- Query params: `plate`
