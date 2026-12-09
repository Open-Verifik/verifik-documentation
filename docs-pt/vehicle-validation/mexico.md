---
id: mexico
title: Mexico Vehicle by Plate
description: Verify Mexican vehicle information using license plate
hide_table_of_contents: true
keywords:
  - v2/mx/vehiculo/placa
  - /v2/mx/vehiculo/placa
  - v2 mx vehiculo placa
  - api/mx/vehiculo/placa
  - /api/mx/vehiculo/placa
  - api mx vehiculo placa
  - api.verifik.co/v2/mx/vehiculo/placa
  - 'https://api.verifik.co/v2/mx/vehiculo/placa'
  - GET v2/mx/vehiculo/placa
  - GET /v2/mx/vehiculo/placa
  - mx/vehiculo/placa
  - /mx/vehiculo/placa
  - vehiculo/placa
  - /vehiculo/placa
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Mexico Vehicle by Plate

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/mx/vehiculo/placa"
	title="Mexico Vehicle by Plate"
	summary="The Vehicle Information service provides detailed information about a vehicle in Mexico based on its license plate number. This service specifically returns information about a vehicle's make, model, year, VIN, and other related details."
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
			"description": "Vehicle license plate to consult.",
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

## Use Cases

- **Insurance Verification**: Verify vehicle details for insurance purposes
- **Car Dealerships**: Validate vehicle information before purchase
- **Fleet Management**: Track company vehicle information
- **Law Enforcement**: Verify vehicle registration and ownership
- **Due Diligence**: Verify vehicle information for transactions

<details>
<summary>Referência Markdown em texto simples</summary>

### Endpoint

```
GET https://api.verifik.co/v2/mx/vehiculo/placa
```

- Query params: `plate`

</details>
