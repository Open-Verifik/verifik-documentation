---
id: informacion-vehiculo-chile
title: Información de Vehículo
description: Servicio de información de vehículos chilenos
slug: /validacion-vehiculos/chile/informacion-vehiculo
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Información de Vehículo

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/cl/vehicle"
	title="Información de Vehículo (Chile)"
	summary="Verifica información de un vehículo registrado en Chile por placa (chasis, motor, marca, modelo, año, color, multas y propietario)."
	headers={[
		{
			"name": "Accept",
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
			"type": "string",
			"required": true,
			"description": "Formato actual BB-CC-12 (enviar como BBCC12, cuatro letras + dos dígitos, sin espacios ni puntos).",
			"example": "BBCC12"
		}
	]}
	sampleQuery={{"plate":"BBCC12"}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"data": {
					"chasisNumber": "ME1KG0447E2066723",
					"color": "NEGRO",
					"engineNumber": "1ES3032465",
					"fines": "NO POSEE MULTAS",
					"manufacturer": "NO DISPONIBLE",
					"mark": "YAMAHA",
					"model": "FZ 16",
					"orderTheft": "NO DISPONIBLE",
					"origin": "NO DISPONIBLE",
					"owner": "",
					"plate": "BBCC12",
					"publicTrans": "NO DISPONIBLE",
					"revision": "NO DISPONIBLE",
					"rut": "26043542-6",
					"type": "MOTO",
					"typeTransPub": "NO DISPONIBLE",
					"year": "2014"
				},
				"signature": {
					"dateTime": "April 21, 2023 8:32 PM",
					"message": "Certified by Verifik.co"
				}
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
		}
	]}
/>

Este endpoint de API te permite verificar la información de un vehículo registrado en Chile proporcionando su número de placa de matrícula. La respuesta incluye detalles como el número de chasis, número de motor, fabricante, modelo, año, color y cualquier multa pendiente asociada con el vehículo. Además, la API también proporciona información sobre el propietario del vehículo, tipo y origen, cuando esté disponible.

<details>
<summary>Referencia rápida del endpoint</summary>

### Endpoint

```
GET https://api.verifik.co/v2/cl/vehicle
```

</details>
