---
id: peru-vehicle-insurance
title: Peru - Vehicle Insurance
description: 'This service provides information on the insurance status of a vehicle in Peru. It returns details including the insurance company name, policy start and end dates, vehicle plate number, policy number, usage type, vehicle class, and policy status.'
slug: /vehicle-validation/peru/vehicle-insurance
hide_table_of_contents: true
keywords:
  - v2/pe/vehiculo/soat
  - /v2/pe/vehiculo/soat
  - v2 pe vehiculo soat
  - api/pe/vehiculo/soat
  - /api/pe/vehiculo/soat
  - api pe vehiculo soat
  - api.verifik.co/v2/pe/vehiculo/soat
  - 'https://api.verifik.co/v2/pe/vehiculo/soat'
  - GET v2/pe/vehiculo/soat
  - GET /v2/pe/vehiculo/soat
  - pe/vehiculo/soat
  - /pe/vehiculo/soat
  - vehiculo/soat
  - /vehiculo/soat
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Peru - Vehicle Insurance

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/pe/vehiculo/soat"
	title="Peru - Vehicle Insurance"
	summary="This service provides information on the insurance status of a vehicle in Peru. It returns details including the insurance company name, policy start and end dates, vehicle plate number, policy number, usage type, vehicle class, and policy status."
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
			"type": "string",
			"required": true,
			"description": "Plate number to consult, without spaces or points.",
			"example": "ABC123"
		}
	]}
	sampleQuery={{"plate":"ABC123"}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"data": {
					"plate": "ABC123",
					"soat": {
						"ConsultarSoatResult": {
							"NombreCompania": "Interseguro",
							"FechaInicio": "27/04/2022",
							"FechaFin": "27/04/2023",
							"Placa": "ABC123",
							"NúmeroPoliza": "000000000000000000001",
							"NombreUsovehiculo": "PARTICULAR",
							"NombreClasevehiculo": "AUTOMOVIL",
							"Estado": "VIGENTE",
							"CodigoUnicoPoliza": "0000000000000000000000008",
							"CodigoSBSAseguradora": "001",
							"FechaControlPolicial": "26/04/2022"
						}
					}
				},
				"signature": {
					"dateTime": "July 19, 2022 3:08 PM",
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

## Use Cases

- **SOAT Verification**: Validate the current status of mandatory traffic accident insurance
- **Insurance Services**: Verify active policies and expiration dates
- **Traffic Control**: Validate compliance with mandatory insurance
- **Transportation Companies**: Verify fleet vehicle insurance
- **Compliance Verification**: Confirm policy validity

## Features

- ✅ Query by license plate number
- ✅ Complete SOAT policy information
- ✅ Insurance company name
- ✅ Policy start and end dates
- ✅ Policy status (ACTIVE/INACTIVE)
- ✅ Unique policy code
- ✅ SBS insurer code
- ✅ Police control date
- ✅ Certified response by Verifik.co

<details>
<summary>Plaintext Markdown Reference</summary>

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/soat
```

- Query params: `plate`

</details>
