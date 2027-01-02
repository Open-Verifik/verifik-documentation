# Colombie — Recherche de procédures SAMAI

> Recherchez les dossiers administratifs publics SAMAI par radicado de 23 chiffres et code de corporation.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/colombia-samai-procesos/

### Endpoint

**GET** `https://api.verifik.co/v2/co/samai/procesos`

Envoyez radicado et corporacion. page est facultatif.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `radicado` | `string` | Yes | — | Radicado de 23 chiffres. Example: `11001999900020260022300`. |
| `corporacion` | `string` | Yes | — | Code de corporation, 4-12 chiffres, issu du catalogue SAMAI. Example: `1100103`. |
| `page` | `string` | No | — | Page de résultats. La taille de page est 10. |

### Example Query

```json
{
  "radicado": "11001999900020260022300",
  "corporacion": "1100103"
}
```

### Sample Responses

#### 200

Dossiers administratifs trouvés.

```json
{
  "data": {
    "radicado": "11001999900020260022300",
    "corporacion": "1100103",
    "found": true,
    "processes": [
      {
        "radicado": "11001999900020260022300",
        "corporacion": "1100103",
        "despacho": "DESPACHO DEMO",
        "ponente": "PONENTE DEMO",
        "clase": "ACCIONES DE TUTELA",
        "asunto": "ASUNTO DEMO",
        "demandante": "MATEO VERIFIK",
        "demandado": "ENTIDAD DEMO",
        "fechaIngreso": "2026-03-01",
        "vigente": true,
        "esPrivado": false,
        "guid": "demo-guid-001"
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "total": 1,
      "pages": 1
    }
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
  "message": "No registra información en SAMAI."
}
```

#### 409 paramètres

Paramètres manquants ou invalides.

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
}
```

#### 409 requête invalide

La source a rejeté la requête.

```json
{
  "code": "Conflict",
  "message": "invalid_samai_query"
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

Cet endpoint recherche les dossiers administratifs publics. Obtenez `corporacion` via les [corporations SAMAI](/verifik-fr/legal/colombia-samai-corporaciones). La réponse inclut la juridiction, les parties, la classe, l’objet, la date d’entrée et l’indicateur privé. Les actuaciones ne sont pas renvoyées.

Un appel réel coûte **$0.10** lorsque la recherche aboutit. Les échecs et les résultats introuvables ne sont pas facturés.

### Endpoint

```http
GET https://api.verifik.co/v2/co/samai/procesos
```

Une correspondance renvoie `found: true` et jusqu’à 10 procédures par page. Aucune correspondance renvoie 404.

### En-têtes

| Paramètre | Valeur | Description |
| --- | --- | --- |
| Accept | `application/json` | Format de la réponse. |
| Authorization | `Bearer <token>` | JWT du client. |

### Paramètres

| Paramètre | Type | Requis | Description | Exemple |
| --- | --- | --- | --- | --- |
| `radicado` | string | Oui | Radicado de 23 chiffres. | `11001999900020260022300` |
| `corporacion` | string | Oui | Code de corporation de 4-12 chiffres. | `1100103` |
| `page` | string | Non | Numéro de page. | `1` |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/samai/procesos", {
	params: {"radicado":"11001999900020260022300","corporacion":"1100103"},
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

url = "https://api.verifik.co/v2/co/samai/procesos"
params = {"radicado":"11001999900020260022300","corporacion":"1100103"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/samai/procesos?radicado=11001999900020260022300&corporacion=1100103" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Réponse

#### 200

```json
{
  "data": {
    "radicado": "11001999900020260022300",
    "corporacion": "1100103",
    "found": true,
    "processes": [
      {
        "radicado": "11001999900020260022300",
        "corporacion": "1100103",
        "despacho": "DESPACHO DEMO",
        "ponente": "PONENTE DEMO",
        "clase": "ACCIONES DE TUTELA",
        "asunto": "ASUNTO DEMO",
        "demandante": "MATEO VERIFIK",
        "demandado": "ENTIDAD DEMO",
        "fechaIngreso": "2026-03-01",
        "vigente": true,
        "esPrivado": false,
        "guid": "demo-guid-001"
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "total": 1,
      "pages": 1
    }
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
  "message": "No registra información en SAMAI."
}
```

#### 409 paramètres

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
}
```

#### 409 requête invalide

```json
{
  "code": "Conflict",
  "message": "invalid_samai_query"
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
| Exemple | `radicado=11001999900020260022300` et `corporacion=1100103` | 200 avec un dossier d’exemple |
| Radicado invalide | `radicado=123` | 409 `MissingParameter` |

### Remarques

- `radicado` et `corporacion` sont obligatoires.
- Les actuaciones ne sont pas incluses.
- Prix : $0.10 par recherche réelle réussie.
- Listez les codes avec les [corporations SAMAI](/verifik-fr/legal/colombia-samai-corporaciones).
