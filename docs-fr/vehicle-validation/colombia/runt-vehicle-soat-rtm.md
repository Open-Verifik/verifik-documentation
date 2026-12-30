---
id: vehicle-validation-colombia-runt-vehicle-soat-rtm
title: "SOAT and RTM Validation in RUNT"
sidebar_label: "RUNT - SOAT et RTM"
description: "Verify the status of mandatory insurance (SOAT) and technical review (RTM) for vehicles in Colombia. Real-time API for traffic compliance."
hide_table_of_contents: true
keywords:
  - v2/co/runt/vehiculo
  - /v2/co/runt/vehiculo
  - v2 co runt vehiculo
  - api/co/runt/vehiculo
  - /api/co/runt/vehiculo
  - api co runt vehiculo
  - api.verifik.co/v2/co/runt/vehiculo
  - 'https://api.verifik.co/v2/co/runt/vehiculo'
  - GET v2/co/runt/vehiculo
  - GET /v2/co/runt/vehiculo
  - co/runt/vehiculo
  - /co/runt/vehiculo
  - runt/vehiculo
  - /runt/vehiculo
slug: /vehicle-validation/colombia/runt-vehicle-soat-rtm
---

import Head from '@docusaurus/Head';
import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

export const structuredData = {
"@context": "https://schema.org",
"@type": "TechArticle",
"headline": "SOAT and RTM Validation in RUNT | Verifik API Colombia",
"description": "Verify the status of mandatory insurance (SOAT) and technical review (RTM) for vehicles in Colombia. Real-time API for traffic compliance.",
"articleSection": "API Documentation",
"keywords": "SOAT Colombia, RTM Colombia, RUNT API, vehicle validation, mandatory insurance"
};

<Head>
	<script type="application/ld+json">{JSON.stringify(structuredData)}</script>
</Head>

# SOAT and RTM Validation in RUNT

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/co/runt/vehiculo"
	title="SOAT and RTM Validation in RUNT"
	summary="Verify the status of mandatory insurance (SOAT) and technical review (RTM) for vehicles in Colombia. Real-time API for traffic compliance."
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
			"name": "documentType",
			"type": "string",
			"required": true,
			"description": "Document type. Allowed values are: CC, CE, PA, RC, NIT.",
			"example": "CC"
		},
		{
			"name": "documentNumber",
			"type": "string",
			"required": true,
			"description": "Document number of the owner of the vehicle, without spaces or periods.",
			"example": "123456789"
		},
		{
			"name": "plate",
			"type": "string",
			"required": true,
			"description": "Vehicle plate to consult.",
			"example": "ABC123"
		}
	]}
	sampleQuery={{"documentType":"CC","documentNumber":"123456789","plate":"ABC123"}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"data": {
					"documentType": "CC",
					"documentNumber": "123456789",
					"plate": "XXXXX",
					"vehicleInformation": {
						"color": "PLATEADO",
						"brand": "CHERY",
						"line": "QQ3 SQR7080 S116",
						"status": "ACTIVO",
						"enrollmentDate": "07/10/2010",
						"plate": "XXXXX"
					},
					"soat": {
						"valid": true,
						"expeditionDate": "10/09/2021",
						"dueDate": "11/09/2022",
						"coverageStartDate": "12/09/2021",
						"soatNumber": "XXXXXX"
					},
					"techReview": {
						"valid": true,
						"reviewNumber": "XXXXX",
						"expeditionDate": "12/09/2021",
						"dueDate": "12/09/2022",
						"requireTechReview": true
					},
					"consultationDateTime": "2022-03-03T17:10:00.568Z"
				},
				"signature": {
					"dateTime": "March 3, 2022 12:10 PM",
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
				"message": "missing documentType\n. missing documentNumber\n. missing plate\n"
			}
		},
		{
			"status": 409,
			"id": "409-3",
			"label": "409 - Invalid Document Type",
			"body": {
				"code": "MissingParameter",
				"message": "documentType must be one of: [CC]"
			}
		}
	]}
/>

Verifik’s SOAT and RTM Validation API provides real-time access to the status of mandatory documents for vehicles registered in Colombia: the Mandatory Traffic Accident Insurance (SOAT) and the Mechanical Technical Review (RTM).

This service is critical for ensuring that vehicles comply with Colombian traffic regulations, helping to prevent fines and legal issues.

## Quelles informations l'API renvoie-t-elle ?

When a query is made using the license plate and owner's document, the API returns:

-   **SOAT Status**: Validity, policy number, insurer, issuance and expiration dates.
-   **RTM Status**: Validity, certificate number, diagnostic center, issuance and expiration dates.
-   **Vehicle Details**: Make, line, model, color, and registration status.
-   **Owner Verification**: Confirmation of the document number associated with the vehicle.

## Business Use Cases

The RUNT SOAT and RTM query API is widely used for:

-   **Insurance Companies**: To verify current coverage before issuing new policies or processing claims.
-   **Fleet Management**: To automatically monitor expiration dates and schedule renewals.
-   **Ride-Hailing Apps**: To ensure that drivers' vehicles are legally compliant to operate.
-   **Traffic Authorities**: To automate compliance checks and enforcement.

## Compliance & Data Quality

### Conformité, disponibilité et exactitude

L'API se connecte directement à des sources officielles telles que le RUNT, ce qui garantit :

-   Des informations vérifiées et à jour.
-   Haute disponibilité et temps de réponse optimaux.
-   Regulatory compliance with traffic laws.

### Informations techniques complémentaires

-   **Method**: GET
-   **Format de réponse** : JSON
-   **Update frequency**: Real-time
-   **Official source**: RUNT Colombia
-   **Coverage**: Nationwide

## About Verifik

Verifik est une plateforme de vérification d'identité et de conformité qui connecte les entreprises aux sources officielles de données en Amérique latine.

<details>
<summary>Référence Markdown en texte brut</summary>

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehiculo
```

- Query params: `documentType`, `documentNumber`, `plate`

</details>
