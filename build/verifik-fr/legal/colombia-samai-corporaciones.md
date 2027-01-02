# Colombie — Corporations SAMAI

> Listez les codes de corporation SAMAI utilisés pour rechercher les dossiers administratifs.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/colombia-samai-corporaciones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/samai/corporaciones`

Aucun paramètre de requête. Utilisez un code renvoyé dans la recherche de procédures SAMAI.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Sample Responses

#### 200

Catalogue des corporations.

```json
{
  "data": [
    {
      "code": "1100103",
      "name": "Consejo de Estado"
    }
  ],
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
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

Cet endpoint renvoie le catalogue des corporations SAMAI avec `code` et `name`. Passez `code` comme `corporacion` dans la [recherche SAMAI](/verifik-fr/legal/colombia-samai-procesos).

Un appel réel coûte **$0.10** lorsque la recherche aboutit. Les échecs et les résultats introuvables ne sont pas facturés.

### Endpoint

```http
GET https://api.verifik.co/v2/co/samai/corporaciones
```

Le catalogue est un tableau. Un catalogue vide reste une réponse réussie si la source ne renvoie aucune ligne.

### En-têtes

| Paramètre | Valeur | Description |
| --- | --- | --- |
| Accept | `application/json` | Format de la réponse. |
| Authorization | `Bearer <token>` | JWT du client. |

### Paramètres

| Paramètre | Type | Requis | Description | Exemple |
| --- | --- | --- | --- | --- |
| — | — | Non | Aucun paramètre. | — |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/samai/corporaciones", {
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

url = "https://api.verifik.co/v2/co/samai/corporaciones"
params = None
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/samai/corporaciones" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Réponse

#### 200

```json
{
  "data": [
    {
      "code": "1100103",
      "name": "Consejo de Estado"
    }
  ],
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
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

Le sandbox renvoie une corporation d’exemple : `1100103` / `Consejo de Estado`.

### Remarques

- Aucun paramètre de requête.
- Prix : $0.10 par recherche réelle réussie.
- Utilisez le code dans la [recherche SAMAI](/verifik-fr/legal/colombia-samai-procesos).
