# Colombia — Identity documents guide

> Client-friendly guide to Colombian ID types (CC, CE, PPT, PEP)—which Verifik endpoint to use, how to format document numbers, and typical digit lengths.
> Canonical docs: https://docs.verifik.co/identity-validation/colombia/colombia-identity-documents-guide/

Use this page when you are not sure **which document type** your user has or **which Verifik endpoint** to call. Each Colombian ID has a different issuer and a different API path.

## Quick decision table

| If the person has… | Plain name | Verifik endpoint | Required fields | Typical number length | What this API accepts |
| --- | --- | --- | --- | --- | --- |
| **CC** | *Cédula de Ciudadanía* (Colombian national ID) | `GET/POST /v2/co/cedula` | `documentType=CC`, `documentNumber` | **3–10** in the wild (common today: **8** or **10** NUIP) | **5–10** digits |
| **CC** (barcode / anti-fraud) | PDF417 on physical cédula | `POST /v2/co/cedula/barcode` | `backImage` (+ optional cross-check fields) | Same NUIP as CC | Rear image required; detects altered / forged cards |
| **PPT** (names / civil data) | *Permiso de Protección Temporal* | `GET/POST /v2/co/cedula` | `documentType=PPT`, `documentNumber` | Up to **7** digits (some systems pad to 15) | **5–10** digits on this path |
| **PPT** (immigration status) | Same permit, Migración Colombia | `GET/POST /v2/co/foreigner-id/ppt` | `documentNumber`, `expeditionDate` | Up to **7** digits | Required string + date **`DD/MM/YYYY`** |
| **CE** (names) | *Cédula de Extranjería* | `GET/POST /v2/co/cedula` or `/v2/co/procuraduria` | `documentType=CE`, `documentNumber` | Usually **6–7** digits | **5–10** digits |
| **CE** (immigration status) | Same card, Migración Colombia | `GET/POST /v2/co/foreigner-id/ce` | `documentNumber`, `expeditionDate` | Usually **6–7** digits | Required string + date **`DD/MM/YYYY`** |
| **PEP** (names) | *Permiso Especial de Permanencia* | `GET/POST /v2/co/cedula` or `/v2/co/procuraduria` | `documentType=PEP`, `documentNumber` | Typically **7–10** on name paths | **5–10** digits |
| **PEP** (immigration status) | Same permit, Migración Colombia | `GET/POST /v2/co/foreigner-id/pep` | `documentNumber`, `expeditionDate` | **15** digits (fixed) | Required string + date **`DD/MM/YYYY`** |
| **NIT** (names) | Tax ID | `GET/POST /v2/co/cedula` or `/v2/co/procuraduria` | `documentType=NIT`, `documentNumber` | **9–10** digits | **5–10** digits |
| **PA** | *Pasaporte* (passport) — **not PPT** | `GET /v2/co/runt/conductor` | `documentType=PA`, `documentNumber`, **`primerApellido`** | Varies | Not accepted on `/v2/co/cedula` or Procuraduría |

### How to enter the number

- Send **digits only** — no dots, spaces, or dashes (Verifik normalizes non-digits away).
- Do **not** pad with leading zeros unless that is how the number appears on the physical document or your source system stores it.
- If you get **409** “validation” errors, check length limits for `/v2/co/cedula` (**5–10**) or a missing / wrong **`expeditionDate`** on foreigner-id routes.

## Document types explained

### CC — Cédula de Ciudadanía

For people who are **Colombian citizens**. The number identifies them in the *Registraduría* civil registry.

- **Older IDs** (before ~2004): often **6–8 digits**, kept as issued.
- **Current NUIP** (since ~2004): **10 digits**, usually starting around `1.000.000.000`.
- **Very old historical IDs** can be as short as **3 digits**; Verifik’s `/v2/co/cedula` path requires **at least 5 digits**. If you only have a shorter historical number, contact Verifik support.
- **Anti-fraud / Card alteration detection:** use [Colombia — Cédula barcode](/identity-validation/colombia/colombian-cedula-barcode) (`POST /v2/co/cedula/barcode`) to read the rear PDF417 barcode and cross-check it against the front text. Discrepancies (`mismatch`) expose fraudulent cards where the front text or photo was doctored.

**Endpoints:**
- Identity lookup: [Colombian Citizen](/identity-validation/colombia/colombian-citizen) — `documentType=CC`.
- Barcode & anti-fraud cross-check: [Colombia — Cédula barcode](/identity-validation/colombia/colombian-cedula-barcode) — `POST /v2/co/cedula/barcode`.

### CE — Cédula de Extranjería

For **foreign nationals** who are legal residents in Colombia. Issued by **Migración Colombia**, not the *Registraduría* cédula flow.

- Numbers are typically **6 or 7 digits** (not a fixed length like NUIP).
- You must send the **expedition (issue) date** exactly as **`DD/MM/YYYY`**.

