---
id: florida-driver-license
title: "Permis de conduire de Floride"
description: "Service de validation des permis de conduire de Floride"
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

# Validation du permis de conduire de Floride

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/usa/florida/driver-license"
	title="Permis de conduire de Floride"
	summary="Ce service permet de valider le statut, les restrictions, les mentions et les désignations des permis de conduire de Floride. À partir d'un numéro de permis valide, il renvoie le statut du permis, sa date d'expiration, ses restrictions, ses mentions et ses désignations."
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
			"description": "Numéro de permis de la personne à consulter.",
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

### Fonctionnalités

-   **Validation du statut du permis** : vérifiez le statut actuel des permis de conduire de Floride
-   **Informations complètes** : obtenez les restrictions, les mentions et les désignations
-   **Date d'expiration** : récupérez la date d'expiration du permis
-   **Plusieurs langages** : compatible avec JavaScript, Python, Swift et PHP
-   **Données en temps réel** : accès aux informations actuelles issues des registres officiels

<details>
<summary>Référence Markdown en texte brut</summary>

### Endpoint

```
GET https://api.verifik.co/v2/usa/florida/driver-license
```

- Paramètres de requête : `documentNumber`

</details>
