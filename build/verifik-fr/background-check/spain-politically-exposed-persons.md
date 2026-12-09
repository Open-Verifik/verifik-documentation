# Espagne — Personnes politiquement exposées (PPE)

> Contrôlez un Documento Nacional de Identidad (DNI) ou un nom complet dans les registres officiels de personnes politiquement exposées en Espagne, selon la Recommandation 12 du GAFI et la réglementation LCB-FT nationale, avec un recul de 5 ans.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/spain-politically-exposed-persons/

Contrôlez une personne en **Espagne** par **Documento Nacional de Identidad (DNI)** (`documentNumber`) ou par **nom légal complet** (`fullName`) dans les registres officiels de personnes politiquement exposées (PPE). Le contrôle suit la **Recommandation 12 du GAFI** et le cadre LCB-FT national ci-dessous, avec un **recul de 5 ans** pour les mandats publics terminés.

- **Cadre :** Ley 10/2010 de prevención del blanqueo de capitales (Art. 14 Personas con responsabilidad pública) y Ley 3/2015
- **Autorité :** SEPBLAC / Oficina de Conflictos de Intereses (OCI)
- **Source principale :** Portal de la Transparencia del Gobierno de España / Boletín Oficial del Estado (BOE Altos Cargos) (`https://transparencia.gob.es`)

- Entrée en relation et vigilance renforcée sur les PPE nationales.
- Revérification périodique lorsqu'un mandat commence, change ou prend fin.
- Recherche par nom lorsque le numéro de document national n'est pas encore au dossier.

---

## Référence de l'API

### Point d'accès

```http
GET https://api.verifik.co/v2/es/politically-exposed-persons
```

Un appel réussi renvoie `country`, `jurisdiction`, `documentType`, `documentNumber`, `fullName`, `isPEP`, `isActivePep`, `isFormerPep`, `totalMatches`, `matchCount`, `categories`, `includeFormer`, `lookbackYears` (5), `matches`, `checkedSources`, `regulation` et `dateTime`. Chaque correspondance contient `position`, `entity`, `category`, `categoryDescription`, `status` (`ACTIVE` ou `FORMER_PEP`), `source` et `sourceUrl`. L'indicateur de décision à la racine est `isPEP`. Chaque correspondance utilise `isPep`. Une personne qui n'est pas PPE reste en HTTP 200, avec `isPEP` à false et `totalMatches` à 0.

### En-têtes

| Nom | Valeur |
| :--- | :--- |
| `Accept` | `application/json` |
| `Authorization` | `Bearer <votre_token>` |

### Paramètres

| Nom | Type | Requis | Description |
| :--- | :--- | :--- | :--- |
| `documentNumber` | string | Conditionnel | Documento Nacional de Identidad (DNI). 3 à 40 caractères. Obligatoire si `fullName` est omis. Alias : `id`, `dni`, `cedula`. Exemple : `ES-BOE-02891452A`. |
| `fullName` | string | Conditionnel | Nom légal complet, 3 à 160 caractères. Obligatoire si `documentNumber` est omis. Alias : `name`. Exemple : `PEDRO SANCHEZ PEREZ CASTEJON`. |
| `documentType` | string | Non | Type de document, 2 à 20 caractères. La valeur par défaut est `DNI` et elle est renvoyée dans la réponse. |
| `includeFormer` | boolean | Non | Inclut les mandats terminés dans la fenêtre de 5 ans. Valeur par défaut : `true`. Passez `false` pour ne garder que les rôles `ACTIVE`. Un seul ancien mandat donne alors `isPEP` à false et un tableau `matches` vide. |

---

## Catégories PPE

Chaque correspondance est classée à partir de l'intitulé de fonction dans l'une de ces catégories :

| Catégorie | Description |
| :--- | :--- |
| `HEAD_OF_STATE_OR_GOVERNMENT` | Chef de l'État, chef du gouvernement ou autorité exécutive du cabinet |
| `SENIOR_EXECUTIVE` | Haut responsable du pouvoir exécutif ou ministre du cabinet |
| `LEGISLATIVE` | Membre du parlement national ou de l'assemblée législative |
| `JUDICIAL_OR_OVERSIGHT` | Haute autorité judiciaire, constitutionnelle ou de contrôle suprême |
| `DIPLOMATIC_MILITARY_OR_CENTRAL_BANK` | Haut responsable diplomatique, militaire ou de la banque centrale |
| `PUBLIC_OFFICIAL_PEP` | Personne politiquement exposée au sens de la Recommandation 12 du GAFI |

---

