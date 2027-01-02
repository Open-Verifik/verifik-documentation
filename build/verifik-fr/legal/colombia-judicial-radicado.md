# Colombie — Procédure par radicado

> Listez chaque procédure Rama Judicial enregistrée sous un radicado de 20-25 chiffres.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/colombia-judicial-radicado/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/radicado`

Envoyez un radicado de 20-25 chiffres. Filtres facultatifs : onlyActive et page.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `radicado` | `string` | Yes | — | Radicado de 20-25 chiffres. Chiffres uniquement. Example: `11001999900120260012300`. |
| `onlyActive` | `string` | No | — | true ou false. Si true, uniquement les procédures actives. |
| `page` | `string` | No | — | Page de résultats. Example: `1`. |

### Example Query

```json
{
  "radicado": "11001999900120260012300"
}
```

### Sample Responses

#### 200

Procédures enregistrées sous le radicado.

```json
{
  "data": {
    "found": true,
    "pagination": {
      "page": "1",
      "pages": "1",
      "records": "1",
      "recordsPerPage": "20"
    },
    "processes": [
      {
        "departamento": "BOGOTÁ",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "esPrivado": false,
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "idConexion": "180",
        "idProceso": "90010001",
        "llaveProceso": "11001999900120260012300",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        }
      }
    ],
    "radicado": "11001999900120260012300"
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
  "message": "No registra información en Procesos Judiciales."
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

Cet endpoint renvoie chaque procédure enregistrée sous un radicado, y compris `idProceso` et `esPrivado`. Utilisez `idProceso` dans le [détail de procédure](/verifik-fr/legal/retrieve-details-of-a-legal-process-by-number).

Un appel réel coûte **$0.10** lorsque la recherche aboutit. Les échecs et les résultats introuvables ne sont pas facturés.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/radicado
```

Une correspondance renvoie `found: true`, la liste des procédures et la pagination. Un radicado sans procédure renvoie 404.

### En-têtes

| Paramètre | Valeur | Description |
| --- | --- | --- |
| Accept | `application/json` | Format de la réponse. |
| Authorization | `Bearer <token>` | JWT du client. |

### Paramètres

| Paramètre | Type | Requis | Description | Exemple |
| --- | --- | --- | --- | --- |
| `radicado` | string | Oui | Radicado de 20-25 chiffres. | `11001999900120260012300` |
| `onlyActive` | string | Non | true ou false. | `true` |
| `page` | string | Non | Numéro de page. | `1` |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/radicado", {
	params: {"radicado":"11001999900120260012300"},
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

url = "https://api.verifik.co/v2/co/rama/radicado"
params = {"radicado":"11001999900120260012300"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/radicado?radicado=11001999900120260012300" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Réponse

#### 200

```json
{
  "data": {
    "found": true,
    "pagination": {
      "page": "1",
      "pages": "1",
      "records": "1",
      "recordsPerPage": "20"
    },
    "processes": [
      {
        "departamento": "BOGOTÁ",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "esPrivado": false,
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "idConexion": "180",
        "idProceso": "90010001",
        "llaveProceso": "11001999900120260012300",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        }
      }
    ],
    "radicado": "11001999900120260012300"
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
  "message": "No registra información en Procesos Judiciales."
}
```

#### 409 paramètres

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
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
| Exemple | `radicado=11001999900120260012300` | 200 avec une procédure d’exemple |
| Radicado invalide | `radicado=123` | 409 `MissingParameter` |

### Remarques

- `radicado` doit contenir 20-25 chiffres.
- Les dossiers privés sont inclus avec `esPrivado: true`.
- Prix : $0.10 par recherche réelle réussie.
- Ouvrez le dossier avec le [détail de procédure](/verifik-fr/legal/retrieve-details-of-a-legal-process-by-number).
