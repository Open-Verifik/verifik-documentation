---
id: voting
title: Retrieve Voting Information for Colombian Citizens
description: Retrieve voting information for Colombian citizens
hide_table_of_contents: true
keywords:
  - v2/co/registraduria/votacion
  - /v2/co/registraduria/votacion
  - v2 co registraduria votacion
  - api/co/registraduria/votacion
  - /api/co/registraduria/votacion
  - api co registraduria votacion
  - api.verifik.co/v2/co/registraduria/votacion
  - 'https://api.verifik.co/v2/co/registraduria/votacion'
  - GET v2/co/registraduria/votacion
  - GET /v2/co/registraduria/votacion
  - co/registraduria/votacion
  - /co/registraduria/votacion
  - registraduria/votacion
  - /registraduria/votacion
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Voting

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/co/registraduria/votacion"
	title="Colombia — Voting Information (Registraduría)"
	summary="Retrieve voting details from the Registraduría Nacional del Estado Civil for a Colombian citizen by document number: address, department, municipality, polling table and voting station."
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
			"name": "documentNumber",
			"type": "String",
			"required": true,
			"description": "Document number of the person to consult, without spaces or points.",
			"example": "123456789"
		}
	]}
	sampleQuery={{"documentNumber":"123456789"}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"success": true,
				"data": {
					"documentNumber": "123456789",
					"firstName": "María",
					"lastName": "González",
					"fullName": "María González",
					"address": "Calle 123 #45-67",
					"department": "Cundinamarca",
					"municipality": "Bogotá D.C.",
					"pollingTable": "123",
					"votingStation": "Colegio San José",
					"votingStationAddress": "Carrera 7 #32-16",
					"status": "active"
				}
			}
		},
		{
			"status": 400,
			"id": "400-1",
			"label": "400",
			"body": {
				"success": false,
				"error": "Voter not found",
				"code": "VOTER_NOT_FOUND"
			}
		}
	]}
/>

## Retrieve Voting Information for Colombian Citizens

## Use Cases

- **Voter Registration Verification**: Confirm voter registration status
- **Election Day Support**: Help voters find their polling locations
- **Demographic Analysis**: Analyze voter distribution and demographics
- **Election Monitoring**: Track voter participation and registration
- **Civic Engagement**: Support democratic processes and voter education

<details>
<summary>Plaintext Markdown Reference</summary>

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/votacion
```

- Query params: `documentNumber`

</details>