### Requête

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/es/politically-exposed-persons",
  params: {
    documentType: "DNI",
    documentNumber: "ES-BOE-02891452A",
    includeFormer: true,
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <votre_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/es/politically-exposed-persons"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <votre_token>",
}
params = {
    "documentType": "DNI",
    "documentNumber": "ES-BOE-02891452A",
    "includeFormer": "true",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/es/politically-exposed-persons?documentType=DNI&documentNumber=ES-BOE-02891452A&includeFormer=true" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <votre_token>"
```

---

### Réponse

#### 200 (correspondance PPE)

```json
{
  "data": {
    "country": "ES",
    "jurisdiction": "España",
    "documentType": "DNI",
    "documentNumber": "ES-BOE-02891452A",
    "fullName": "PEDRO SANCHEZ PEREZ CASTEJON",
    "isPEP": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "matchCount": 1,
    "categories": [
      "HEAD_OF_STATE_OR_GOVERNMENT"
    ],
    "includeFormer": true,
    "lookbackYears": 5,
    "matches": [
      {
        "id": "sandbox-pep-es-active",
        "fullName": "PEDRO SANCHEZ PEREZ CASTEJON",
        "aliases": [],
        "country": "ES",
        "countries": [
          "ES"
        ],
        "documentNumber": "ES-BOE-02891452A",
        "birthDate": null,
        "position": "PRESIDENTE DEL GOBIERNO DE ESPAÑA",
        "entity": "PRESIDENCIA DEL GOBIERNO / CONGRESO DE LOS DIPUTADOS",
        "category": "HEAD_OF_STATE_OR_GOVERNMENT",
        "categoryDescription": "Head of State, Head of Government, or Cabinet Executive Authority",
        "startDate": "2018-06-02",
        "endDate": null,
        "lastSeen": "2026-11-27",
        "status": "ACTIVE",
        "isPep": true,
        "isActivePep": true,
        "isFormerPep": false,
        "withinLookbackWindow": true,
        "score": 100,
        "matchType": "identifier",
        "dataset": "peps",
        "source": "Portal de la Transparencia del Gobierno de España / Boletín Oficial del Estado (BOE Altos Cargos)",
        "sourceUrl": "https://transparencia.gob.es"
      }
    ],
    "checkedSources": [
      "PORTAL_TRANSPARENCIA_GOB_ES",
      "BOE_ALTOS_CARGOS_ES",
      "OPENSANCTIONS_PEP_ES"
    ],
    "regulation": {
      "framework": "Ley 10/2010 de prevención del blanqueo de capitales (Art. 14 Personas con responsabilidad pública) y Ley 3/2015",
      "lookbackYears": 5,
      "authority": "SEPBLAC / Oficina de Conflictos de Intereses (OCI)"
    },
    "dateTime": "2026-11-27T17:00:00.000Z"
  },
  "signature": {
    "dateTime": "November 27, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (aucune correspondance)

```json
{
  "data": {
    "country": "ES",
    "jurisdiction": "España",
    "documentType": "DNI",
    "documentNumber": "55555555",
    "fullName": "JUAN CARLOS CIUDADANO NO PEP",
    "isPEP": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "matchCount": 0,
    "categories": [],
    "includeFormer": true,
    "lookbackYears": 5,
    "matches": [],
    "checkedSources": [
      "PORTAL_TRANSPARENCIA_GOB_ES",
      "BOE_ALTOS_CARGOS_ES",
      "OPENSANCTIONS_PEP_ES"
    ],
    "regulation": {
      "framework": "Ley 10/2010 de prevención del blanqueo de capitales (Art. 14 Personas con responsabilidad pública) y Ley 3/2015",
      "lookbackYears": 5,
      "authority": "SEPBLAC / Oficina de Conflictos de Intereses (OCI)"
    },
    "dateTime": "2026-11-27T17:00:00.000Z"
  },
  "signature": {
    "dateTime": "November 27, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (introuvable en sandbox)

```json
{
  "code": "NotFound",
  "message": "404:NotFound"
}
```

#### 409 (paramètre manquant)

```json
{
  "code": "MissingParameter",
  "message": "Either documentNumber or fullName must be provided."
}
```

---

## Jeux d'essai sandbox

Avec le compte en mode sandbox, ces valeurs sont déterministes :

| Numéro de document | Nom complet | includeFormer | Résultat |
| :--- | :--- | :--- | :--- |
| `ES-BOE-02891452A` | `PEDRO SANCHEZ PEREZ CASTEJON` | `true` | PPE active (`isPEP` true, catégorie `HEAD_OF_STATE_OR_GOVERNMENT`) |
| `10000001` | `PEDRO SANCHEZ PEREZ CASTEJON` | `true` | PPE active (même jeu que le document `10000001`) |
| `10000002` | `PEP FORMER MINISTER` | `true` | Ancienne PPE (`isFormerPep` true) lorsque `includeFormer` vaut true |
| `10000002` | `PEP FORMER MINISTER` | `false` | Résultat vierge lorsque `includeFormer` vaut false |
| `55555555` | `JUAN CARLOS CIUDADANO NO PEP` | `true` | Non-PPE (`isPEP` false, `totalMatches` 0) |
| `99999404` | `—` | `true` | 404 `NotFound` (sonde sandbox uniquement) |

---

### Remarques

- Envoyez `documentNumber` ou `fullName`. Les alias du document sont `id`, `dni` et `cedula`. L'alias du nom est `name`. Si aucun n'est présent, l'API renvoie 409 `MissingParameter` avec le message `Either documentNumber or fullName must be provided.`
- `includeFormer` vaut true par défaut. Les anciens mandats dans la fenêtre de 5 ans reviennent avec `status` `FORMER_PEP`, `isFormerPep` à true et `isPEP` à true. `false` retire ces lignes et ne garde que les rôles actifs.
- `documentType` vaut `DNI` par défaut. `jurisdiction` dans la charge est le libellé de registre `España`. `regulation.lookbackYears` vaut 5.
- Correspondance active en sandbox : document `ES-BOE-02891452A` ou nom `PEDRO SANCHEZ PEREZ CASTEJON`, ainsi que le document `10000001`. Ancien mandat : document `10000002` ou un nom contenant `PEP FORMER`, `EX MINISTRO` ou `FORMER MINISTER`. Vierge : document `55555555` avec le nom `JUAN CARLOS CIUDADANO NO PEP`. Un numéro contenant `99999404`, ou un nom contenant `NOTFOUND`, renvoie 404 en sandbox. Une absence en production est HTTP 200 avec `isPEP` à false, pas 404.
- Cette route ne couvre que Espagne (`ES`). Pour une recherche transfrontalière, utilisez [PPE mondiale](/verifik-fr/background-check/world-politically-exposed-persons).
- `checkedSources` liste les clés de registre consultées pour cette juridiction. `regulation.framework` et `regulation.authority` identifient le fondement LCB-FT renvoyé avec le résultat.
