# 🇺🇸 Estados Unidos - Información de Vehículos

> Temporalmente no disponible — usa la consulta de vehículos de EE. UU. por VIN
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/estados-unidos/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/vehicle`

Esta ruta aceptaba los parámetros de consulta plate y state. Prefiere el endpoint por VIN mientras la consulta por placa permanezca fuera de servicio.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

> **INFO: Temporalmente no disponible**
La consulta de vehículos de EE. UU. por **placa y estado** (`GET /v2/usa/vehicle`) está temporalmente deshabilitada y no está disponible para nuevas integraciones.

Usa **Vehículo por VIN** en su lugar:

- **[Estados Unidos - Vehículo por VIN](/verifik-es/validacion-vehiculos/estados-unidos-vin)** — `GET /v2/usa/vehicle-by-vin`

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/usa/vehicle
```
