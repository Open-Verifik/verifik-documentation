---
id: argentina
title: Argentina - Vehicle Information
description: Verify Argentine vehicle information using license plate
hide_table_of_contents: true
keywords:
  - v2/ar/vehicle
  - /v2/ar/vehicle
  - v2 ar vehicle
  - api/ar/vehicle
  - /api/ar/vehicle
  - api ar vehicle
  - api.verifik.co/v2/ar/vehicle
  - 'https://api.verifik.co/v2/ar/vehicle'
  - GET v2/ar/vehicle
  - GET /v2/ar/vehicle
  - ar/vehicle
  - /ar/vehicle
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Argentina - Vehicle Information

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/ar/vehicle"
	title="Argentina - Vehicle Information"
	summary="The Argentine Vehicle Information service provides detailed information about vehicles registered in Argentina using their license plate number. This service returns comprehensive vehicle data including make, model, year, engine specifications, and registration details."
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
			"description": "Mercosur format AA-123-BB (send as AA123BB, without spaces or dots).",
			"example": "AA123BB"
		}
	]}
	sampleQuery={{"plate":"AA123BB"}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"data": {
					"brand": "HERMANN",
					"codeRegistrySectional": "2097",
					"isPlateMercosur": "true",
					"model": "FURGON",
					"plate": "AA123BB",
					"recordAddress": "AV. CORRIENTES 2063  PISO: 1 DPTO: 35",
					"registrationDenomination": "CAPITAL FEDERAL N° 097",
					"registrationLocality": "CABA",
					"registrationProvince": "",
					"type": "MOTOVEHICULO",
					"version": "S.FP.3E.98 2+1",
					"year": "2021"
				},
				"signature": {
					"dateTime": "October 10, 2025 6:21 PM",
					"message": "Certified by Verifik.co"
				},
				"id": "2SJOD"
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

### Related Argentina Vehicle Services

- [Argentina Vehicle v3](/vehicle-validation/argentina/vehicle-v3) returns vehicle identifiers, active policy status, and technical-sheet data when available.
- [Buenos Aires Traffic Infractions](/vehicle-validation/argentina/buenos-aires-traffic-infractions) checks traffic infraction records by plate.
- [Buenos Aires Technical Inspection](/vehicle-validation/argentina/buenos-aires-technical-inspection) checks VTV-style technical inspection history by plate.
- [Argentina RTO](/vehicle-validation/argentina/rto) checks RTO inspection records by plate.

## Use Cases

- **Insurance Verification**: Verify vehicle details for insurance purposes
- **Car Dealerships**: Validate vehicle information before purchase
- **Fleet Management**: Track company vehicle information
- **Law Enforcement**: Verify vehicle registration and ownership
- **Due Diligence**: Verify vehicle information for transactions

<details>
<summary>Plaintext Markdown Reference</summary>

### Endpoint

```
GET https://api.verifik.co/v2/ar/vehicle
```

- Query params: `plate`

</details>
