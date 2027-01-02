# 🇨🇴 Colombie — Procès judiciaires

> Listez les procédures judiciaires colombiennes par document ou par nom de partie, avec filtres facultatifs de juridiction et d’activité.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/colombian-legal-processes/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/procesos`

Recherchez les procédures de la Rama Judicial avec un seul groupe : documentType + documentNumber, ou name + personType.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Conditional | — | CC ou NIT. Requis avec documentNumber. |
| `documentNumber` | `string` | Conditional | — | Numéro de document ou NIT. Requis avec documentType. Example: `10000001`. |
| `name` | `string` | Conditional | — | Nom de la partie, 3 caractères minimum. Requis avec personType. Ne pas l’envoyer avec le groupe document. Example: `Mateo Verifik`. |
| `personType` | `string` | Conditional | — | nat pour une personne physique, jur pour une personne morale. Requis avec name. |
| `courtCode` | `string` | No | — | Filtre facultatif par code de juridiction. Example: `110019999001`. |
| `onlyActive` | `string` | No | — | true ou false. Si true, uniquement les procédures actives. |
| `page` | `string` | No | — | Page de résultats. Chiffres uniquement. Example: `1`. |
| `activeWithinDays` | `string` | No | — | Conserve les procédures dont la dernière action date de ce nombre de jours. Example: `30`. |

Envoyez documentType + documentNumber, ou name + personType. Filtres facultatifs : courtCode, onlyActive, page, activeWithinDays.

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

Procédures trouvées.

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [
      {
        "idProceso": "90010001",
        "idConexion": "262",
        "llaveProceso": "11001999900120260012300",
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "departamento": "BOGOTÁ",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        },
        "esPrivado": false
      }
    ],
    "pagination": {
      "records": "1",
      "recordsPerPage": "20",
      "pages": "1",
      "page": "1"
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

Aucune procédure. La liste est vide.

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [],
    "pagination": {
      "records": "0",
      "recordsPerPage": "20",
      "pages": "0",
      "page": "1"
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

Paramètres manquants, mélangés ou invalides.

```json
{
  "code": "MissingParameter",
  "message": "missing documentType, documentNumber"
}
```

#### 409 nom

Le nom de la partie n’a pas pu être résolu à partir du document.

```json
{
  "code": "Conflict",
  "message": "name_lookup_failed"
}
```

#### 409 trop large

Le nom correspond à plus d’enregistrements que la recherche judiciaire n’en renvoie.

```json
{
  "code": "Conflict",
  "message": "too_much_information_to_process"
}
```

Cet endpoint liste les procédures judiciaires d’une personne ou d’une société. Utilisez le groupe document si vous avez un CC ou un NIT. Utilisez le groupe nom si vous connaissez déjà le nom de la partie. Poursuivez avec `idProceso` ou `llaveProceso` dans le [détail de procédure](/verifik-fr/legal/retrieve-details-of-a-legal-process-by-number).

Un appel réel coûte **$0.30** lorsque la recherche aboutit. Les échecs et les résultats introuvables ne sont pas facturés.

## Options d’entrée

Envoyez un seul groupe d’options. Ne combinez pas les groupes dans la même requête.

### Option A : document

- `documentType` : `CC` ou `NIT`
- `documentNumber`

### Option B : nom

- `name` (3 caractères minimum)
- `personType` : `nat` ou `jur`

### Filtres facultatifs, utilisables avec l’une ou l’autre option

- `courtCode`, `onlyActive`, `page`, `activeWithinDays`

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/procesos
```

Un appel réussi renvoie le sujet consulté, la liste des procédures et la pagination. Une liste vide reste un HTTP 200. Si le document ne peut pas être résolu en nom, l’API renvoie 409 `name_lookup_failed` plutôt qu’une liste vide.

### En-têtes

| Paramètre | Valeur | Description |
| --- | --- | --- |
| Accept | `application/json` | Format de la réponse. |
| Authorization | `Bearer <token>` | JWT du client. |

### Paramètres

| Paramètre | Type | Requis | Description | Exemple |
| --- | --- | --- | --- | --- |
| `documentType` | string | Conditionnel | CC ou NIT. À utiliser avec documentNumber. | `CC` |
| `documentNumber` | string | Conditionnel | Numéro de document de l’option A. | `10000001` |
| `name` | string | Conditionnel | Nom de la partie pour l’option B, 3 caractères minimum. | `Mateo Verifik` |
| `personType` | string | Conditionnel | nat ou jur. Requis avec name. | `nat` |
| `courtCode` | string | Non | Filtre facultatif de juridiction. | `110019999001` |
| `onlyActive` | string | Non | true ou false. | `true` |
| `page` | string | Non | Numéro de page. | `1` |
| `activeWithinDays` | string | Non | Fenêtre en jours de la dernière action. | `30` |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/procesos", {
	params: {"documentType":"CC","documentNumber":"10000001"},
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

url = "https://api.verifik.co/v2/co/rama/procesos"
params = {"documentType":"CC","documentNumber":"10000001"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/procesos?documentType=CC&documentNumber=10000001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Réponse

#### 200

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [
      {
        "idProceso": "90010001",
        "idConexion": "262",
        "llaveProceso": "11001999900120260012300",
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "departamento": "BOGOTÁ",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        },
        "esPrivado": false
      }
    ],
    "pagination": {
      "records": "1",
      "recordsPerPage": "20",
      "pages": "1",
      "page": "1"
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
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [],
    "pagination": {
      "records": "0",
      "recordsPerPage": "20",
      "pages": "0",
      "page": "1"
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
  "message": "missing documentType, documentNumber"
}
```

#### 409 nom

```json
{
  "code": "Conflict",
  "message": "name_lookup_failed"
}
```

#### 409 trop large

```json
{
  "code": "Conflict",
  "message": "too_much_information_to_process"
}
```

#### 409 source

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 409 délai

```json
{
  "code": "Conflict",
  "message": "timeout_data_source"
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
| Liste d’exemple | `documentType=CC` et `documentNumber=10000001` | 200 avec une liste d’exemple |
| Groupe nom | `name=Mateo Verifik` et `personType=nat` | 200 d’exemple |
| Aucun groupe | Omettre les deux groupes | 409 `MissingParameter` |

### Remarques

- Envoyez un seul groupe d’entrée. Mélanger document et nom renvoie 409.
- `documentType` doit être `CC` ou `NIT`.
- Aucune correspondance donne HTTP 200 avec `list: []`.
- Utilisez `idProceso` dans le [détail de procédure](/verifik-fr/legal/retrieve-details-of-a-legal-process-by-number).
- Prix : $0.30 par recherche réelle réussie.
