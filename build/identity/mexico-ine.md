# Mexico INE Verification API (lista nominal)

> Verify a Mexican INE voter credential against the lista nominal (electoral roll) using CIC, OCR, or clave de elector.
> Canonical docs: https://docs.verifik.co/identity/mexico-ine/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/ine`

Validate a Mexican INE (Credencial para Votar) against the official electoral registry (lista nominal). Auto-detects CIC (9 digits), OCR (13 digits), or clave de elector (18 alphanumeric uppercase characters) to return electoral status, validity, and emission metadata.

- Zero charge on 4xx / 5xx
- Set client timeout >= 60s (~50s upstream)
- Auto-detects CIC / OCR / Clave de Elector

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Allowed value: `INE`. Values: `INE`. |
| `documentNumber` | `string` | Yes | — | CIC (`cic`, 9 digits), OCR (`ocr`, 13 digits), or clave de elector (`elector_key`, 18 alphanumeric uppercase characters). Example: `187639699`. |
| `citizenIdentifier` | `string` | Conditional | — | Citizen identifier (`citizen_identifier`, 9 digits) from the back of the card. Required for models **E, F, G, H** together with CIC. Example: `031206745`. |
| `emissionNumber` | `string` | Conditional | — | Emission number (`emission_number`, 1–2 digits). Required for model **C** together with OCR and clave de elector. |
| `model` | `string` | No | — | Optional card model hint (`C`–`H`) to select the correct field combination. Values: `C`, `D`, `E`, `F`, `G`, `H`. Example: `E`. |

Invalid parameter formats are rejected before any charge. Only a successful `200 OK` response is billed.

### Example Query

```json
{
  "documentType": "INE",
  "documentNumber": "187639699"
}
```

### Sample Responses

#### 200 OK

Credential verified in the INE lista nominal.

```json
{
  "data": {
    "cic": "187639699",
    "documentNumber": "187639699",
    "documentType": "INE",
    "electorKey": "CSFTGV76061131H400",
    "emissionNumber": "1",
    "emissionYear": "2018",
    "federalDistrict": "04",
    "identifierType": "cic",
    "localDistrict": "03",
    "message": "Vigente como medio de identificacion y puede votar",
    "messageCode": "3",
    "ocr": "0276031206745",
    "registrationYear": "2010",
    "status": "OK",
    "validity": "31 de diciembre de 2030"
  },
  "signature": {
    "dateTime": "July 14, 2026 10:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 Not Found

Credential not found in the nominal list (not billed).

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 MissingParameter

Missing required documentNumber query parameter (not billed).

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 409 Timeout

Retryable upstream timeout; safe to retry later without double-charging.

```json
{
  "code": "Conflict",
  "message": "Endpoint timed out, try again later."
}
```

See the product page: [Mexico INE verification API](https://verifik.co/en/mexico-ine-verification-api/).

Validate a Mexican **INE** (*Credencial para Votar*) against the electoral registry. Send `documentType=INE` and a primary identifier in `documentNumber`. The API auto-detects whether the value is a **CIC** (`cic`, 9 digits), an **OCR** (`ocr`, 13 digits), or a **clave de elector** (`elector_key`, 18 alphanumeric uppercase characters).

Optional fields cover card-model combinations used by the INE nominal list validation:

- **`citizenIdentifier`** (`citizen_identifier`, 9 digits) — required for models **E, F, G, H** together with CIC
- **`emissionNumber`** (`emission_number`, 1–2 digits) — required for model **C** together with OCR and clave de elector
- **`model`** — optional hint (`C`–`H`) to select the correct field combination

For name and biographical lookup by **CURP**, use **[Mexican Citizen (CURP)](/identity/mexico)** (`v2/mx/curp`). To extract fields from INE images, use **[Mexico — INE OCR](/identity/mexico-ine-ocr)** (`v2/mx/ine/ocr`).

## Implementation Notes & Billing Rules

- `documentType` must be `INE`.
- `documentNumber` auto-detects CIC (`cic`, 9 digits), OCR (`ocr`, 13 digits), or clave de elector (`elector_key`, 18 alphanumeric uppercase characters).
- `citizenIdentifier` (`citizen_identifier`) is 9 digits. `emissionNumber` (`emission_number`) is 1–2 digits. Invalid formats are rejected before any charge.
- Models E–H typically need `citizenIdentifier` with CIC; model C needs `emissionNumber` with OCR and clave de elector.
- The INE nominal list validation can take around 50 seconds. Set the client request timeout to at least 60 seconds.
- **4xx** and **5xx** responses are not charged. Only a successful **200** is charged, including a negative electoral verdict.
- Negative electoral verdicts (for example *not vigente*) still return HTTP **200** with `status` and `message` reflecting the registry result.
- If the lookup cannot finish in time, or the service is temporarily unavailable, the API returns a retryable **409** with message `Endpoint timed out, try again later.` Retrying later is safe and will not double-charge.
- Sandbox fixtures: `187639699`, `0276031206745`, `CSFTGV76061131H400`. Document `900404019` returns **404**.
- Related: [Mexican Citizen (CURP)](/identity/mexico), [Mexico — INE OCR](/identity/mexico-ine-ocr).

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/mx/ine
```

- Headers: `Accept: application/json`, `Authorization: Bearer <token>`
- Required query params: `documentType=INE`, `documentNumber` (9-digit CIC, 13-digit OCR, or 18-char clave de elector).
- Optional query params: `citizenIdentifier` (9 digits, models E–H), `emissionNumber` (1–2 digits, model C), `model` (`C`–`H`).
