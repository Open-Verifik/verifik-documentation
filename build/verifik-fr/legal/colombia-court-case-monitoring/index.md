# Colombie — Suivi de portefeuilles judiciaires

> Créez des portefeuilles de dossiers, ajoutez des radicados ou des sujets, lancez des balayages et recevez des webhooks de changement.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/colombia-court-case-monitoring/

### Endpoint

**POST** `https://api.verifik.co/v2/court-monitoring/portfolios`

Créez un portefeuille, puis ajoutez des éléments. La facturation est de $0.10 par dossier actif et par mois UTC.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nom du portefeuille. Example: `Cartera demo`. |
| `scheduleHours` | `number` | No | — | Heures entre les balayages automatiques. Minimum 1. Défaut 24. |
| `active` | `boolean` | No | — | Vrai par défaut. Les portefeuilles inactifs ne sont pas facturés. Example: `true`. |

Les routes d’éléments utilisent un autre corps. Un élément radicado envoie type=radicado et un radicado de 20-25 chiffres. Un élément subject envoie type=subject, documentType et documentNumber.

### Example Request Body

```json
{
  "name": "Cartera demo",
  "scheduleHours": 24,
  "active": true
}
```

### Sample Responses

#### 200 création

Portefeuille créé.

```json
{
  "data": {
    "_id": "674f9e2b1d8c3a001f4b9012",
    "name": "Cartera demo",
    "scheduleHours": 24,
    "active": true,
    "client": "674f9e2b1d8c3a001f4b9001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 balayage

Résumé du balayage.

```json
{
  "data": {
    "checked": 1,
    "changes": 1,
    "failed": 0
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 403

Les jetons de flux et l’absence de client sont refusés.

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404

Portefeuille introuvable pour ce compte.

```json
{
  "code": "NotFound",
  "message": "portfolio_not_found"
}
```

#### 409 nom

Le nom du portefeuille manque.

```json
{
  "code": "Conflict",
  "message": "missing_name"
}
```

Le suivi judiciaire surveille un portefeuille de radicados ou de sujets. Créer un portefeuille ne facture pas. Ajouter un dossier à un portefeuille actif facture **$0.10** pour le mois UTC en cours. Le même dossier est facturé une fois de plus lors du premier passage du planificateur de chaque mois UTC suivant. Les lectures, les changements et les balayages n’ajoutent pas de frais par appel. Un balayage vérifie au plus 25 dossiers déjà facturés pour le mois en cours. Ces routes exigent un jeton propriétaire du compte.

### Endpoint

```http
POST https://api.verifik.co/v2/court-monitoring/portfolios
```

Routes associées : `GET /v2/court-monitoring/portfolios`, `GET /v2/court-monitoring/portfolios/:id`, `POST /v2/court-monitoring/portfolios/:id/items`, `GET /v2/court-monitoring/portfolios/:id/changes?since=` et `POST /v2/court-monitoring/portfolios/:id/sweep`.

### En-têtes

| Paramètre | Valeur | Description |
| --- | --- | --- |
| Accept | `application/json` | Format de la réponse. |
| Authorization | `Bearer <token>` | JWT du client. |

### Paramètres

| Paramètre | Type | Requis | Description | Exemple |
| --- | --- | --- | --- | --- |
| `name` | string | Oui | Nom du portefeuille. | `Cartera demo` |
| `scheduleHours` | number | Non | Intervalle de balayage en heures. | `24` |
| `active` | boolean | Non | Si le portefeuille est actif. | `true` |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.post("https://api.verifik.co/v2/court-monitoring/portfolios", {"name":"Cartera demo","scheduleHours":24,"active":true}, {
	headers: {
		Accept: "application/json",
		Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
	},
});
console.log(data);
```

#### Python

```python
import os, requests

r = requests.post("https://api.verifik.co/v2/court-monitoring/portfolios", json={"name":"Cartera demo","scheduleHours":24,"active":True}, headers={"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"})
print(r.json())
```

#### cURL

```bash
curl -sS -X POST "https://api.verifik.co/v2/court-monitoring/portfolios" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Cartera demo","scheduleHours":24,"active":true}'
```

### Réponse

#### 200 création

```json
{
  "data": {
    "_id": "674f9e2b1d8c3a001f4b9012",
    "name": "Cartera demo",
    "scheduleHours": 24,
    "active": true,
    "client": "674f9e2b1d8c3a001f4b9001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 balayage

```json
{
  "data": {
    "checked": 1,
    "changes": 1,
    "failed": 0
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 403

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "portfolio_not_found"
}
```

#### 409 nom

```json
{
  "code": "Conflict",
  "message": "missing_name"
}
```

#### 409 élément

```json
{
  "code": "Conflict",
  "message": "invalid_radicado"
}
```

## Sandbox

Ces routes de suivi n’ont pas d’exemple sandbox distinct. Un jeton sandbox est authentifié, mais le contrôleur ne bascule pas vers des portefeuilles d’exemple.

### Remarques

- Facturation : $0.10 par dossier actif suivi et par mois UTC.
- Un élément radicado exige 20-25 chiffres. Un élément subject exige documentType et documentNumber.
- Le premier instantané réussi n’émet pas de changement. Une actuación nouvelle ultérieure émet `court_monitoring.case.new_action`. Une nouvelle procédure ultérieure pour un sujet émet `court_monitoring.subject.new_case`.
- Un échec de source est enregistré et émis comme `court_monitoring.item.check_failed`, pas comme une absence de changement.
- Corps du webhook : `{ "type": "court_monitoring.case.new_action", "object": { "radicado": "...", "previousActionId": "...", "lastActionId": "..." } }`.
- Si la facturation mensuelle échoue lors de l’ajout, les éléments nouvellement ajoutés sont supprimés.
