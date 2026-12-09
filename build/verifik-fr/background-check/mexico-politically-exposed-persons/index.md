# Mexique — Personnes politiquement exposées (PPE)

> Contrôlez un CURP mexicain ou un nom complet dans les registres officiels de personnes politiquement exposées en Mexique, selon la Recommandation 12 du GAFI et la réglementation LCB-FT nationale, avec un recul de 5 ans.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/mexico-politically-exposed-persons/

Contrôlez une personne en **Mexique** par **CURP mexicain** (`documentNumber`) ou par **nom légal complet** (`fullName`) dans les registres officiels de personnes politiquement exposées (PPE). Le contrôle suit la **Recommandation 12 du GAFI** et le cadre LCB-FT national ci-dessous, avec un **recul de 5 ans** pour les mandats publics terminés.

- **Cadre :** Disposiciones de Carácter General LFPIORPI / Lista de Personas Políticamente Expuestas Nacionales (SHCP / UIF)
- **Autorité :** Unidad de Inteligencia Financiera (UIF - SHCP) / Secretaría Ejecutiva del Sistema Nacional Anticorrupción (SESNA)
- **Source principale :** Plataforma Digital Nacional (PDN) Sistema 1 / DeclaraNet / OpenSanctions PEP (MX) (`https://www.plataformadigitalnacional.org/`)

- Entrée en relation et vigilance renforcée sur les PPE nationales.
- Revérification périodique lorsqu'un mandat commence, change ou prend fin.
- Recherche par nom lorsque le numéro de document national n'est pas encore au dossier.

---

## Référence de l'API

### Point d'accès

```http
GET https://api.verifik.co/v2/mx/politically-exposed-persons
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
| `documentNumber` | string | Conditionnel | CURP mexicain. 3 à 40 caractères. Obligatoire si `fullName` est omis. Alias : `id`, `dni`, `cedula`. Exemple : `MX-PDN-PARC620624`. |
| `fullName` | string | Conditionnel | Nom légal complet, 3 à 160 caractères. Obligatoire si `documentNumber` est omis. Alias : `name`. Exemple : `CLAUDIA SHEINBAUM PARDO`. |
| `documentType` | string | Non | Type de document, 2 à 20 caractères. La valeur par défaut est `CURP` et elle est renvoyée dans la réponse. |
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
  url: "https://api.verifik.co/v2/mx/politically-exposed-persons",
  params: {
    documentType: "CURP",
    documentNumber: "MX-PDN-PARC620624",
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

url = "https://api.verifik.co/v2/mx/politically-exposed-persons"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <votre_token>",
}
params = {
    "documentType": "CURP",
    "documentNumber": "MX-PDN-PARC620624",
    "includeFormer": "true",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/mx/politically-exposed-persons?documentType=CURP&documentNumber=MX-PDN-PARC620624&includeFormer=true" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <votre_token>"
```

---

### Réponse

#### 200 (correspondance PPE)

