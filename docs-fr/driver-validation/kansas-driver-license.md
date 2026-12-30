---
id: kansas-driver-license
title: "Permis de conduire du Kansas"
description: "Service de vérification des permis de conduire du Kansas"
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

# Vérification du permis de conduire du Kansas

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/usa/kansas/driver-license"
	title="Permis de conduire du Kansas"
	summary="Ce service permet de valider par programme le statut, les restrictions, les mentions et les désignations des permis de conduire du Kansas. À partir d'un numéro de permis valide, la réponse inclut le statut du permis, sa date d'expiration et ses éventuelles restrictions."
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
			"example": "K12345678"
		},
		{
			"name": "dateOfBirth",
			"type": "String",
			"required": true,
			"description": "Date de naissance du titulaire (format : DD/MM/YYYY).",
			"example": "29/1/1974"
		},
		{
			"name": "firstName",
			"type": "String",
			"required": true,
			"description": "Prénom du titulaire du permis.",
			"example": "MATEO"
		},
		{
			"name": "lastName",
			"type": "String",
			"required": true,
			"description": "Nom de famille du titulaire du permis.",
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

### Fonctionnalités

-   **Validation complète du permis** : vérifiez le statut, les restrictions, les mentions et les désignations
-   **Plusieurs paramètres requis** : numéro de document, date de naissance, prénom et nom
-   **Informations détaillées** : date de délivrance, date d'expiration et type de titre
-   **Plusieurs langages** : compatible avec JavaScript, Python, Swift et PHP
-   **Conformité** : essentiel pour vérifier les titres des conducteurs et respecter les règles

<details>
<summary>Référence Markdown en texte brut</summary>

### Endpoint

```
GET https://api.verifik.co/v2/usa/kansas/driver-license
```

- Paramètres de requête : `documentNumber`, `dateOfBirth`, `firstName`, `lastName`

</details>
