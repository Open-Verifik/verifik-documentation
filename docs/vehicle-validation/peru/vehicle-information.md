---
id: peru-vehicle-information
title: Peru - Vehicle Information
description: 'The Peruvian Vehicle Information service provides detailed data about registered vehicles in Peru based on their license plate number. The response includes key details such as the vehicle''s make, model, year, engine and chassis serial numbers, seating capacity, and usage type.'
slug: /vehicle-validation/peru/vehicle-information
hide_table_of_contents: true
keywords:
  - v2/pe/vehiculo/placa
  - /v2/pe/vehiculo/placa
  - v2 pe vehiculo placa
  - api/pe/vehiculo/placa
  - /api/pe/vehiculo/placa
  - api pe vehiculo placa
  - api.verifik.co/v2/pe/vehiculo/placa
  - 'https://api.verifik.co/v2/pe/vehiculo/placa'
  - GET v2/pe/vehiculo/placa
  - GET /v2/pe/vehiculo/placa
  - pe/vehiculo/placa
  - /pe/vehiculo/placa
  - vehiculo/placa
  - /vehiculo/placa
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Peru - Vehicle Information

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/pe/vehiculo/placa"
	title="Peru - Vehicle Information"
	summary="The Peruvian Vehicle Information service provides detailed data about registered vehicles in Peru based on their license plate number. The response includes key details such as the vehicle's make, model, year, engine and chassis serial numbers, seating capacity, and usage type."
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
					"use": "PARTICULAR",
					"type": "AUTOMOVIL",
					"brand": "NISSAN",
					"model": "VERSA",
					"year": "2014",
					"engineSerial": "HR123456789J",
					"chasisSerial": "1234567890",
					"seats": "5",
					"validFormat": true,
					"serial": "1234567890"
				},
				"signature": {
					"dateTime": "August 1, 2022 5:23 PM",
					"message": "Certified by [Verifik.co](<http://verifik.co/>)"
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

- **Vehicle Verification**: Validate basic information of vehicles registered in Peru
- **Insurance Services**: Verify vehicle data for insurance processes
- **Traffic Agencies**: Consult official vehicle information
- **Transportation Companies**: Validate commercial vehicle data
- **Property Verification**: Confirm technical details of the vehicle

## Features

- ✅ Query by license plate number
- ✅ Complete technical information (brand, model, year)
- ✅ Engine and chassis serial numbers
- ✅ Seating capacity
- ✅ Vehicle usage type
- ✅ License plate format validation
- ✅ Certified response by Verifik.co

<details>
<summary>Plaintext Markdown Reference</summary>

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/placa
```

- Query params: `plate`

</details>