```json
{
  "data": {
    "country": "MX",
    "jurisdiction": "México",
    "documentType": "CURP",
    "documentNumber": "MX-PDN-PARC620624",
    "fullName": "CLAUDIA SHEINBAUM PARDO",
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
        "id": "sandbox-pep-mx-active",
        "fullName": "CLAUDIA SHEINBAUM PARDO",
        "aliases": [],
        "country": "MX",
        "countries": [
          "MX"
        ],
        "documentNumber": "MX-PDN-PARC620624",
        "birthDate": null,
        "position": "PRESIDENTA CONSTITUCIONAL DE LOS ESTADOS UNIDOS MEXICANOS",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE MÉXICO",
        "category": "HEAD_OF_STATE_OR_GOVERNMENT",
        "categoryDescription": "Head of State, Head of Government, or Cabinet Executive Authority",
        "startDate": "2024-10-01",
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
        "source": "Plataforma Digital Nacional (PDN) Sistema 1 / DeclaraNet / OpenSanctions PEP (MX)",
        "sourceUrl": "https://www.plataformadigitalnacional.org/"
      }
    ],
    "checkedSources": [
      "PDN_SISTEMA1_DECLARACIONES_MX",
      "DECLARANET_SABG_MX",
      "OPENSANCTIONS_PEP_MX"
    ],
    "regulation": {
      "framework": "Disposiciones de Carácter General LFPIORPI / Lista de Personas Políticamente Expuestas Nacionales (SHCP / UIF)",
      "lookbackYears": 5,
      "authority": "Unidad de Inteligencia Financiera (UIF - SHCP) / Secretaría Ejecutiva del Sistema Nacional Anticorrupción (SESNA)"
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
    "country": "MX",
    "jurisdiction": "México",
    "documentType": "CURP",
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
      "PDN_SISTEMA1_DECLARACIONES_MX",
      "DECLARANET_SABG_MX",
      "OPENSANCTIONS_PEP_MX"
    ],
    "regulation": {
      "framework": "Disposiciones de Carácter General LFPIORPI / Lista de Personas Políticamente Expuestas Nacionales (SHCP / UIF)",
      "lookbackYears": 5,
      "authority": "Unidad de Inteligencia Financiera (UIF - SHCP) / Secretaría Ejecutiva del Sistema Nacional Anticorrupción (SESNA)"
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
| `MX-PDN-PARC620624` | `CLAUDIA SHEINBAUM PARDO` | `true` | PPE active (`isPEP` true, catégorie `HEAD_OF_STATE_OR_GOVERNMENT`) |
| `10000001` | `CLAUDIA SHEINBAUM PARDO` | `true` | PPE active (même jeu que le document `10000001`) |
| `10000002` | `PEP FORMER MINISTER` | `true` | Ancienne PPE (`isFormerPep` true) lorsque `includeFormer` vaut true |
| `10000002` | `PEP FORMER MINISTER` | `false` | Résultat vierge lorsque `includeFormer` vaut false |
| `55555555` | `JUAN CARLOS CIUDADANO NO PEP` | `true` | Non-PPE (`isPEP` false, `totalMatches` 0) |
| `99999404` | `—` | `true` | 404 `NotFound` (sonde sandbox uniquement) |

---

### Remarques

- Envoyez `documentNumber` ou `fullName`. Les alias du document sont `id`, `dni` et `cedula`. L'alias du nom est `name`. Si aucun n'est présent, l'API renvoie 409 `MissingParameter` avec le message `Either documentNumber or fullName must be provided.`
- `includeFormer` vaut true par défaut. Les anciens mandats dans la fenêtre de 5 ans reviennent avec `status` `FORMER_PEP`, `isFormerPep` à true et `isPEP` à true. `false` retire ces lignes et ne garde que les rôles actifs.
- `documentType` vaut `CURP` par défaut. `jurisdiction` dans la charge est le libellé de registre `México`. `regulation.lookbackYears` vaut 5.
- Correspondance active en sandbox : document `MX-PDN-PARC620624` ou nom `CLAUDIA SHEINBAUM PARDO`, ainsi que le document `10000001`. Ancien mandat : document `10000002` ou un nom contenant `PEP FORMER`, `EX MINISTRO` ou `FORMER MINISTER`. Vierge : document `55555555` avec le nom `JUAN CARLOS CIUDADANO NO PEP`. Un numéro contenant `99999404`, ou un nom contenant `NOTFOUND`, renvoie 404 en sandbox. Une absence en production est HTTP 200 avec `isPEP` à false, pas 404.
- Cette route ne couvre que Mexique (`MX`). Pour une recherche transfrontalière, utilisez [PPE mondiale](/verifik-fr/background-check/world-politically-exposed-persons).
- `checkedSources` liste les clés de registre consultées pour cette juridiction. `regulation.framework` et `regulation.authority` identifient le fondement LCB-FT renvoyé avec le résultat.
