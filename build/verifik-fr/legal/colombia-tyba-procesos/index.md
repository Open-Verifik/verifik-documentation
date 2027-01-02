# Colombie — Recherche de procédures TYBA

> Recherchez les procédures judiciaires TYBA par type et numéro de document, avec détail facultatif de la page.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/colombia-tyba-procesos/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/tyba/procesos`

Envoyez documentType et documentNumber. Facultatifs : page, includeDetail, radicado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC, NIT, CE, TI, PA, RC, PEP ou PPT. |
| `documentNumber` | `string` | Yes | — | Numéro de document, 15 caractères maximum. Example: `10000001`. |
| `page` | `string` | No | — | Page de résultats. Chaque page contient jusqu’à 100 lignes. |
| `includeDetail` | `string` | No | — | true ou false. Si true, envoyez aussi radicado pour charger les parties et les actes. |
| `radicado` | `string` | No | — | Radicado de 23 chiffres présent sur la page demandée. Example: `05001999900020060014800`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200 trouvé

Procédures trouvées.

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 détail

includeDetail a renvoyé les parties et les actes.

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": {
      "radicado": "05001999900020060014800",
      "caseType": "Ordinario",
      "caseClass": "Conflicto de Competencia",
      "department": "ANTIOQUIA",
      "city": "MEDELLIN",
      "court": "TRIBUNAL DEMO",
      "subjects": [
        {
          "role": "Demandante",
          "summoned": "No",
          "documentType": "CC",
          "documentNumber": "10000001",
          "name": "MATEO VERIFIK",
          "registeredAt": "2026-01-15"
        }
      ],
      "actions": [
        {
          "cycle": "1",
          "actionType": "AUTO",
          "actionDate": "2026-02-01",
          "registeredAt": "2026-02-02"
        }
      ]
    },
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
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

Aucune procédure sur cette page.

```json
{
  "data": {
    "found": false,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 0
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
  "message": "\"documentNumber\" is required"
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

Cet endpoint renvoie une page de procédures TYBA pour un document. Les lignes privées sont incluses avec `private: true` et ne peuvent pas être ouvertes en détail. Lorsque `includeDetail=true` et que `radicado` est une ligne publique de cette page, la réponse inclut aussi les parties et les actes. Si ce radicado est absent ou privé, `detail` vaut null.

Un appel réel coûte **$0.15** lorsque la recherche aboutit. Les échecs et les résultats introuvables ne sont pas facturés.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/tyba/procesos
```

Une page sans ligne renvoie HTTP 200 avec `found: false`. Les grands résultats peuvent occuper plusieurs pages ; demandez une page à la fois.

### En-têtes

| Paramètre | Valeur | Description |
| --- | --- | --- |
| Accept | `application/json` | Format de la réponse. |
| Authorization | `Bearer <token>` | JWT du client. |

### Paramètres

| Paramètre | Type | Requis | Description | Exemple |
| --- | --- | --- | --- | --- |
| `documentType` | string | Oui | CC, NIT, CE, TI, PA, RC, PEP ou PPT. | `CC` |
| `documentNumber` | string | Oui | 15 caractères maximum. | `10000001` |
| `page` | string | Non | Numéro de page. | `1` |
| `includeDetail` | string | Non | true ou false. | `true` |
| `radicado` | string | Conditionnel | Requis lorsque includeDetail vaut true. | `05001999900020060014800` |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/tyba/procesos", {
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

url = "https://api.verifik.co/v2/co/rama/tyba/procesos"
params = {"documentType":"CC","documentNumber":"10000001"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/tyba/procesos?documentType=CC&documentNumber=10000001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Réponse

#### 200 trouvé

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 détail

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": {
      "radicado": "05001999900020060014800",
      "caseType": "Ordinario",
      "caseClass": "Conflicto de Competencia",
      "department": "ANTIOQUIA",
      "city": "MEDELLIN",
      "court": "TRIBUNAL DEMO",
      "subjects": [
        {
          "role": "Demandante",
          "summoned": "No",
          "documentType": "CC",
          "documentNumber": "10000001",
          "name": "MATEO VERIFIK",
          "registeredAt": "2026-01-15"
        }
      ],
      "actions": [
        {
          "cycle": "1",
          "actionType": "AUTO",
          "actionDate": "2026-02-01",
          "registeredAt": "2026-02-02"
        }
      ]
    },
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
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
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 0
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
  "message": "\"documentNumber\" is required"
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

Le sandbox renvoie une procédure publique d’exemple et laisse `detail` à null, même si `includeDetail=true`.

### Remarques

- `documentType` doit être CC, NIT, CE, TI, PA, RC, PEP ou PPT.
- `documentNumber` accepte au plus 15 caractères.
- Prix : $0.15 par recherche réelle réussie.
