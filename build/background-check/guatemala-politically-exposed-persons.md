# Guatemala — Politically Exposed Persons (PEP)

> Screen a Documento Personal de Identificación (DPI) or full name against official politically exposed person registers in Guatemala under FATF Recommendation 12 and national AML rules, with a 5-year lookback.
> Canonical docs: https://docs.verifik.co/background-check/guatemala-politically-exposed-persons/

Screen a person in **Guatemala** by **Documento Personal de Identificación (DPI)** (`documentNumber`) or by **full legal name** (`fullName`) against official politically exposed person (PEP) registers. The check follows **FATF Recommendation 12** and the national AML framework below, and keeps a **5-year lookback** for people whose public mandate has ended.

- **Framework:** Ley Contra el Lavado de Dinero u Otros Activos (Decreto 67-2001) y Ley de Probidad (Decreto 89-2002)
- **Authority:** Intendencia de Verificación Especial (IVE-SIB) / Contraloría General de Cuentas (CGC)
- **Primary source:** Congreso de la República de Guatemala / Contraloría General de Cuentas / OpenSanctions PEP (GT) (`https://www.congreso.gob.gt`)

- Customer onboarding and enhanced due diligence for domestic PEPs.
- Periodic rescreening when a mandate starts, changes, or ends.
- Name search when the national document number is not yet on file.

---

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/gt/politically-exposed-persons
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
| `documentNumber` | string | Conditional | Documento Personal de Identificación (DPI). 3 to 40 characters. Required when `fullName` is omitted. Aliases: `id`, `dni`, `cedula`. Example: `GT-DPI-1958042100101`. |
| `fullName` | string | Conditional | Full legal name, 3 to 160 characters. Required when `documentNumber` is omitted. Alias: `name`. Example: `CESAR BERNARDO AREVALO DE LEON`. |
| `documentType` | string | No | Document type, 2 to 20 characters. Defaults to `DPI` and is echoed in the response. |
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
  url: "https://api.verifik.co/v2/gt/politically-exposed-persons",
  params: {
    documentType: "DPI",
    documentNumber: "GT-DPI-1958042100101",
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

url = "https://api.verifik.co/v2/gt/politically-exposed-persons"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentType": "DPI",
    "documentNumber": "GT-DPI-1958042100101",
    "includeFormer": "true",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/gt/politically-exposed-persons?documentType=DPI&documentNumber=GT-DPI-1958042100101&includeFormer=true" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (PEP match)

```json
{
  "data": {
    "country": "GT",
    "jurisdiction": "Guatemala",
    "documentType": "DPI",
    "documentNumber": "GT-DPI-1958042100101",
    "fullName": "CESAR BERNARDO AREVALO DE LEON",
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
        "id": "sandbox-pep-gt-active",
        "fullName": "CESAR BERNARDO AREVALO DE LEON",
        "aliases": [],
        "country": "GT",
        "countries": [
          "GT"
        ],
        "documentNumber": "GT-DPI-1958042100101",
        "birthDate": null,
        "position": "PRESIDENTE CONSTITUCIONAL DE LA REPÚBLICA DE GUATEMALA",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE GUATEMALA",
        "category": "HEAD_OF_STATE_OR_GOVERNMENT",
        "categoryDescription": "Head of State, Head of Government, or Cabinet Executive Authority",
        "startDate": "2024-01-14",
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
        "source": "Congreso de la República de Guatemala / Contraloría General de Cuentas / OpenSanctions PEP (GT)",
        "sourceUrl": "https://www.congreso.gob.gt"
      }
    ],
    "checkedSources": [
      "CONGRESO_GOB_GT",
      "CGC_PROBIDAD_GT",
      "OPENSANCTIONS_PEP_GT"
    ],
    "regulation": {
      "framework": "Ley Contra el Lavado de Dinero u Otros Activos (Decreto 67-2001) y Ley de Probidad (Decreto 89-2002)",
      "lookbackYears": 5,
      "authority": "Intendencia de Verificación Especial (IVE-SIB) / Contraloría General de Cuentas (CGC)"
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
    "country": "GT",
    "jurisdiction": "Guatemala",
    "documentType": "DPI",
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
      "CONGRESO_GOB_GT",
      "CGC_PROBIDAD_GT",
      "OPENSANCTIONS_PEP_GT"
    ],
    "regulation": {
      "framework": "Ley Contra el Lavado de Dinero u Otros Activos (Decreto 67-2001) y Ley de Probidad (Decreto 89-2002)",
      "lookbackYears": 5,
      "authority": "Intendencia de Verificación Especial (IVE-SIB) / Contraloría General de Cuentas (CGC)"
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
| `GT-DPI-1958042100101` | `CESAR BERNARDO AREVALO DE LEON` | `true` | Active PEP (`isPEP` true, category `HEAD_OF_STATE_OR_GOVERNMENT`) |
| `10000001` | `CESAR BERNARDO AREVALO DE LEON` | `true` | Active PEP (same fixture as document number `10000001`) |
| `10000002` | `PEP FORMER MINISTER` | `true` | Former PEP (`isFormerPep` true) while `includeFormer` is true |
| `10000002` | `PEP FORMER MINISTER` | `false` | Clean result when `includeFormer` is false |
| `55555555` | `JUAN CARLOS CIUDADANO NO PEP` | `true` | Clean non-PEP (`isPEP` false, `totalMatches` 0) |
| `99999404` | `—` | `true` | 404 `NotFound` (sandbox probe only) |

---

### Notes

- Send `documentNumber` or `fullName`. The document aliases are `id`, `dni`, and `cedula`. The name alias is `name`. If none of them is present, the API returns 409 `MissingParameter` with message `Either documentNumber or fullName must be provided.`
- `includeFormer` defaults to true. Former officeholders inside the 5-year window come back with `status` `FORMER_PEP`, `isFormerPep` true, and `isPEP` true. `false` drops those rows and leaves only active roles.
- `documentType` defaults to `DPI`. `jurisdiction` in the payload is the registry label `Guatemala`. `regulation.lookbackYears` is 5.
- Sandbox active hit: document `GT-DPI-1958042100101` or name `CESAR BERNARDO AREVALO DE LEON`, and also document `10000001`. Former hit: document `10000002` or a name containing `PEP FORMER`, `EX MINISTRO`, or `FORMER MINISTER`. Clean hit: document `55555555` with name `JUAN CARLOS CIUDADANO NO PEP`. A document number containing `99999404`, or a name containing `NOTFOUND`, returns 404 in sandbox. A live miss is HTTP 200 with `isPEP` false, not 404.
- This route screens Guatemala only (`GT`). For a cross-border search use [Global PEP](/background-check/world-politically-exposed-persons).
- `checkedSources` lists the registry keys consulted for this jurisdiction. `regulation.framework` and `regulation.authority` identify the AML basis returned with the result.
