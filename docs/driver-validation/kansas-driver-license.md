---
id: kansas-driver-license
title: Kansas Driver License
description: Kansas driver license verification service
slug: /driver-validation/kansas-driver-license
hide_table_of_contents: true
keywords:
  - v2/usa/kansas/driver-license
  - /v2/usa/kansas/driver-license
  - v2 usa kansas driver-license
  - api/usa/kansas/driver-license
  - /api/usa/kansas/driver-license
  - api usa kansas driver-license
  - api.verifik.co/v2/usa/kansas/driver-license
  - 'https://api.verifik.co/v2/usa/kansas/driver-license'
  - GET v2/usa/kansas/driver-license
  - GET /v2/usa/kansas/driver-license
  - usa/kansas/driver-license
  - /usa/kansas/driver-license
  - kansas/driver-license
  - /kansas/driver-license
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Kansas Driver's License Verification

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/usa/kansas/driver-license"
	title="Kansas Driver License"
	summary="The Kansas Driver License Validation Service allows developers to programmatically validate the status, restrictions, endorsements, and designations of Kansas driver licenses. By providing a valid Kansas driver license number, users can obtain a response that includes details such as the license status, expiration date, any restriction…"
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
			"description": "Document number of the person to be queried.",
			"example": "K12345678"
		},
		{
			"name": "dateOfBirth",
			"type": "String",
			"required": true,
			"description": "The birthdate of the license holder (format: DD/MM/YYYY).",
			"example": "29/1/1974"
		},
		{
			"name": "firstName",
			"type": "String",
			"required": true,
			"description": "Name of the license holder.",
			"example": "MATEO"
		},
		{
			"name": "lastName",
			"type": "String",
			"required": true,
			"description": "Last name of the license holder.",
			"example": "VERIFIK"
		}
	]}
	sampleQuery={{"documentNumber":"K12345678","dateOfBirth":"29/01/1974","firstName":"MATEO","lastName":"VERIFIK"}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"data": {
					"cdlStatus": "",
					"currentCredentialInformation": [
						{
							"credentialType": "Driver's License",
							"issueDate": "03/04/2020",
							"expirationDate": "01/29/2026"
						}
					],
					"dateOfBirth": "29/1/1974",
					"dlNumber": "K02884565",
					"dlStatus": "Valid",
					"documentNumber": "K12345678",
					"firstName": "MATEO",
					"lastName": "VERIFIK",
					"systemGeneratedDl": "N"
				},
				"signature": {
					"dateTime": "January 19, 2024 4:36 PM",
					"message": "Certified by Verifik.co"
				},
				"id": "1Q8UH"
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
				"message": "missing documentNumber\n. missing dateOfBirth\n. missing firstName\n. missing lastName\n"
			}
		},
		{
			"status": 409,
			"id": "409-3",
			"label": "409 (Format Error)",
			"body": {
				"code": "MissingParameter",
				"message": "dateOfBirth format required: DD/MM/YYYY\n"
			}
		}
	]}
/>

### Features

-   **Comprehensive License Validation**: Validate status, restrictions, endorsements, and designations
-   **Multiple Required Parameters**: Document number, date of birth, first name, and last name
-   **Detailed License Information**: Get issue date, expiration date, and credential type
-   **Multiple Programming Languages**: Support for JavaScript, Python, Swift, and PHP
-   **State Compliance**: Essential for verifying driver credentials and ensuring compliance

<details>
<summary>Plaintext Markdown Reference</summary>

### Endpoint

```
GET https://api.verifik.co/v2/usa/kansas/driver-license
```

- Query params: `documentNumber`, `dateOfBirth`, `firstName`, `lastName`

</details>
