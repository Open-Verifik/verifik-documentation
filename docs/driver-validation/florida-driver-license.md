---
id: florida-driver-license
title: Florida Driver License
description: Florida driver license validation service
slug: /driver-validation/florida-driver-license
hide_table_of_contents: true
keywords:
  - v2/usa/florida/driver-license
  - /v2/usa/florida/driver-license
  - v2 usa florida driver-license
  - api/usa/florida/driver-license
  - /api/usa/florida/driver-license
  - api usa florida driver-license
  - api.verifik.co/v2/usa/florida/driver-license
  - 'https://api.verifik.co/v2/usa/florida/driver-license'
  - GET v2/usa/florida/driver-license
  - GET /v2/usa/florida/driver-license
  - usa/florida/driver-license
  - /usa/florida/driver-license
  - florida/driver-license
  - /florida/driver-license
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Florida Driver License Validation

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/usa/florida/driver-license"
	title="Florida Driver License"
	summary="This service allows developers to validate the status, restrictions, endorsements, and designations of Florida driver licenses. By providing a valid Florida driver license number, the service response with the license status, expiration date, restrictions, endorsements, and designations."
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
			"example": "B123-456-78-910-0"
		}
	]}
	sampleQuery={{"documentNumber":"B123-456-78-910-0"}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"data": {
					"designations": "None on Record",
					"documentNumber": "B123-456-78-910-0",
					"endorsements": "None on Record",
					"restrictions": "None on Record",
					"status": "As of February 26, 2024, at 12:11 AM, Florida driver license number B123-456-78-910-0 is Valid. This license is a Class E with an expiration date of 12/28/2026."
				},
				"signature": {
					"dateTime": "March 12, 2024 8:15 PM",
					"message": "Certified by Verifik.co"
				},
				"id": "XUXSL"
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
				"message": "missing documentType\n. missing documentNumber\n"
			}
		},
		{
			"status": 409,
			"id": "409-3",
			"label": "409 (Invalid Type)",
			"body": {
				"code": "MissingParameter",
				"message": "documentType must be one of: [DNIAR]"
			}
		}
	]}
/>

### Features

-   **License Status Validation**: Validate the current status of Florida driver licenses
-   **Comprehensive Information**: Get restrictions, endorsements, and designations
-   **Expiration Date**: Retrieve license expiration information
-   **Multiple Programming Languages**: Support for JavaScript, Python, Swift, and PHP
-   **Real-time Data**: Access to current license information from official records

<details>
<summary>Plaintext Markdown Reference</summary>

### Endpoint

```
GET https://api.verifik.co/v2/usa/florida/driver-license
```

- Query params: `documentNumber`

</details>
