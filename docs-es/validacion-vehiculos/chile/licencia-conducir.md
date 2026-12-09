---
id: licencia-conducir-chile
title: Licencia de Conducir
description: Servicio de licencia de conducir chilena
slug: /validacion-de-vehiculo/chile/licencia-de-conducir
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Licencia de Conducir

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/cl/driver-license"
	title="Licencia de Conducir (Chile)"
	summary="Recupera información detallada sobre una licencia de conducir chilena (RUT, dirección, clase, municipio, fechas de control y restricciones)."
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
			"name": "documentNumber",
			"type": "string",
			"required": true,
			"description": "Licencia a consultar, sin espacios ni puntos.",
			"example": "12345678"
		}
	]}
	sampleQuery={{"documentNumber":"12345678"}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"data": {
					"RUT": "12.345.678-9",
					"address": "PEDRO LEON UGALDE 1825",
					"class": "B",
					"controlDate": "23/08/2009",
					"documentNumber": "012345678",
					"lastControlDate": "15/07/2003",
					"lastName": "VERIFIK",
					"license": "CA-12345678",
					"municipality": "SANTIAGO",
					"names": "MATEO",
					"procedure": "DUPLICADO",
					"restrictions": ".USAR LENTES O DE CONTACTO. "
				},
				"signature": {
					"dateTime": "November 2, 2023 3:12 PM",
					"message": "Certified by Verifik.co"
				},
				"id": "1tm6q"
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
				"message": "missing documentNumber\n"
			}
		}
	]}
/>

Este servicio te permite recuperar información detallada sobre una licencia de conducir chilena usando el número de licencia como parámetro de consulta. Puedes obtener información como el RUT (número único de identificación tributaria), dirección, clase de licencia, fechas de control y más. Proporciona datos esenciales relacionados con la licencia de conducir en un formato estructurado.

<details>
<summary>Referencia rápida del endpoint</summary>

### Endpoint

```
GET https://api.verifik.co/v2/cl/driver-license
```

</details>
