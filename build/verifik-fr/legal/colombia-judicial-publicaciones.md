# Colombie — Publications judiciaires

> Listez les publications procédurales de la Rama Judicial par période, juridiction, lieu, catégorie ou radicado.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/colombia-judicial-publicaciones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/publicaciones`

fromDate et toDate sont obligatoires. Filtres facultatifs : courtCode, department, city, category, radicado, page.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fromDate` | `string` | Yes | — | Date de début, YYYY-MM-DD. Example: `2026-12-01`. |
| `toDate` | `string` | Yes | — | Date de fin, YYYY-MM-DD. Example: `2026-12-05`. |
| `courtCode` | `string` | No | — | Code de juridiction de 12 chiffres, facultatif. Example: `520013110004`. |
| `department` | `string` | No | — | Filtre facultatif de département. Example: `NARIÑO`. |
| `city` | `string` | No | — | Filtre facultatif de ville. Example: `PASTO`. |
| `category` | `string` | No | — | Nom de catégorie ou identifiant numérique, facultatif. Example: `Edictos`. |
| `radicado` | `string` | No | — | Radicado de 23 chiffres, facultatif. Restreint la juridiction et conserve les publications correspondantes. Example: `11001999900120260012300`. |
| `page` | `string` | No | — | Page de résultats. Example: `1`. |

### Example Query

```json
{
  "fromDate": "2026-12-01",
  "toDate": "2026-12-05",
  "courtCode": "520013110004"
}
```

### Sample Responses

#### 200 trouvé

Publications trouvées.

```json
{
  "data": {
    "found": true,
    "publications": [
      {
        "id": "289365682",
        "title": "Notificacion por Estado No.172",
        "category": "Notificaciones por Estados",
        "department": "NARIÑO",
        "city": "PASTO",
        "court": "520013110004 - JUZGADO DEMO",
        "courtCode": "520013110004",
        "publicationDate": "2026-12-05",
        "detailUrl": "https://example.com/publicaciones/289365682",
        "documents": [
          "https://example.com/documents/demo.pdf"
        ],
        "processRefs": [
          "2026-00373"
        ],
        "radicados": [
          "52001311000420260037300"
        ]
      }
    ],
    "pagination": {
      "from": 1,
      "to": 1,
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

Aucune publication.

```json
{
  "data": {
    "found": false,
    "publications": [],
    "pagination": {
      "from": 0,
      "to": 0,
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
  "message": "\"fromDate\" is required"
}
```

#### 409 catégorie

Catégorie inconnue.

```json
{
  "code": "Conflict",
  "message": "unknown_category"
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

Cet endpoint liste les publications procédurales. Chaque ligne peut inclure un identifiant stable, la catégorie, la juridiction, la date, les liens de documents et les références de procédure lues dans le PDF joint. Le détail et le PDF sont renseignés pour les 10 premières publications de la page.

Un appel réel coûte **$0.10** lorsque la recherche aboutit. Les échecs et les résultats introuvables ne sont pas facturés.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/publicaciones
```

Aucune publication donne HTTP 200 avec `found: false`. Une catégorie inconnue renvoie 409 `unknown_category`.

### En-têtes

| Paramètre | Valeur | Description |
| --- | --- | --- |
| Accept | `application/json` | Format de la réponse. |
| Authorization | `Bearer <token>` | JWT du client. |

### Paramètres

| Paramètre | Type | Requis | Description | Exemple |
| --- | --- | --- | --- | --- |
| `fromDate` | string | Oui | YYYY-MM-DD. | `2026-12-01` |
| `toDate` | string | Oui | YYYY-MM-DD. | `2026-12-05` |
| `courtCode` | string | Non | Code de juridiction de 12 chiffres. | `520013110004` |
| `department` | string | Non | Nom du département. | `NARIÑO` |
| `city` | string | Non | Nom de la ville. | `PASTO` |
| `category` | string | Non | Nom ou identifiant de catégorie. | `Edictos` |
| `radicado` | string | Non | Radicado de 23 chiffres. | `11001999900120260012300` |
| `page` | string | Non | Numéro de page. | `1` |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/publicaciones", {
	params: {"fromDate":"2026-12-01","toDate":"2026-12-05","courtCode":"520013110004"},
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

url = "https://api.verifik.co/v2/co/rama/publicaciones"
params = {"fromDate":"2026-12-01","toDate":"2026-12-05","courtCode":"520013110004"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/publicaciones?fromDate=2026-12-01&toDate=2026-12-05&courtCode=520013110004" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Réponse

#### 200 trouvé

```json
{
  "data": {
    "found": true,
    "publications": [
      {
        "id": "289365682",
        "title": "Notificacion por Estado No.172",
        "category": "Notificaciones por Estados",
        "department": "NARIÑO",
        "city": "PASTO",
        "court": "520013110004 - JUZGADO DEMO",
        "courtCode": "520013110004",
        "publicationDate": "2026-12-05",
        "detailUrl": "https://example.com/publicaciones/289365682",
        "documents": [
          "https://example.com/documents/demo.pdf"
        ],
        "processRefs": [
          "2026-00373"
        ],
        "radicados": [
          "52001311000420260037300"
        ]
      }
    ],
    "pagination": {
      "from": 1,
      "to": 1,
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
    "publications": [],
    "pagination": {
      "from": 0,
      "to": 0,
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
  "message": "\"fromDate\" is required"
}
```

#### 409 catégorie

```json
{
  "code": "Conflict",
  "message": "unknown_category"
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

Le sandbox renvoie une publication d’exemple sans appeler la source. `fromDate` et `toDate` restent obligatoires.

### Remarques

- Les dates doivent être au format YYYY-MM-DD.
- Les catégories connues incluent Edictos, Notificaciones por Estados, Sentencias et Traslados especiales y ordinarios.
- Un radicado de 23 chiffres peut être envoyé sans courtCode ; les 12 premiers chiffres servent de juridiction.
- Prix : $0.10 par recherche réelle réussie.
