# Uruguay — Politically Exposed Persons (PEP)

> Screen a cédula de identidad (CI) or full name against official politically exposed person registers in Uruguay under FATF Recommendation 12 and national AML rules, with a 5-year lookback.
> Canonical docs: https://docs.verifik.co/background-check/uruguay-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/uy/politically-exposed-persons`

A successful call returns country, jurisdiction, documentType, documentNumber, fullName, isPEP, isActivePep, isFormerPep, totalMatches, matchCount, categories, includeFormer, lookbackYears (5), matches, checkedSources, regulation, and dateTime. Each match includes position, entity, category, categoryDescription, status (ACTIVE or FORME…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <yourtoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | Cédula de identidad (CI). 3 to 40 characters. Required when fullName is omitted. Aliases: id, dni, cedula. Example: UY-CI-2945182-4. |
| `fullName` | `string` | Conditional | — | Full legal name, 3 to 160 characters. Required when documentNumber is omitted. Alias: name. Example: YAMANDU RAMON ANTONIO ORSI MARTINEZ. |
| `documentType` | `string` | No | `s` | Document type, 2 to 20 characters. Defaults to CI and is echoed in the response. |
| `includeFormer` | `boolean` | No | `s` | Include officeholders whose mandate ended inside the 5-year lookback. Defaults to true. Pass false to keep only ACTIVE roles. A former-only hit then returns isPEP false and an empty matches array. |

### Example Query

```json
{
  "documentType": "CI",
  "documentNumber": "UY-CI-2945182-4",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP match)

```json
{
  "data": {
    "country": "UY",
    "jurisdiction": "Uruguay",
    "documentType": "CI",
    "documentNumber": "UY-CI-2945182-4",
    "fullName": "YAMANDU RAMON ANTONIO ORSI MARTINEZ",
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
        "id": "sandbox-pep-uy-active",
        "fullName": "YAMANDU RAMON ANTONIO ORSI MARTINEZ",
        "aliases": [],
        "country": "UY",
        "countries": [
          "UY"
        ],
        "documentNumber": "UY-CI-2945182-4",
        "birthDate": null,
        "position": "PRESIDENTE DE LA REPÚBLICA ORIENTAL DEL URUGUAY",
        "entity": "PRESIDENCIA DE LA REPÚBLICA ORIENTAL DEL URUGUAY",
        "category": "HEAD_OF_STATE_OR_GOVERNMENT",
        "categoryDescription": "Head of State, Head of Government, or Cabinet Executive Authority",
        "startDate": "2025-03-01",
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
        "source": "Junta de Transparencia y Ética Pública (JUTEP) Declaraciones Juradas / OpenSanctions PEP (UY)",
        "sourceUrl": "https://www.gub.uy/junta-transparencia-etica-publica/node/2573"
      }
    ],
    "checkedSources": [
      "JUTEP_DECLARACIONES_LEY_17060_UY",
      "SENACLAFT_PEP_UY",
      "OPENSANCTIONS_PEP_UY"
    ],
    "regulation": {
      "framework": "Ley N° 19.574 Integral Contra el Lavado de Activos y Ley N° 17.060 (Art. 12 Bis JUTEP)",
      "lookbackYears": 5,
      "authority": "Junta de Transparencia y Ética Pública (JUTEP) / SENACLAFT / BCU"
    },
    "dateTime": "2026-11-27T17:00:00.000Z"
  },
  "signature": {
    "dateTime": "November 27, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (clean / non-PEP)

```json
{
  "data": {
    "country": "UY",
    "jurisdiction": "Uruguay",
    "documentType": "CI",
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
      "JUTEP_DECLARACIONES_LEY_17060_UY",
      "SENACLAFT_PEP_UY",
      "OPENSANCTIONS_PEP_UY"
    ],
    "regulation": {
      "framework": "Ley N° 19.574 Integral Contra el Lavado de Activos y Ley N° 17.060 (Art. 12 Bis JUTEP)",
      "lookbackYears": 5,
      "authority": "Junta de Transparencia y Ética Pública (JUTEP) / SENACLAFT / BCU"
    },
    "dateTime": "2026-11-27T17:00:00.000Z"
  },
  "signature": {
    "dateTime": "November 27, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (sandbox not found)

```json
{
  "code": "NotFound",
  "message": "404:NotFound"
}
```

#### 409 (missing parameter)

```json
{
  "code": "MissingParameter",
  "message": "Either documentNumber or fullName must be provided."
}
```

Screen a person in **Uruguay** by **cédula de identidad (CI)** (`documentNumber`) or by **full legal name** (`fullName`) against official politically exposed person (PEP) registers. The check follows **FATF Recommendation 12** and the national AML framework below, and keeps a **5-year lookback** for people whose public mandate has ended.

- **Framework:** Ley N° 19.574 Integral Contra el Lavado de Activos y Ley N° 17.060 (Art. 12 Bis JUTEP)
- **Authority:** Junta de Transparencia y Ética Pública (JUTEP) / SENACLAFT / BCU
- **Primary source:** Junta de Transparencia y Ética Pública (JUTEP) Declaraciones Juradas / OpenSanctions PEP (UY) (`https://www.gub.uy/junta-transparencia-etica-publica/node/2573`)

- Customer onboarding and enhanced due diligence for domestic PEPs.
- Periodic rescreening when a mandate starts, changes, or ends.
- Name search when the national document number is not yet on file.

---

## PEP categories

Each match is classified from the office title into one of these categories:

| Category | Description |
| :--- | :--- |
| `HEAD_OF_STATE_OR_GOVERNMENT` | Head of state, head of government, or cabinet executive authority |
| `SENIOR_EXECUTIVE` | Senior executive-branch official or cabinet minister |
| `LEGISLATIVE` | Member of the national parliament or legislative assembly |
| `JUDICIAL_OR_OVERSIGHT` | Senior judicial, constitutional, or supreme audit authority |
| `DIPLOMATIC_MILITARY_OR_CENTRAL_BANK` | Senior diplomatic, military, or central-bank official |
| `PUBLIC_OFFICIAL_PEP` | Politically exposed person under FATF Recommendation 12 |

---

## Sandbox probes

With the account in sandbox mode, these values are deterministic:

| Document number | Full name | includeFormer | Result |
| :--- | :--- | :--- | :--- |
| `UY-CI-2945182-4` | `YAMANDU RAMON ANTONIO ORSI MARTINEZ` | `true` | Active PEP (`isPEP` true, category `HEAD_OF_STATE_OR_GOVERNMENT`) |
| `10000001` | `YAMANDU RAMON ANTONIO ORSI MARTINEZ` | `true` | Active PEP (same fixture as document number `10000001`) |
| `10000002` | `PEP FORMER MINISTER` | `true` | Former PEP (`isFormerPep` true) while `includeFormer` is true |
| `10000002` | `PEP FORMER MINISTER` | `false` | Clean result when `includeFormer` is false |
| `55555555` | `JUAN CARLOS CIUDADANO NO PEP` | `true` | Clean non-PEP (`isPEP` false, `totalMatches` 0) |
| `99999404` | `—` | `true` | 404 `NotFound` (sandbox probe only) |

---

### Notes

- Send `documentNumber` or `fullName`. The document aliases are `id`, `dni`, and `cedula`. The name alias is `name`. If none of them is present, the API returns 409 `MissingParameter` with message `Either documentNumber or fullName must be provided.`
- `includeFormer` defaults to true. Former officeholders inside the 5-year window come back with `status` `FORMER_PEP`, `isFormerPep` true, and `isPEP` true. `false` drops those rows and leaves only active roles.
- `documentType` defaults to `CI`. `jurisdiction` in the payload is the registry label `Uruguay`. `regulation.lookbackYears` is 5.
- Sandbox active hit: document `UY-CI-2945182-4` or name `YAMANDU RAMON ANTONIO ORSI MARTINEZ`, and also document `10000001`. Former hit: document `10000002` or a name containing `PEP FORMER`, `EX MINISTRO`, or `FORMER MINISTER`. Clean hit: document `55555555` with name `JUAN CARLOS CIUDADANO NO PEP`. A document number containing `99999404`, or a name containing `NOTFOUND`, returns 404 in sandbox. A live miss is HTTP 200 with `isPEP` false, not 404.
- This route screens Uruguay only (`UY`). For a cross-border search use [Global PEP](/background-check/world-politically-exposed-persons).
- `checkedSources` lists the registry keys consulted for this jurisdiction. `regulation.framework` and `regulation.authority` identify the AML basis returned with the result.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/uy/politically-exposed-persons
```

- Query params: `documentNumber`, `fullName`, `documentType`, `includeFormer`
