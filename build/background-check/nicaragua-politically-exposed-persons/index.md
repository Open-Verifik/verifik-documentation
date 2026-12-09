# Nicaragua — Politically Exposed Persons (PEP)

> Screen a cédula number or full name against official politically exposed person registers in Nicaragua under FATF Recommendation 12 and national AML rules, with a 5-year lookback.
> Canonical docs: https://docs.verifik.co/background-check/nicaragua-politically-exposed-persons/

Screen a person in **Nicaragua** by **cédula number** (`documentNumber`) or by **full legal name** (`fullName`) against official politically exposed person (PEP) registers. The check follows **FATF Recommendation 12** and the national AML framework below, and keeps a **5-year lookback** for people whose public mandate has ended.

- **Framework:** Ley N° 977 Contra el Lavado de Activos, el Financiamiento al Terrorismo y el Financiamiento a la Proliferación de Armas
- **Authority:** Unidad de Análisis Financiero (UAF Nicaragua) / Contraloría General de la República
- **Primary source:** Asamblea Nacional de la República de Nicaragua / Contraloría General / OpenSanctions PEP (NI) (`https://www.asamblea.gob.ni`)

- Customer onboarding and enhanced due diligence for domestic PEPs.
- Periodic rescreening when a mandate starts, changes, or ends.
- Name search when the national document number is not yet on file.

