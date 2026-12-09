---
id: validacion-de-vehiculo-estados-unidos-informacion-del-vehiculo
title: Estados Unidos - Información del Vehículo
description: Temporalmente no disponible — usa la consulta de vehículos de EE. UU. por VIN
slug: /validacion-de-vehiculo/estados-unidos/informacion-del-vehiculo
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Estados Unidos - Información del Vehículo

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/usa/vehicle"
	title="Estados Unidos - Información del Vehículo"
	summary="Temporalmente no disponible — usa la consulta de vehículos de EE. UU. por VIN"
	headers={[
		{
			"name": "Accept",
			"value": "application/json",
			"required": true,
			"description": "Response format."
		},
		{
			"name": "Authorization",
			"value": "Bearer <token>",
			"required": true,
			"description": "Your Verifik JWT Bearer token."
		}
	]}
/>

:::info Temporalmente no disponible
La consulta de vehículos de EE. UU. por **placa y estado** está temporalmente deshabilitada.

El endpoint correcto (históricamente) es `GET /v2/usa/vehicle` (no `v2/us/vehicle`).

Usa **Vehículo por VIN** en su lugar:

- **[Estados Unidos - Vehículo por VIN](/verifik-es/validacion-vehiculos/estados-unidos-vin)** — `GET /v2/usa/vehicle-by-vin`
:::

<details>
<summary>Referencia Markdown en texto plano</summary>

### Endpoint

```
GET https://api.verifik.co/v2/usa/vehicle
```

</details>
