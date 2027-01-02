# Colombie — Consultation d’un dossier de la Fiscalía

> Consultez un dossier public de la Fiscalía par numéro de noticia criminal.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/colombia-fiscalia-caso/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fiscalia/caso`

Envoyez registrationNumber avec 21 ou 23 chiffres.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `registrationNumber` | `string` | Yes | — | Numéro de noticia criminal, 21 ou 23 chiffres. Example: `11001999900020260012345`. |

### Example Query

```json
{
  "registrationNumber": "11001999900020260012345"
}
```

### Sample Responses

#### 200

Dossier public trouvé.

```json
{
  "data": {
    "caseId": "1001",
    "registrationNumber": "11001999900020260012345",
    "status": "ACTIVO",
    "stage": "INDAGACIÓN",
    "law": "Ley 906",
    "office": "FISCALÍA DEMO",
    "unit": "UNIDAD DEMO",
    "section": "DIRECCIÓN SECCIONAL DEMO",
    "department": "CUNDINAMARCA",
    "city": "BOGOTÁ",
    "assignedAt": "2026-01-10",
    "factsDate": "2026-01-02",
    "factsDepartment": "CUNDINAMARCA",
    "factsCity": "BOGOTÁ",
    "lastAction": "ACTUACIÓN DEMO",
    "lastActionAt": "2026-06-01",
    "lastActionRegisteredAt": "2026-06-02",
    "offences": [
      {
        "offence": "DELITO DEMO",
        "qualifier": "NINGUNO",
        "status": "ACTIVO",
        "flag": "SI"
      }
    ],
    "actions": [
      {
        "date": "01-JAN-26",
        "name": "ACTUACIÓN DEMO"
      }
    ]
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

Aucun enregistrement trouvé.

```json
{
  "code": "NotFound",
  "message": "not_found"
}
```

#### 409 paramètres

Paramètres manquants ou invalides.

```json
{
  "code": "MissingParameter",
  "message": "\"registrationNumber\" is required"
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

Cet endpoint renvoie un dossier pénal public : statut, étape, loi, bureau, unité, lieu, infractions et actes. Les dossiers non publics renvoient 404 sans champs du dossier.

Un appel réel coûte **$0.10** lorsque la recherche aboutit. Les échecs et les résultats introuvables ne sont pas facturés.

### Endpoint

```http
GET https://api.verifik.co/v2/co/fiscalia/caso
```

Une correspondance publique renvoie le dossier. Un dossier absent ou non communicable renvoie 404 `not_found`.

### En-têtes

| Paramètre | Valeur | Description |
| --- | --- | --- |
| Accept | `application/json` | Format de la réponse. |
| Authorization | `Bearer <token>` | JWT du client. |

### Paramètres

| Paramètre | Type | Requis | Description | Exemple |
| --- | --- | --- | --- | --- |
| `registrationNumber` | string | Oui | 21 ou 23 chiffres. | `11001999900020260012345` |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/fiscalia/caso", {
	params: {"registrationNumber":"11001999900020260012345"},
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

url = "https://api.verifik.co/v2/co/fiscalia/caso"
params = {"registrationNumber":"11001999900020260012345"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/fiscalia/caso?registrationNumber=11001999900020260012345" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Réponse

#### 200

```json
{
  "data": {
    "caseId": "1001",
    "registrationNumber": "11001999900020260012345",
    "status": "ACTIVO",
    "stage": "INDAGACIÓN",
    "law": "Ley 906",
    "office": "FISCALÍA DEMO",
    "unit": "UNIDAD DEMO",
    "section": "DIRECCIÓN SECCIONAL DEMO",
    "department": "CUNDINAMARCA",
    "city": "BOGOTÁ",
    "assignedAt": "2026-01-10",
    "factsDate": "2026-01-02",
    "factsDepartment": "CUNDINAMARCA",
    "factsCity": "BOGOTÁ",
    "lastAction": "ACTUACIÓN DEMO",
    "lastActionAt": "2026-06-01",
    "lastActionRegisteredAt": "2026-06-02",
    "offences": [
      {
        "offence": "DELITO DEMO",
        "qualifier": "NINGUNO",
        "status": "ACTIVO",
        "flag": "SI"
      }
    ],
    "actions": [
      {
        "date": "01-JAN-26",
        "name": "ACTUACIÓN DEMO"
      }
    ]
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "not_found"
}
```

#### 409 paramètres

```json
{
  "code": "MissingParameter",
  "message": "\"registrationNumber\" is required"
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

| Scénario | Paramètres | Résultat |
| --- | --- | --- |
| Exemple | `registrationNumber=11001999900020260012345` | 200 avec un dossier d’exemple |
| Introuvable | `registrationNumber=11001999900020260012404` | 404 car l’exemple sandbox se termine par 404 |
| Longueur invalide | `registrationNumber=123` | 409 `MissingParameter` |

### Remarques

- `registrationNumber` doit contenir 21 ou 23 chiffres.
- Les dossiers non communicables renvoient le même 404 qu’un dossier absent.
- Prix : $0.10 par recherche réelle réussie.
