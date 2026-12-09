---
id: mexico
title: Vehículo Mexicano por Placa
description: Verificar información de vehículos mexicanos usando placa de matrícula
slug: /validacion-vehiculos/mexico
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Vehículo Mexicano por Placa

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/mx/vehiculo/placa"
	title="Vehículo Mexicano por Placa"
	summary="El servicio de información de vehículos proporciona información detallada sobre un vehículo en México basado en su número de placa de matrícula. Este servicio específicamente devuelve información sobre la marca, modelo, año, VIN y otros detalles relacionados del vehículo."
	headers={[
		{
			"name": "Content-Type",
			"value": "application/json",
			"required": true,
			"description": ""
		},
		{
			"name": "Authorization",
			"value": "Bearer <token>",
			"required": true,
			"description": ""
		}
	]}
	queryParams={[
		{
			"name": "plate",
			"type": "String",
			"required": true,
			"description": "Placa de matrícula del vehículo a consultar.",
			"example": "ABC1234"
		}
	]}
	sampleQuery={{"plate":"ABC1234"}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"success": true,
				"data": {
					"plate": "ABC1234",
					"make": "Nissan",
					"model": "Sentra",
					"year": "2021",
					"engine": "2.0L",
					"transmission": "CVT",
					"fuelType": "Gasoline",
					"vin": "1N4AL3AP8JC123456",
					"registrationDate": "10/08/2021",
					"status": "active",
					"owner": "Carlos Rodríguez",
					"state": "Jalisco",
					"city": "Guadalajara"
				}
			}
		},
		{
			"status": 400,
			"id": "400-1",
			"label": "400",
			"body": {
				"success": false,
				"error": "Vehicle not found",
				"code": "VEHICLE_NOT_FOUND"
			}
		}
	]}
/>

## Casos de Uso

-   **Verificación de Seguros**: Verificar detalles del vehículo para fines de seguros
-   **Concesionarios de Autos**: Validar información del vehículo antes de la compra
-   **Gestión de Flotas**: Rastrear información de vehículos de la empresa
-   **Aplicación de la Ley**: Verificar registro y propiedad del vehículo
-   **Debida Diligencia**: Verificar información del vehículo para transacciones

<details>
<summary>Referencia Markdown en texto plano</summary>

### Endpoint

```
GET https://api.verifik.co/v2/mx/vehiculo/placa
```

- Query params: `plate`

</details>
