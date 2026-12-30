# API de consommation

> Nombre de requêtes et coût de votre compte par jour, mois, endpoint, pays ou centre de coûts, et disponibilité mensuelle de SmartCheck. La consultation de l'usage ne consomme pas de crédits.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/usage/

L'API Usage renvoie le nombre de requêtes de votre compte, combien ont abouti et leur coût. Vous pouvez regrouper les totaux par jour, mois, endpoint, pays ou [centre de coûts](/verifik-fr/resources/cost-centers), et télécharger le même rapport en CSV. Un second endpoint renvoie la disponibilité mensuelle de SmartCheck par rapport à votre objectif.

Pour associer un centre de coûts à ces requêtes avant de lire le rapport, suivez [Lier les centres de coûts à votre consommation](/verifik-fr/resources/cost-centers#link-cost-centers-to-your-consumption).

- Les appels à ces endpoints **ne consomment pas de crédits**.
- Chaque compte peut effectuer **60 requêtes par minute** sur l'ensemble des deux endpoints.
- Les dates sont en **UTC**. Un rapport couvre au maximum **12 mois**.

## Obtenir la consommation

### Endpoint

```
GET https://api.verifik.co/v2/usage
```

### En-têtes

| Nom          | Valeur              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Autorisation | `Bearer <token>`   |

### Paramètres

| Nom         | Type    | Requis | Description                                                                                                                               |
| ------------ | ------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `startDate`  | string  | No       | Début de la période au format ISO 8601. Par défaut, 30 jours avant `endDate`.                                                                       |
| `endDate`    | string  | No       | Fin de la période au format ISO 8601. Par défaut, maintenant. La période ne peut pas dépasser 12 mois.                                                   |
| `groupBy`    | string  | No       | `day`, `month`, `endpoint`, `country` ou `costCenter`. Omettez-le pour obtenir des lignes de requêtes paginées au lieu de groupes.                      |
| `costCenter` | string  | No       | Identifiant du centre de coûts, ou `none` pour les requêtes sans centre de coûts.                                                                             |
| `status`     | string  | No       | `ok`, `failed`, or `timed-out`.                                                                                                           |
| `page`       | number  | No       | Numéro de page, à partir de 1.                                                                                                               |
| `limit`      | number  | No       | Éléments par page. Groupes : 100 par défaut, jusqu'à 500. Lignes de requêtes (sans `groupBy`) : 50 par défaut, jusqu'à 100.                                        |
| `format`     | string  | No       | `json` (par défaut) ou `csv`. Les réponses CSV sont envoyées en pièce jointe.                                                                   |

`country` est le code ISO-2 de l'endpoint appelé (`/v2/co/...` correspond à `CO`). Les endpoints non liés à un pays, comme la biométrie, sont regroupés sous `null`.

### Requête

#### cURL

```bash
curl -G "https://api.verifik.co/v2/usage" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "startDate=2026-08-01T00:00:00Z" \
  --data-urlencode "endDate=2026-09-30T23:59:59Z" \
  --data-urlencode "groupBy=month"
```

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/usage", {
	headers: { Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
	params: {
		startDate: "2026-08-01T00:00:00Z",
		endDate: "2026-09-30T23:59:59Z",
		groupBy: "month",
	},
});

console.log(data.data.totals);
```

#### Python

```python
import os
import requests

response = requests.get(
    "https://api.verifik.co/v2/usage",
    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},
    params={
        "startDate": "2026-08-01T00:00:00Z",
        "endDate": "2026-09-30T23:59:59Z",
        "groupBy": "month",
    },
)

print(response.json()["data"]["totals"])
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/usage', [
  'headers' => ['Authorization' => 'Bearer ' . getenv('VERIFIK_TOKEN')],
  'query' => [
    'startDate' => '2026-08-01T00:00:00Z',
    'endDate' => '2026-09-30T23:59:59Z',
    'groupBy' => 'month',
  ],
]);