---

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/ni/politically-exposed-persons
```

A successful call returns `country`, `jurisdiction`, `documentType`, `documentNumber`, `fullName`, `isPEP`, `isActivePep`, `isFormerPep`, `totalMatches`, `matchCount`, `categories`, `includeFormer`, `lookbackYears` (5), `matches`, `checkedSources`, `regulation`, and `dateTime`. Each match includes `position`, `entity`, `category`, `categoryDescription`, `status` (`ACTIVE` or `FORMER_PEP`), `source`, and `sourceUrl`. The decision flag on the root object is `isPEP`. Each match uses `isPep`. A person who is not a PEP is still HTTP 200, with `isPEP` false and `totalMatches` 0.

### Headers

| Name | Value |
| :--- | :--- |
| `Accept` | `application/json` |
| `Authorization` | `Bearer <your_token>` |

### Parameters

| Name | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `documentNumber` | string | Conditional | Cédula number. 3 to 40 characters. Required when `fullName` is omitted. Aliases: `id`, `dni`, `cedula`. Example: `NI-0011111450001A`. |
| `fullName` | string | Conditional | Full legal name, 3 to 160 characters. Required when `documentNumber` is omitted. Alias: `name`. Example: `JOSE DANIEL ORTEGA SAAVEDRA`. |
| `documentType` | string | No | Document type, 2 to 20 characters. Defaults to `CEDULA` and is echoed in the response. |
| `includeFormer` | boolean | No | Include officeholders whose mandate ended inside the 5-year lookback. Defaults to `true`. Pass `false` to keep only `ACTIVE` roles. A former-only hit then returns `isPEP` false and an empty `matches` array. |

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

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/ni/politically-exposed-persons",
  params: {
    documentType: "CEDULA",
    documentNumber: "NI-0011111450001A",
    includeFormer: true,
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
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

url = "https://api.verifik.co/v2/ni/politically-exposed-persons"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentType": "CEDULA",
    "documentNumber": "NI-0011111450001A",
    "includeFormer": "true",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/ni/politically-exposed-persons?documentType=CEDULA&documentNumber=NI-0011111450001A&includeFormer=true" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (PEP match)

```json
{
  "data": {
    "country": "NI",
    "jurisdiction": "Nicaragua",
    "documentType": "CEDULA",
    "documentNumber": "NI-0011111450001A",
    "fullName": "JOSE DANIEL ORTEGA SAAVEDRA",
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
        "id": "sandbox-pep-ni-active",
        "fullName": "JOSE DANIEL ORTEGA SAAVEDRA",
        "aliases": [],
        "country": "NI",
        "countries": [
          "NI"
        ],
        "documentNumber": "NI-0011111450001A",
        "birthDate": null,
        "position": "PRESIDENTE DE LA REPÚBLICA DE NICARAGUA",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE NICARAGUA",
        "category": "HEAD_OF_STATE_OR_GOVERNMENT",
        "categoryDescription": "Head of State, Head of Government, or Cabinet Executive Authority",
        "startDate": "2007-01-10",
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
        "source": "Asamblea Nacional de la República de Nicaragua / Contraloría General / OpenSanctions PEP (NI)",
        "sourceUrl": "https://www.asamblea.gob.ni"
      }
    ],
    "checkedSources": [
      "ASAMBLEA_NACIONAL_NI",
      "CGR_NICARAGUA",
      "OPENSANCTIONS_PEP_NI"
    ],
    "regulation": {
      "framework": "Ley N° 977 Contra el Lavado de Activos, el Financiamiento al Terrorismo y el Financiamiento a la Proliferación de Armas",
      "lookbackYears": 5,
      "authority": "Unidad de Análisis Financiero (UAF Nicaragua) / Contraloría General de la República"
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
    "country": "NI",
    "jurisdiction": "Nicaragua",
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
      "ASAMBLEA_NACIONAL_NI",
      "CGR_NICARAGUA",
      "OPENSANCTIONS_PEP_NI"
    ],
    "regulation": {
      "framework": "Ley N° 977 Contra el Lavado de Activos, el Financiamiento al Terrorismo y el Financiamiento a la Proliferación de Armas",
      "lookbackYears": 5,
      "authority": "Unidad de Análisis Financiero (UAF Nicaragua) / Contraloría General de la República"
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

---

## Sandbox probes

With the account in sandbox mode, these values are deterministic:

| Document number | Full name | includeFormer | Result |
| :--- | :--- | :--- | :--- |
| `NI-0011111450001A` | `JOSE DANIEL ORTEGA SAAVEDRA` | `true` | Active PEP (`isPEP` true, category `HEAD_OF_STATE_OR_GOVERNMENT`) |
| `10000001` | `JOSE DANIEL ORTEGA SAAVEDRA` | `true` | Active PEP (same fixture as document number `10000001`) |
| `10000002` | `PEP FORMER MINISTER` | `true` | Former PEP (`isFormerPep` true) while `includeFormer` is true |
| `10000002` | `PEP FORMER MINISTER` | `false` | Clean result when `includeFormer` is false |
| `55555555` | `JUAN CARLOS CIUDADANO NO PEP` | `true` | Clean non-PEP (`isPEP` false, `totalMatches` 0) |
| `99999404` | `—` | `true` | 404 `NotFound` (sandbox probe only) |

---

### Notes

- Send `documentNumber` or `fullName`. The document aliases are `id`, `dni`, and `cedula`. The name alias is `name`. If none of them is present, the API returns 409 `MissingParameter` with message `Either documentNumber or fullName must be provided.`
- `includeFormer` defaults to true. Former officeholders inside the 5-year window come back with `status` `FORMER_PEP`, `isFormerPep` true, and `isPEP` true. `false` drops those rows and leaves only active roles.
- `documentType` defaults to `CEDULA`. `jurisdiction` in the payload is the registry label `Nicaragua`. `regulation.lookbackYears` is 5.
- Sandbox active hit: document `NI-0011111450001A` or name `JOSE DANIEL ORTEGA SAAVEDRA`, and also document `10000001`. Former hit: document `10000002` or a name containing `PEP FORMER`, `EX MINISTRO`, or `FORMER MINISTER`. Clean hit: document `55555555` with name `JUAN CARLOS CIUDADANO NO PEP`. A document number containing `99999404`, or a name containing `NOTFOUND`, returns 404 in sandbox. A live miss is HTTP 200 with `isPEP` false, not 404.
- This route screens Nicaragua only (`NI`). For a cross-border search use [Global PEP](/background-check/world-politically-exposed-persons).
- `checkedSources` lists the registry keys consulted for this jurisdiction. `regulation.framework` and `regulation.authority` identify the AML basis returned with the result.
