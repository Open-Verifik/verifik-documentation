---
id: brazil
title: Información de vehículos
description: Verificar información de vehículos brasileños usando placa de matrícula
slug: /validacion-de-vehiculo/brasil
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Información de vehículos

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/br/vehicle"
	title="Información de vehículos"
	summary="El servicio de información de vehículos brasileños te permite verificar la autenticidad de la información de vehículos brasileños proporcionando el número de placa de matrícula del vehículo. El servicio devuelve información detallada sobre el vehículo, incluyendo su marca, modelo, año de fabricación, motor, transmisión, tipo de combust…"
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
			"description": "Placa a consultar, sin espacios ni puntos.",
			"example": "ABC0123"
		}
	]}
	sampleQuery={{"plate":"ITU7764"}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"data": {
					"bodyType": "Sedan",
					"brand": "FIAT",
					"chassis": "9BD197134D3048111",
					"color": "VERMELHA",
					"country": "Brasil",
					"denatranWarning": "",
					"doors": "4",
					"engine": "1.4",
					"factory": "Betim - MG",
					"fipeCodes": [
						"001381-1"
					],
					"fuelType": "Flexivel Alcool/Gasolina/GNV",
					"irregularitiesCount": 0,
					"irregularityCode": "",
					"manufacturer": "FIAT",
					"model": "Grand Siena TetraFuel 1.4 Flex GNV 4P",
					"modelYear": "2013",
					"plate": "ITU7764",
					"transmission": "Manual",
					"vehicle": "Grand Siena",
					"version": "TetraFuel",
					"yearOfManufacture": "2012"
				},
				"signature": {
					"dateTime": "October 10, 2025 6:57 PM",
					"message": "Certified by Verifik.co"
				},
				"id": "7ZNJG"
			}
		},
		{
			"status": 404,
			"id": "404-1",
			"label": "404",
			"body": {
				"code": "NotFound",
				"message": "Record not found."
			}
		},
		{
			"status": 409,
			"id": "409-2",
			"label": "409",
			"body": {
				"code": "MissingParameter",
				"message": "missing plate\n"
			}
		},
		{
			"status": 500,
			"id": "500-3",
			"label": "500",
			"body": {
				"code": "InternalServerError",
				"message": "Server error."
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
GET https://api.verifik.co/v2/br/vehicle
```

- Query params: `plate`

</details>
