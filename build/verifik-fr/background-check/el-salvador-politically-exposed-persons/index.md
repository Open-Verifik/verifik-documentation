# Salvador — Personnes politiquement exposées (PPE)

> Contrôlez un Documento Único de Identidad (DUI) ou un nom complet dans les registres officiels de personnes politiquement exposées en Salvador, selon la Recommandation 12 du GAFI et la réglementation LCB-FT nationale, avec un recul de 5 ans.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/el-salvador-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/sv/politically-exposed-persons`

Un appel réussi renvoie country, jurisdiction, documentType, documentNumber, fullName, isPEP, isActivePep, isFormerPep, totalMatches, matchCount, categories, includeFormer, lookbackYears (5), matches, checkedSources, regulation et dateTime. Chaque correspondance contient position, entity, category, categoryDescription, status (ACTIVE o…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | Documento Único de Identidad (DUI). 3 à 40 caractères. Obligatoire si fullName est omis. Alias : id, dni, cedula. Exemple : SV-01894512-3. |
| `fullName` | `string` | Conditional | — | Nom légal complet, 3 à 160 caractères. Obligatoire si documentNumber est omis. Alias : name. Exemple : NAYIB ARMANDO BUKELE ORTEZ. |
| `documentType` | `string` | No | `est` | Type de document, 2 à 20 caractères. La valeur par défaut est DUI et elle est renvoyée dans la réponse. |
| `includeFormer` | `boolean` | No | `true` | Inclut les mandats terminés dans la fenêtre de 5 ans. Valeur par défaut : true. Passez false pour ne garder que les rôles ACTIVE. Un seul ancien mandat donne alors isPEP à false et un tableau matches vide. |

### Example Query

```json
{
  "documentType": "DUI",
  "documentNumber": "SV-01894512-3",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (correspondance PPE)

```json
{
  "data": {
    "country": "SV",
    "jurisdiction": "El Salvador",
    "documentType": "DUI",
    "documentNumber": "SV-01894512-3",
    "fullName": "NAYIB ARMANDO BUKELE ORTEZ",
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
        "id": "sandbox-pep-sv-active",
        "fullName": "NAYIB ARMANDO BUKELE ORTEZ",
        "aliases": [],
        "country": "SV",
        "countries": [
          "SV"
        ],
        "documentNumber": "SV-01894512-3",
        "birthDate": null,
        "position": "PRESIDENTE DE LA REPÚBLICA DE EL SALVADOR",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE EL SALVADOR",
        "category": "HEAD_OF_STATE_OR_GOVERNMENT",
        "categoryDescription": "Head of State, Head of Government, or Cabinet Executive Authority",
        "startDate": "2019-06-01",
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
        "source": "Asamblea Legislativa de la República de El Salvador / Portal de Transparencia / OpenSanctions PEP (SV)",
        "sourceUrl": "https://www.asamblea.gob.sv"
      }
    ],
    "checkedSources": [
      "ASAMBLEA_LEGISLATIVA_SV",
      "TRANSPARENCIA_GOB_SV",
      "OPENSANCTIONS_PEP_SV"
    ],
    "regulation": {
      "framework": "Instructivo de la Unidad de Investigación Financiera (UIF) de la FGR sobre PEP",
      "lookbackYears": 5,
      "authority": "Unidad de Investigación Financiera (UIF) / Corte Suprema de Justicia (Sección de Probidad)"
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
    "country": "SV",
    "jurisdiction": "El Salvador",
    "documentType": "DUI",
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
      "ASAMBLEA_LEGISLATIVA_SV",
      "TRANSPARENCIA_GOB_SV",
      "OPENSANCTIONS_PEP_SV"
    ],
    "regulation": {
      "framework": "Instructivo de la Unidad de Investigación Financiera (UIF) de la FGR sobre PEP",
      "lookbackYears": 5,
      "authority": "Unidad de Investigación Financiera (UIF) / Corte Suprema de Justicia (Sección de Probidad)"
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

Contrôlez une personne en **Salvador** par **Documento Único de Identidad (DUI)** (`documentNumber`) ou par **nom légal complet** (`fullName`) dans les registres officiels de personnes politiquement exposées (PPE). Le contrôle suit la **Recommandation 12 du GAFI** et le cadre LCB-FT national ci-dessous, avec un **recul de 5 ans** pour les mandats publics terminés.

- **Cadre :** Instructivo de la Unidad de Investigación Financiera (UIF) de la FGR sobre PEP
- **Autorité :** Unidad de Investigación Financiera (UIF) / Corte Suprema de Justicia (Sección de Probidad)
- **Source principale :** Asamblea Legislativa de la República de El Salvador / Portal de Transparencia / OpenSanctions PEP (SV) (`https://www.asamblea.gob.sv`)

- Entrée en relation et vigilance renforcée sur les PPE nationales.
- Revérification périodique lorsqu'un mandat commence, change ou prend fin.
- Recherche par nom lorsque le numéro de document national n'est pas encore au dossier.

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

## Jeux d'essai sandbox

Avec le compte en mode sandbox, ces valeurs sont déterministes :

| Numéro de document | Nom complet | includeFormer | Résultat |
| :--- | :--- | :--- | :--- |
| `SV-01894512-3` | `NAYIB ARMANDO BUKELE ORTEZ` | `true` | PPE active (`isPEP` true, catégorie `HEAD_OF_STATE_OR_GOVERNMENT`) |
| `10000001` | `NAYIB ARMANDO BUKELE ORTEZ` | `true` | PPE active (même jeu que le document `10000001`) |
| `10000002` | `PEP FORMER MINISTER` | `true` | Ancienne PPE (`isFormerPep` true) lorsque `includeFormer` vaut true |
| `10000002` | `PEP FORMER MINISTER` | `false` | Résultat vierge lorsque `includeFormer` vaut false |
| `55555555` | `JUAN CARLOS CIUDADANO NO PEP` | `true` | Non-PPE (`isPEP` false, `totalMatches` 0) |
| `99999404` | `—` | `true` | 404 `NotFound` (sonde sandbox uniquement) |

---

### Remarques

- Envoyez `documentNumber` ou `fullName`. Les alias du document sont `id`, `dni` et `cedula`. L'alias du nom est `name`. Si aucun n'est présent, l'API renvoie 409 `MissingParameter` avec le message `Either documentNumber or fullName must be provided.`
- `includeFormer` vaut true par défaut. Les anciens mandats dans la fenêtre de 5 ans reviennent avec `status` `FORMER_PEP`, `isFormerPep` à true et `isPEP` à true. `false` retire ces lignes et ne garde que les rôles actifs.
- `documentType` vaut `DUI` par défaut. `jurisdiction` dans la charge est le libellé de registre `El Salvador`. `regulation.lookbackYears` vaut 5.
- Correspondance active en sandbox : document `SV-01894512-3` ou nom `NAYIB ARMANDO BUKELE ORTEZ`, ainsi que le document `10000001`. Ancien mandat : document `10000002` ou un nom contenant `PEP FORMER`, `EX MINISTRO` ou `FORMER MINISTER`. Vierge : document `55555555` avec le nom `JUAN CARLOS CIUDADANO NO PEP`. Un numéro contenant `99999404`, ou un nom contenant `NOTFOUND`, renvoie 404 en sandbox. Une absence en production est HTTP 200 avec `isPEP` à false, pas 404.
- Cette route ne couvre que Salvador (`SV`). Pour une recherche transfrontalière, utilisez [PPE mondiale](/verifik-fr/background-check/world-politically-exposed-persons).
- `checkedSources` liste les clés de registre consultées pour cette juridiction. `regulation.framework` et `regulation.authority` identifient le fondement LCB-FT renvoyé avec le résultat.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/sv/politically-exposed-persons
```

- Paramètres de requête : `documentNumber`, `fullName`, `documentType`, `includeFormer`