**Endpoints:**
- **Name lookup:** [Colombian Citizen](/identity-validation/colombia/colombian-citizen) (`/v2/co/cedula`) or [Colombia Procuraduría](/identity/colombia-procuraduria) (`/v2/co/procuraduria`) with `documentType=CE`.
- **Immigration status:** [Colombia CE](/identity/colombia-ce) — requires `expeditionDate`.

### PPT — Permiso de Protección Temporal

For **Venezuelan nationals** under Colombia’s temporary protection regime.

- The permit number is usually **up to 7 digits**. Some portals (SENA, payroll, etc.) display it **zero-padded to 15 characters** — use the format your integration already stores; Verifik accepts the numeric value without decoration when possible.
- **Two endpoints:**
  - **Name / identity-style lookup:** `/v2/co/cedula` with `documentType=PPT` (5–10 digit validation).
  - **Immigration status (VIGENTE, expiration, etc.):** `/v2/co/foreigner-id/ppt` with **`expeditionDate`**.

**Endpoints:** [Colombian Citizen (PPT names)](/identity-validation/colombia/colombian-citizen) · [PPT Migración status](/identity/colombia-ppt).

PPT is **not** a passport. RUNT labels PPT as **`Y.`**. Passport is **`PA`** (RUNT **`P.`**).

### PA — Pasaporte (passport)

For people identified by a **passport**, not a Colombian national ID or temporary-protection permit.

- `/v2/co/cedula` and Procuraduría **do not** accept `PA`.
- Use [RUNT driver's license](/vehicle-validation/colombia/runt-drivers-license) with `documentType=PA` and a required **`primerApellido`**.

### PEP — Permiso Especial de Permanencia

For **Venezuelan nationals** who hold this **immigration permit** (different from “politically exposed person” in AML).

- The number is **always 15 digits**.
- Requires **`expeditionDate`** in **`DD/MM/YYYY`**.

**Endpoints:**
- **Name lookup** (5–10 digits on `/v2/co/cedula` or `/v2/co/procuraduria`): [Colombian Citizen](/identity-validation/colombia/colombian-citizen) · [Colombia Procuraduría](/identity/colombia-procuraduria).
- **Immigration status** (15-digit Migración number + `expeditionDate`): [Colombia PEP (immigration)](/identity/colombia-pep-id).

## Important naming distinction

| Term | Meaning | Verifik product |
| --- | --- | --- |
| **PEP** (document) | *Permiso Especial de Permanencia* — immigration permit | `/v2/co/foreigner-id/pep` |
| **Politically exposed persons (PEP)** | AML / compliance screening | `/v2/co/politically-exposed-persons` (CC or NIT) — see [Colombian PEP (AML)](/identity-validation/colombia/colombian-politically-exposed-persons) |
| **PA** | *Pasaporte* — passport. RUNT shows **`P.`** | `/v2/co/runt/conductor` (`primerApellido` required) |
| **PPT** | *Permiso por Protección Temporal* — Venezuelan permit, **not a passport**. RUNT shows **`Y.`** | `/v2/co/cedula` or `/v2/co/foreigner-id/ppt` |

Do not send an immigration **PEP** number to the AML politically-exposed-persons endpoint, or vice versa.

## Frequently asked questions

  Should I use CC or CE?

    **CC** if the person is a Colombian citizen (*Cédula de Ciudadanía*). **CE** if they are a foreign resident (*Cédula de Extranjería*). They use different government sources and different Verifik endpoints.

  Which PPT endpoint should I use?

    Use <code>/v2/co/cedula</code> with <code>documentType=PPT</code> when you need identity/name data similar to a cédula lookup. Use <code>/v2/co/foreigner-id/ppt</code> when you need **immigration status** from Migración Colombia — you must include <code>expeditionDate</code>.

  Why does my CC number fail with 409?

    On <code>/v2/co/cedula</code>, <code>documentNumber</code> must be **5–10 digits** after normalization. Numbers shorter than 5 digits, or non-numeric formatting that leaves too few digits, will be rejected before the upstream lookup runs.

## Related API pages

- [Colombian Citizen (CC / CE / PPT / PEP / NIT names)](/identity-validation/colombia/colombian-citizen) — `/v2/co/cedula` consolidates Procuraduría and other sources
- [Colombian cédula barcode (PDF417)](/identity-validation/colombia/colombian-cedula-barcode) — `POST /v2/co/cedula/barcode` from a rear image
- [Colombia Procuraduría (names only)](/identity/colombia-procuraduria)
- [Colombia CE](/identity/colombia-ce)
- [Colombia PPT (Migración)](/identity/colombia-ppt)
- [Colombia PEP (immigration permit)](/identity/colombia-pep-id)
- [Colombia ADRES (BDUA affiliation)](/legal/colombia-adres) — standalone health affiliation product (`GET /v2/co/adres`), not the same as `/v2/co/afiliaciones`
