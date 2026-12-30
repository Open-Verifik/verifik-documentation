---
id: create-new-token-and-revoke-previous-tokens
sidebar_label: "Créer un nouveau jeton et révoquer les précédents"
slug: /authentication/create-new-token-and-revoke-previous-tokens
title: "Créer un nouveau jeton et révoquer les précédents"
description: "Créez un nouveau jeton et révoquez tous les jetons précédents par sécurité"
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Créer un nouveau jeton et révoquer les précédents

<ApiEndpointWorkbench
	method="POST"
	baseUrl="https://api.verifik.co"
	path="/v2/auth/renew-and-revoke"
	title="Créer un nouveau jeton et révoquer les précédents"
	summary="Fait expirer tous les jetons précédents et émet un nouveau JWT Verifik valable 30 jours, à l'aide de votre jeton actif actuel."
	headers={[
		{
			"name": "Authorization",
			"value": "Bearer <token>",
			"required": true,
			"description": "Votre JWT actuel, qui doit encore être valide."
		}
	]}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
			}
		}
	]}
/>

## Faire expirer et renouveler le jeton (POST)

Ce service effectue deux actions :

1. Il fait expirer tous les jetons générés auparavant avec l'un des autres services mentionnés.
2. Il crée un jeton entièrement nouveau. Ce jeton expire dans 30 jours, comme un jeton Verifik normal.

Il suffit de fournir un jeton valide, et le service fait le reste. Après l'utilisation de ce service, le seul jeton utilisable sera celui qu'il a généré.

**Utilisez ce service si vous pensez qu'un de vos jetons est utilisé par quelqu'un d'autre, ou si vous n'êtes pas sûr que votre équipe et vous soyez les seuls à utiliser les services Verifik.**

<details>
<summary>Référence Markdown en texte brut</summary>

### Endpoint

```
POST https://api.verifik.co/v2/auth/renew-and-revoke
```

</details>