echo $response->getBody();
```

### Réponse

#### 200

```json
{
	"data": {
		"startDate": "2026-08-01T00:00:00.000Z",
		"endDate": "2026-09-30T23:59:59.000Z",
		"groupBy": "month",
		"source": "apiRequests",
		"totals": { "totalRequests": 1075, "ok": 790, "failed": 285, "timedOut": 0, "costUSD": 240.75 },
		"groups": [
			{ "key": "2026-08", "totalRequests": 324, "ok": 210, "failed": 114, "timedOut": 0, "costUSD": 56.6 },
			{ "key": "2026-09", "totalRequests": 751, "ok": 580, "failed": 171, "timedOut": 0, "costUSD": 184.15 }
		],
		"page": 1,
		"limit": 100,
		"totalGroups": 2,
		"pages": 1
	}
}
```

#### 409

```json
{
	"code": "Conflict",
	"message": "date_range_exceeds_12_months"
}
```

#### 429

```json
{
	"code": "TooManyRequests",
	"message": "Usage API allows 60 requests per minute"
}
```

### Champs de la réponse

| Champ                | Description                                                                                                                                         |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `source`             | `apiRequests` lorsque les chiffres proviennent des journaux de requêtes. `credits` lorsque la période n'a pas de journaux et que les totaux proviennent de votre registre de facturation. |
| `totals`             | Totaux pour toute la période.                                                                                                                          |
| `groups[].key`       | Valeur du groupe : date, mois, chemin d'endpoint, pays ISO-2 ou identifiant de centre de coûts.                                                                    |
| `groups[].ok`        | Requêtes ayant renvoyé un résultat.                                                                                                                    |
| `groups[].failed`    | Requêtes ayant renvoyé une erreur, y compris les entrées invalides et les enregistrements introuvables.                                                                     |
| `groups[].timedOut`  | Requêtes ayant expiré auprès de la source.                                                                                                             |
| `groups[].costUSD`   | Montant facturé. Seules les requêtes abouties sont facturées : les échecs et les expirations n'ajoutent rien ici.                                            |
| `groups[].costCenterCode`, `costCenterName` | Présent lorsque `groupBy=costCenter`.                                                                                           |

Lorsque `source` vaut `credits`, les détails comme `failed` et `timedOut` peuvent être à zéro, car le registre de facturation n'enregistre que les appels facturés.

### Export CSV

Ajoutez `format=csv` pour télécharger les mêmes groupes dans un fichier :

```bash
curl -G "https://api.verifik.co/v2/usage" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "groupBy=costCenter" \
  --data-urlencode "format=csv" \
  -o usage.csv
```

```
costCenter,costCenterCode,costCenterName,totalRequests,ok,failed,timedOut,costUSD
6acfbd5792451bac5d0a7eac,SPAIN-OPS,Spain operations,751,580,171,0,184.15
,,,42,30,12,0,8.4
```

La dernière ligne regroupe les requêtes sans centre de coûts. Sans `groupBy`, le CSV contient une ligne par requête avec `createdAt`, `endpoint`, `code`, `status`, `statusCode`, `country`, `costCenter`, `cost` et `duration`. Les cellules commençant par `=`, `+`, `-` ou `@` sont précédées de `'` pour que les tableurs ne les exécutent pas comme des formules.

### En-têtes de limite de débit

Chaque réponse des endpoints Usage de cette page (`/v2/usage…`) inclut `X-RateLimit-Limit`, `X-RateLimit-Remaining` et `X-RateLimit-Reset` (secondes Unix). Un `429` de ces endpoints inclut aussi `Retry-After` en secondes. Les autres endpoints Verifik n'envoient pas ces en-têtes à chaque réponse.

## Obtenir la disponibilité mensuelle

### Endpoint

```
GET https://api.verifik.co/v2/usage/availability
```

Renvoie la disponibilité de SmartCheck pour votre compte par mois civil (UTC), avec une ventilation par service. Le mois en cours porte `partial: true` et se met à jour au fil du mois.

### Paramètres

| Nom     | Type   | Requis | Description                                             |
| -------- | ------ | -------- | ------------------------------------------------------- |
| `months` | number | No       | Nombre de mois à renvoyer, de 1 à 12. Par défaut : 6.      |
| `code`   | string | No       | Limiter la ventilation à un code de service.                |

### Mode de calcul de la disponibilité

La disponibilité est la part des requêtes auxquelles le service a répondu :

```
availability = successes / (successes + serviceFailures)
```

- Les **succès** sont les requêtes ayant renvoyé un résultat.
- Les **défaillances du service** sont les expirations, les erreurs `5xx`, les réponses `408` et `504`, et `Endpoint_out_of_service`.
- Les **erreurs client** (paramètres invalides, enregistrements introuvables, erreurs d'authentification et autres réponses `4xx`) figurent dans `clientErrors` et sont **exclues** du calcul.

`met` compare le mois à `target`. Sa valeur est `null` pour un mois sans requête mesurable.

### Requête

```bash
curl -G "https://api.verifik.co/v2/usage/availability" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "months=3"
```

### Réponse

```json
{
	"data": {
		"target": 0.95,
		"months": [
			{
				"month": "2026-09",
				"partial": false,
				"successes": 580,
				"serviceFailures": 47,
				"clientErrors": 124,
				"sli": 0.92504,
				"met": false,
				"services": [
					{
						"code": "colombia_api_military_situation",
						"name": "Colombia — Military service status",
						"successes": 114,
						"serviceFailures": 2,
						"clientErrors": 17,
						"sli": 0.98276
					}
				]
			}
		]
	}
}
```

Les mêmes chiffres figurent dans l'espace client, sous [Status Check](https://ai.verifik.co/smart-monitor/status-check). Consultez l'[accord de niveau de service](/verifik-fr/legal/service-level-agreement) pour connaître les engagements correspondants. L'objectif de référence smartCHECK publié dans cet accord est de **90 %**. Le champ `target` est la valeur configurée pour le compte.

Le mode de facturation des crédits, y compris le paramètre `includeCost=true` sur les requêtes éligibles, est décrit dans la [politique de facturation et de consommation de crédits](/verifik-fr/legal/billing-policy#include-cost).
