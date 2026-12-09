# Mexico — INE OCR

> Extract INE fields with Verifik OCR, then validate electoral status with the INE nominal list validation in one request.
> Canonical docs: https://docs.verifik.co/identity/mexico-ine-ocr/

### Endpoint

**POST** `https://api.verifik.co/v2/mx/ine/ocr`

Submit front (and optional back) images. Verifik optimizes image size, runs Verifik OCR, then runs the INE nominal list validation on the extracted identifiers. A validation can take around 50 seconds, so set the client request timeout to at least 60 seconds.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `front` | `string` | Yes | — | Front image as a public URL or base64 string (with or without data: prefix). Example: `https://example.com/ine-front.jpg`. |
| `back` | `string` | No | — | Back image as a public URL or base64 string. Improves CIC/OCR accuracy. Example: `https://example.com/ine-back.jpg`. |

### Example Request Body

```json
{
  "front": "https://example.com/ine-front.jpg",
  "back": "https://example.com/ine-back.jpg"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "ocr": {
      "birthDate": "11/06/1976",
      "cic": "187639699",
      "citizenIdentifier": "031206745",
      "curp": "MAFC760611MYNRLR03",
      "documentType": "INE",
      "electorKey": "CSFTGV76061131H400",
      "firstName": "CARLA ISABEL",
      "fullName": "CARLA ISABEL MARTINEZ FERNANDEZ",
      "ocr": "0276031206745",
      "subType": "E",
      "type": "INE",
      "validity": "2029"
    },
    "validation": {
      "cic": "187639699",
      "documentNumber": "187639699",
      "documentType": "INE",
      "electorKey": "CSFTGV76061131H400",
      "ocr": "0276031206745",
      "status": "OK",
      "validity": "31 de diciembre de 2030"
    },
    "validateParamsUsed": {
      "documentType": "INE",
      "documentNumber": "187639699",
      "ocr": "0276031206745",
      "citizenIdentifier": "031206745",
      "model": "E"
    }
  },
  "signature": {
    "dateTime": "July 14, 2026 10:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "front is required"
}
```

#### 409 - Timeout

```json
{
  "code": "Conflict",
  "message": "Endpoint timed out, try again later."
}
```

One-shot flow for a Mexican **INE** (*Credencial para Votar*):

1. **Verifik OCR** extracts credential fields from front (and optional back) images
2. Verifik builds identifier params from that extraction
3. **INE nominal list validation** runs with the extracted numbers only (no image OCR on that step)
4. Response returns **`ocr`**, **`validation`**, and **`validateParamsUsed`**

Send JSON with:

- **`front`** (required) — public URL or base64 image of the credential front
- **`back`** (optional) — public URL or base64 of the reverse; strongly recommended for CIC, OCR, and MRZ

For numbers-only electoral validation (no images), use **[Mexico — INE Validation](/identity/mexico-ine)** (`GET v2/mx/ine`). For CURP identity lookup, use **[Mexican Citizen (CURP)](/identity/mexico)** (`v2/mx/curp`).

## API reference

### Notes

- Billed as **`mexico_api_ine_ocr`** once for the combined Verifik OCR and INE nominal list validation, and only on a successful **200** (including a negative electoral verdict). **4xx** and **5xx** responses are not charged.
- `front` is required; `back` is optional but recommended for CIC, OCR, citizen identifier, and MRZ.
- Images are resized/compressed before Verifik OCR to reduce payload size.
- Identifiers sent to the INE nominal list validation use these formats: `cic` and `citizen_identifier` are 9 digits, `ocr` is 13 digits, `elector_key` is 18 alphanumeric uppercase characters, and `emission_number` is 1–2 digits. Invalid formats are rejected before any charge.
- The INE nominal list validation can take around 50 seconds. Set the client request timeout to at least 60 seconds.
- If OCR cannot extract a usable identifier (`cic`, `ocr`, or clave de elector), the request returns **409** and the INE nominal list validation is not run.
- If identifiers are extracted but the INE nominal list validation fails, the endpoint fails like `GET /v2/mx/ine` with those numbers.
- If the lookup cannot finish in time, or the service is temporarily unavailable, the API returns a retryable **409** with message `Endpoint timed out, try again later.` Retrying later is safe and will not double-charge.
- Sandbox: any valid `front` string returns a nested fixture; a `front` value containing `404` returns **404**.
- Related: [Mexico — INE Validation](/identity/mexico-ine), [Mexican Citizen (CURP)](/identity/mexico).

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/mx/ine/ocr
```

- Body params: `front`, `back`
