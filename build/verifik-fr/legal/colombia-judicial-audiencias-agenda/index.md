# Colombie — Agenda des audiences

> Listez l’agenda d’une juridiction Rama Judicial pour une période.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/colombia-judicial-audiencias-agenda/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/audiencias/agenda`

Envoyez fromDate, toDate et un courtCode de 12 chiffres.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fromDate` | `string` | Yes | — | Date de début, YYYY-MM-DD. Example: `2026-11-01`. |
| `toDate` | `string` | Yes | — | Date de fin, YYYY-MM-DD. Example: `2026-11-30`. |
| `courtCode` | `string` | Yes | — | Code de juridiction de 12 chiffres. Example: `110019999001`. |
| `page` | `string` | No | — | Page de résultats. La taille de page est 20. Example: `1`. |

### Example Query

```json
{
  "fromDate": "2026-11-01",
  "toDate": "2026-11-30",
  "courtCode": "110019999001"
}
```

### Sample Responses

#### 200 trouvé

Audiences trouvées.

```json
{
  "data": {
    "found": true,
    "courtCode": "110019999001",
    "fromDate": "2026-11-01",
    "toDate": "2026-11-30",
    "hearings": [
      {
        "id": "2026-100001",
        "radicado": "11001999900120260012300",
        "hearingType": "Libre",
        "status": "Programada",
        "scheduledAt": "2026-11-26T11:30:00",
        "startTime": "11:30",
        "courtCode": "110019999001",
        "court": "Juzgado demo",
        "city": "BOGOTÁ",
        "department": "BOGOTÁ",
        "room": "Sala 1",
        "platform": "Videoconferencia",
        "joinUrl": "https://example.com/hearings/demo",
        "recordingUrl": null,
        "notes": null
      }
    ],
    "pagination": {
      "page": 1,
      "total": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 vide

Aucune audience.

```json
{
  "data": {
    "found": false,
    "courtCode": "110019999001",
    "fromDate": "2026-11-01",
    "toDate": "2026-11-30",
    "hearings": [],
    "pagination": {
      "page": 1,
      "total": 0
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 paramètres

Paramètres manquants ou invalides.

```json
{
  "code": "MissingParameter",
  "message": "\"courtCode\" is required"
}
```

#### 409 source

Source indisponible.

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 402 crédits

Crédits insuffisants.

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

Cet endpoint liste les audiences d’une juridiction et d’une période. Chaque audience peut inclure le statut, l’horaire, la salle et les liens publics de connexion ou d’enregistrement lorsque la source les fournit. Les coordonnées du demandeur sont omises. Pour un seul dossier, utilisez les [audiences par radicado](/verifik-fr/legal/colombia-judicial-audiencias).

Un appel réel coûte **$0.10** lorsque la recherche aboutit. Les échecs et les résultats introuvables ne sont pas facturés.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/audiencias/agenda
```

Aucune audience donne HTTP 200 avec `found: false`.

### En-têtes

| Paramètre | Valeur | Description |
| --- | --- | --- |
| Accept | `application/json` | Format de la réponse. |
| Authorization | `Bearer <token>` | JWT du client. |

### Paramètres

| Paramètre | Type | Requis | Description | Exemple |
| --- | --- | --- | --- | --- |
| `fromDate` | string | Oui | YYYY-MM-DD | `2026-11-01` |
| `toDate` | string | Oui | YYYY-MM-DD | `2026-11-30` |
| `courtCode` | string | Oui | Code de juridiction de 12 chiffres. | `110019999001` |
| `page` | string | Non | Numéro de page. | `1` |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/audiencias/agenda", {
	params: {"fromDate":"2026-11-01","toDate":"2026-11-30","courtCode":"110019999001"},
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

url = "https://api.verifik.co/v2/co/rama/audiencias/agenda"
params = {"fromDate":"2026-11-01","toDate":"2026-11-30","courtCode":"110019999001"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/audiencias/agenda?fromDate=2026-11-01&toDate=2026-11-30&courtCode=110019999001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Réponse

#### 200 trouvé

```json
{
  "data": {
    "found": true,
    "courtCode": "110019999001",
    "fromDate": "2026-11-01",
    "toDate": "2026-11-30",
    "hearings": [
      {
        "id": "2026-100001",
        "radicado": "11001999900120260012300",
        "hearingType": "Libre",
        "status": "Programada",
        "scheduledAt": "2026-11-26T11:30:00",
        "startTime": "11:30",
        "courtCode": "110019999001",
        "court": "Juzgado demo",
        "city": "BOGOTÁ",
        "department": "BOGOTÁ",
        "room": "Sala 1",
        "platform": "Videoconferencia",
        "joinUrl": "https://example.com/hearings/demo",
        "recordingUrl": null,
        "notes": null
      }
    ],
    "pagination": {
      "page": 1,
      "total": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 vide

```json
{
  "data": {
    "found": false,
    "courtCode": "110019999001",
    "fromDate": "2026-11-01",
    "toDate": "2026-11-30",
    "hearings": [],
    "pagination": {
      "page": 1,
      "total": 0
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 paramètres

```json
{
  "code": "MissingParameter",
  "message": "\"courtCode\" is required"
}
```

#### 409 source

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 402 crédits

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

## Sandbox

Un jeton sandbox renvoie l’exemple ci-dessous et ne déduit pas de crédits. La validation de la requête s’applique toujours.

Le sandbox renvoie une audience d’exemple. Les paramètres obligatoires de date et de juridiction restent validés.

### Remarques

- `courtCode` doit contenir 12 chiffres.
- Les dates doivent être au format YYYY-MM-DD.
- Prix : $0.10 par recherche réelle réussie.
- Audiences d’un dossier : [audiences par radicado](/verifik-fr/legal/colombia-judicial-audiencias).
