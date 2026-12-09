---
id: ontario-driver-license
title: Ontario Driver License
description: Ontario driver license verification service
slug: /driver-validation/ontario-driver-license
hide_table_of_contents: true
keywords:
  - v2/ca/ontario/driver-license
  - /v2/ca/ontario/driver-license
  - v2 ca ontario driver-license
  - api/ca/ontario/driver-license
  - /api/ca/ontario/driver-license
  - api ca ontario driver-license
  - api.verifik.co/v2/ca/ontario/driver-license
  - 'https://api.verifik.co/v2/ca/ontario/driver-license'
  - GET v2/ca/ontario/driver-license
  - GET /v2/ca/ontario/driver-license
  - ca/ontario/driver-license
  - /ca/ontario/driver-license
  - ontario/driver-license
  - /ontario/driver-license
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Ontario Driver License

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/ca/ontario/driver-license"
	title="Ontario Driver License"
	summary="The Ontario Driver's License service allows you to quickly obtain essential information about a driver's license issued in the province of Ontario, Canada. By providing the document number, you can access details such as the license status and the associated verification number."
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
			"description": "Driver's license to consult, all data must be entered exactly as found in this document.",
			"example": "M4596-07657-60824"
		}
	]}
	sampleQuery={{"documentNumber":"M4596-07657-60824"}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"data": {
					"documentNumber": "M4596-07657-60824",
					"licenceStatus": "Valid",
					"verificationNumber": "123V5"
				},
				"signature": {
					"dateTime": "March 12, 2024 3:47 PM",
					"message": "Certified by Verifik.co"
				},
				"id": "8X9FD"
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

### Features

-   **License Status Verification**: Quickly obtain essential information about Ontario driver licenses
-   **Simple Parameter**: Only requires document number for verification
-   **Verification Number**: Get the associated verification number for additional validation
-   **Multiple Programming Languages**: Support for JavaScript, Python, Swift, and PHP
-   **Regulatory Compliance**: Perfect for identification and regulatory purposes

<details>
<summary>Plaintext Markdown Reference</summary>

### Endpoint

```
GET https://api.verifik.co/v2/ca/ontario/driver-license
```

- Query params: `documentNumber`

</details>
