---
id: vehicle-validation-colombia-runt-vehicle-soat-rtm
title: "Validation SOAT et RTM dans le RUNT"
sidebar_label: "RUNT - SOAT et RTM"
description: "Vérifiez le statut de l'assurance obligatoire (SOAT) et du contrôle technique (RTM) des véhicules en Colombie. API en temps réel pour la conformité routière."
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

# Validation SOAT et RTM dans le RUNT

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/co/runt/vehiculo"
	title="Validation SOAT et RTM dans le RUNT"
	summary="Vérifiez le statut de l'assurance obligatoire (SOAT) et du contrôle technique (RTM) des véhicules en Colombie. API en temps réel pour la conformité routière."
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
			"description": "Type de document. Valeurs autorisées : CC, CE, PA, RC, NIT.",
			"example": "CC"
		},
		{
			"name": "documentNumber",
			"type": "string",
			"required": true,
			"description": "Numéro du document du propriétaire du véhicule, sans espaces ni points.",
			"example": "123456789"
		},
		{
			"name": "plate",
			"type": "string",
			"required": true,
			"description": "Plaque du véhicule à consulter.",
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

L'API de validation SOAT et RTM de Verifik donne accès en temps réel au statut des documents obligatoires des véhicules immatriculés en Colombie : l'assurance obligatoire contre les accidents de la circulation (SOAT) et le contrôle technico-mécanique (RTM).

Ce service est essentiel pour s'assurer que les véhicules respectent la réglementation routière colombienne et contribue à éviter les amendes et les problèmes juridiques.

## Quelles informations l'API renvoie-t-elle ?

Lors d'une consultation avec la plaque et le document du propriétaire, l'API renvoie :

-   **Statut du SOAT** : validité, numéro de police, assureur, dates d'émission et d'expiration.
-   **Statut du RTM** : validité, numéro de certificat, centre de diagnostic, dates d'émission et d'expiration.
-   **Détails du véhicule** : marque, ligne, modèle, couleur et statut d'immatriculation.
-   **Vérification du propriétaire** : confirmation du numéro du document associé au véhicule.

## Cas d'usage pour les entreprises

L'API de consultation SOAT et RTM du RUNT est largement utilisée par :

-   **Compagnies d'assurance** : pour vérifier la couverture en cours avant d'émettre de nouvelles polices ou de traiter des sinistres.
-   **Gestion de flotte** : pour surveiller automatiquement les dates d'expiration et planifier les renouvellements.
-   **Applications de VTC** : pour s'assurer que les véhicules des chauffeurs sont en règle pour circuler.
-   **Autorités routières** : pour automatiser les contrôles de conformité et leur application.

## Conformité et qualité des données

### Conformité, disponibilité et exactitude

L'API se connecte directement à des sources officielles telles que le RUNT, ce qui garantit :

-   Des informations vérifiées et à jour.
-   Haute disponibilité et temps de réponse optimaux.
-   Conformité réglementaire avec le code de la route.

### Informations techniques complémentaires

-   **Méthode** : GET
-   **Format de réponse** : JSON
-   **Fréquence de mise à jour** : temps réel
-   **Source officielle** : RUNT Colombie
-   **Couverture** : nationale

## À propos de Verifik

Verifik est une plateforme de vérification d'identité et de conformité qui connecte les entreprises aux sources officielles de données en Amérique latine.

<details>
<summary>Référence Markdown en texte brut</summary>

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehiculo
```

- Paramètres de requête : `documentType`, `documentNumber`, `plate`

</details>
