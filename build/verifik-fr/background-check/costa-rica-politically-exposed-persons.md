# Costa Rica — Personnes politiquement exposées (PPE)

> Contrôlez un numéro de cédula ou un nom complet dans les registres officiels de personnes politiquement exposées en Costa Rica, selon la Recommandation 12 du GAFI et la réglementation LCB-FT nationale, avec un recul de 5 ans.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/costa-rica-politically-exposed-persons/

Contrôlez une personne en **Costa Rica** par **numéro de cédula** (`documentNumber`) ou par **nom légal complet** (`fullName`) dans les registres officiels de personnes politiquement exposées (PPE). Le contrôle suit la **Recommandation 12 du GAFI** et le cadre LCB-FT national ci-dessous, avec un **recul de 5 ans** pour les mandats publics terminés.

- **Cadre :** Ley N° 7786 / Ley N° 8422 contra la Corrupción y el Enriquecimiento Ilícito en la Función Pública
- **Autorité :** Contraloría General de la República (CGR) / ICD Costa Rica
- **Source principale :** Contraloría General de la República (CGR) Declaraciones Juradas / Asamblea Legislativa (CR) (`https://cgrweb.cgr.go.cr/apex/f?p=152200`)

- Entrée en relation et vigilance renforcée sur les PPE nationales.
- Revérification périodique lorsqu'un mandat commence, change ou prend fin.
- Recherche par nom lorsque le numéro de document national n'est pas encore au dossier.

---

## Référence de l'API

### Point d'accès

```http
GET https://api.verifik.co/v2/cr/politically-exposed-persons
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
| `documentNumber` | string | Conditionnel | Numéro de cédula. 3 à 40 caractères. Obligatoire si `fullName` est omis. Alias : `id`, `dni`, `cedula`. Exemple : `CR-105600981`. |
| `fullName` | string | Conditionnel | Nom légal complet, 3 à 160 caractères. Obligatoire si `documentNumber` est omis. Alias : `name`. Exemple : `RODRIGO ALBERTO CHAVES ROBLES`. |
| `documentType` | string | Non | Type de document, 2 à 20 caractères. La valeur par défaut est `CEDULA` et elle est renvoyée dans la réponse. |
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
  url: "https://api.verifik.co/v2/cr/politically-exposed-persons",
  params: {
    documentType: "CEDULA",
    documentNumber: "CR-105600981",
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

url = "https://api.verifik.co/v2/cr/politically-exposed-persons"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <votre_token>",
}
params = {
    "documentType": "CEDULA",
    "documentNumber": "CR-105600981",
    "includeFormer": "true",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/cr/politically-exposed-persons?documentType=CEDULA&documentNumber=CR-105600981&includeFormer=true" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <votre_token>"
```

---

### Réponse

#### 200 (correspondance PPE)

```json
{
  "data": {
    "country": "CR",
    "jurisdiction": "Costa Rica",
    "documentType": "CEDULA",
    "documentNumber": "CR-105600981",
    "fullName": "RODRIGO ALBERTO CHAVES ROBLES",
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
        "id": "sandbox-pep-cr-active",
        "fullName": "RODRIGO ALBERTO CHAVES ROBLES",
        "aliases": [],
        "country": "CR",
        "countries": [
          "CR"
        ],
        "documentNumber": "CR-105600981",
        "birthDate": null,
        "position": "PRESIDENTE DE LA REPÚBLICA DE COSTA RICA",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE COSTA RICA",
        "category": "HEAD_OF_STATE_OR_GOVERNMENT",
        "categoryDescription": "Head of State, Head of Government, or Cabinet Executive Authority",
        "startDate": "2022-05-08",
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
        "source": "Contraloría General de la República (CGR) Declaraciones Juradas / Asamblea Legislativa (CR)",
        "sourceUrl": "https://cgrweb.cgr.go.cr/apex/f?p=152200"
      }
    ],
    "checkedSources": [
      "CGR_DECLARACIONES_CR",
      "ASAMBLEA_LEGISLATIVA_CR",
      "OPENSANCTIONS_PEP_CR"
    ],
    "regulation": {
      "framework": "Ley N° 7786 / Ley N° 8422 contra la Corrupción y el Enriquecimiento Ilícito en la Función Pública",
      "lookbackYears": 5,
      "authority": "Contraloría General de la República (CGR) / ICD Costa Rica"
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
    "country": "CR",
    "jurisdiction": "Costa Rica",
    "documentType": "CEDULA",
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
      "CGR_DECLARACIONES_CR",
      "ASAMBLEA_LEGISLATIVA_CR",
      "OPENSANCTIONS_PEP_CR"
    ],
    "regulation": {
      "framework": "Ley N° 7786 / Ley N° 8422 contra la Corrupción y el Enriquecimiento Ilícito en la Función Pública",
      "lookbackYears": 5,
      "authority": "Contraloría General de la República (CGR) / ICD Costa Rica"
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
| `CR-105600981` | `RODRIGO ALBERTO CHAVES ROBLES` | `true` | PPE active (`isPEP` true, catégorie `HEAD_OF_STATE_OR_GOVERNMENT`) |
| `10000001` | `RODRIGO ALBERTO CHAVES ROBLES` | `true` | PPE active (même jeu que le document `10000001`) |
| `10000002` | `PEP FORMER MINISTER` | `true` | Ancienne PPE (`isFormerPep` true) lorsque `includeFormer` vaut true |
| `10000002` | `PEP FORMER MINISTER` | `false` | Résultat vierge lorsque `includeFormer` vaut false |
| `55555555` | `JUAN CARLOS CIUDADANO NO PEP` | `true` | Non-PPE (`isPEP` false, `totalMatches` 0) |
| `99999404` | `—` | `true` | 404 `NotFound` (sonde sandbox uniquement) |

---

### Remarques

- Envoyez `documentNumber` ou `fullName`. Les alias du document sont `id`, `dni` et `cedula`. L'alias du nom est `name`. Si aucun n'est présent, l'API renvoie 409 `MissingParameter` avec le message `Either documentNumber or fullName must be provided.`
- `includeFormer` vaut true par défaut. Les anciens mandats dans la fenêtre de 5 ans reviennent avec `status` `FORMER_PEP`, `isFormerPep` à true et `isPEP` à true. `false` retire ces lignes et ne garde que les rôles actifs.
- `documentType` vaut `CEDULA` par défaut. `jurisdiction` dans la charge est le libellé de registre `Costa Rica`. `regulation.lookbackYears` vaut 5.
- Correspondance active en sandbox : document `CR-105600981` ou nom `RODRIGO ALBERTO CHAVES ROBLES`, ainsi que le document `10000001`. Ancien mandat : document `10000002` ou un nom contenant `PEP FORMER`, `EX MINISTRO` ou `FORMER MINISTER`. Vierge : document `55555555` avec le nom `JUAN CARLOS CIUDADANO NO PEP`. Un numéro contenant `99999404`, ou un nom contenant `NOTFOUND`, renvoie 404 en sandbox. Une absence en production est HTTP 200 avec `isPEP` à false, pas 404.
- Cette route ne couvre que Costa Rica (`CR`). Pour une recherche transfrontalière, utilisez [PPE mondiale](/verifik-fr/background-check/world-politically-exposed-persons).
- `checkedSources` liste les clés de registre consultées pour cette juridiction. `regulation.framework` et `regulation.authority` identifient le fondement LCB-FT renvoyé avec le résultat.
