# 🇨🇱 Chile - Vehículo de transporte público

> Consulta registro RNT de vehículos de transporte público en Chile por placa: tipo de servicio, capacidad, marca/modelo, fechas de certificado y estado del operador.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/chile/transport-vehicle/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/transport-vehicle`

Consulta por placa (plate, sin espacios ni puntos). Suele devolver marca, modelo, serviceType, vehicleStatus, capacity, region, serviceFolio, serviceResponsibleName, serviceExpiryDate y plate—útil para cumplimiento de flotas, onboarding de operadores y debida diligencia de transporte.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Formato actual BB-CC-12 (envíe BBCC12, cuatro letras + dos dígitos). |

### Example Query

```json
{
  "plate": "BBCC12"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "BBCC12",
    "brand": "MERCEDES BENZ",
    "model": "O500 RS",
    "serviceType": "TRANSPORTE URBANO DE PASAJEROS",
    "vehicleStatus": "VIGENTE",
    "capacity": "45",
    "region": "METROPOLITANA DE SANTIAGO",
    "serviceStatus": "HABILITADO"
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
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

El servicio de validación de vehículos de transporte público en Chile permite consultar el registro **RNT** (*Registro Nacional de Transporte*) y obtener datos del operador, del servicio y del vehículo para patentes de buses y transporte público.

## Consulta de vehículo de transporte público

### Notas

- **Sandbox:** placas **`BBCC12`**–**`BBCC21`**; **`ERR404`** → **404**.
- Para consulta de vehículo **particular** en Chile, ver [🇨🇱 Chile - Información de Vehículos](/verifik-es/validacion-vehiculos/chile).

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/cl/transport-vehicle
```

- Query params: `plate`
