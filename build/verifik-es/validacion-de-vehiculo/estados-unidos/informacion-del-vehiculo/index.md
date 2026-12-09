# Estados Unidos - Información del Vehículo

> Temporalmente no disponible — usa la consulta de vehículos de EE. UU. por VIN
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-de-vehiculo/estados-unidos/informacion-del-vehiculo/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/vehicle`

Temporalmente no disponible — usa la consulta de vehículos de EE. UU. por VIN

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

> **INFO: Temporalmente no disponible**
La consulta de vehículos de EE. UU. por **placa y estado** está temporalmente deshabilitada.

El endpoint correcto (históricamente) es `GET /v2/usa/vehicle` (no `v2/us/vehicle`).

Usa **Vehículo por VIN** en su lugar:

- **[Estados Unidos - Vehículo por VIN](/verifik-es/validacion-vehiculos/estados-unidos-vin)** — `GET /v2/usa/vehicle-by-vin`

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/usa/vehicle
```
