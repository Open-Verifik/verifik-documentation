---
id: account-information
title: "Informations du compte"
sidebar_label: "Informations du compte"
description: "Récupérez les informations du client, y compris les crédits, l'abonnement et les paramètres"
hide_table_of_contents: true
keywords:
  - v2/clients/me
  - /v2/clients/me
  - v2 clients me
  - api/clients/me
  - /api/clients/me
  - api clients me
  - api.verifik.co/v2/clients/me
  - 'https://api.verifik.co/v2/clients/me'
  - GET v2/clients/me
  - GET /v2/clients/me
  - clients/me
  - /clients/me
slug: /clients/account-information
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Informations du compte

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/clients/me"
	title="Informations du compte"
	summary="Ce service vous permet d'obtenir vos informations client, ainsi que des détails sur vos crédits, votre abonnement et vos paramètres."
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
			"name": "populates[]",
			"type": "string",
			"required": false,
			"description": "Cette option permet d'inclure des populates pour obtenir plus d'informations liées à votre compte client. Valeurs : clientSubscriptionPlan, clientSubscriptionPlan.subscriptionPlan, clientSettings",
			"enum": [
				"clientSubscriptionPlan"
			]
		}
	]}
	sampleQuery={{"populates":["clientSubscriptionPlan.subscriptionPlan"]}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200 OK",
			"body": {
				"data": {
					"avatar": null,
					"initialIpAddress": null,
					"secretKey": null,
					"deletedAt": null,
					"_id": "613a3a48f2c84b454153add7",
					"active": true,
					"isEmailVerified": true,
					"isPhoneVerified": true,
					"isVerified": true,
					"otpSentAt": null,
					"requestsCount": 0,
					"subscriptionPlan": "61337217cbbb97a96877e984",
					"email": "jorgemanuel@verifik.co",
					"phone": "7809843183",
					"countryCode": "+1",
					"name": "JORGE MANUEL SANCHEZ",
					"updatedAt": "2025-03-12T17:37:13.526Z",
					"createdAt": "2021-09-09T16:46:01.334Z",
					"__v": 0,
					"totalRequestsCount": 1403,
					"credits": 114.03000000000034,
					"emailOTPCount": 0,
					"isBiometricVerified": false,
					"language": "es",
					"otp": "$2a$10$Q3wDasZgVWLuhEoYatVun.RBdItctOPNZ5lnXNWisZI0L.cFqM5b.",
					"phoneOTPCount": 0,
					"emailOTPSentAt": "2023-08-03T05:21:42.000Z",
					"status": "joined",
					"workSpace": "6647c29855503eb3e836449d",
					"clientSettings": "64cbd0717ae61d030ba39195",
					"JWTPhrase": "123456",
					"stripeCustomer": "cus_Q6iF3XDQgBQ8ZA",
					"clientSubscriptionPlan": {
						"projects": {
							"smartLinkLimit": 5,
							"smartAccessLimit": 5,
							"smartEnrollLimit": 5,
							"datAPILimit": 20,
							"globally": 20
						},
						"_id": "67c0d39dd4b3dec0fc4c81a7",
						"client": "613a3a48f2c84b454153add7",
						"name": "Plus",
						"subscriptionPlan": {
							"projects": {
								"datAPILimit": 20,
								"globally": 20,
								"smartAccessLimit": 5,
								"smartEnrollLimit": 5,
								"smartLinkLimit": 5
							},
							"_id": "644f2a3ef19094d3b3f66b7f",
							"amount": 249,
							"trialDays": 0,
							"active": true,
							"visible": true,
							"name": "Plus",
							"code": "smart_check_plus_plan",
							"limit": 100,
							"interval": "month",
							"intervalCount": 1,
							"currency": "USD",
							"stripeProduct": "prod_Nlo8FqIrzIfTkS",
							"stripePrice": "price_1N0GWgFO6i3ofqGHOOUioaUt"
						},
						"stripeSubscription": "sub_1QxEGqFO6i3ofqGH0fyDzHNJ",
						"category": "credits",
						"code": "smart_check_plus_plan",
						"interval": "month",
						"intervalCount": 1,
						"active": true,
						"lastFour": "4242",
						"cardBrand": "visa",
						"cardExpMonth": "2",
						"cardExpYear": "2027",
						"startDate": "2025-02-27T21:05:28.000Z",
						"endDate": "2025-03-27T21:05:28.000Z",
						"autoRenew": true,
						"notes": "new subscription -> sub_1QxEGqFO6i3ofqGH0fyDzHNJ"
					},
					"person": null
				}
			}
		},
		{
			"status": 401,
			"id": "401-1",
			"label": "401 Unauthorized",
			"body": {
				"error": "Unauthorized"
			}
		},
		{
			"status": 403,
			"id": "403-2",
			"label": "403 Forbidden",
			"body": {
				"error": "Forbidden"
			}
		}
	]}
/>

## Champs de la réponse

| Champ | Type | Description |
|-------|------|-------------|
| `_id` | String | ID client |
| `email` | String | Adresse e-mail du client |
| `phone` | String | Numéro de téléphone du client |
| `name` | String | Nom complet du client |
| `credits` | Number | Crédits disponibles |
| `totalRequestsCount` | Number | Nombre total de requêtes API effectuées |
| `isEmailVerified` | Boolean | Statut de vérification de l'e-mail |
| `isPhoneVerified` | Boolean | Statut de vérification du téléphone |
| `isBiometricVerified` | Boolean | Statut de vérification biométrique |
| `clientSubscriptionPlan` | Object | Détails de l'abonnement |

<details>
<summary>Référence Markdown en texte brut</summary>

### Endpoint

```
GET https://api.verifik.co/v2/clients/me
```

- Paramètres de requête : `populates[]`

</details>
