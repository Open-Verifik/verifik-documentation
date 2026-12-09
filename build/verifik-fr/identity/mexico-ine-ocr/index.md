# Mexique — OCR INE

> Extrayez les champs personnels et de la carte à partir des images recto/verso de l'INE mexicaine via OCR.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/mexico-ine-ocr/

### Endpoint

**POST** `https://api.verifik.co/v2/mx/ine/ocr`

Submit front (and optional back) images. Verifik runs OCR, then the INE nominal list validation on the extracted numbers, and returns nested ocr + validation + validateParamsUsed. A validation can take around 50 seconds, so set the client request timeout to at least 60 seconds.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `front` | `string` | Yes | — | Front image as a public URL or base64 string (with or without data: prefix). Supported: JPG, JPEG, PNG, GIF, PDF. Example: `https://example.com/ine-front.jpg`. |
| `back` | `string` | No | — | Back image as a public URL or base64 string. Improves OCR accuracy. Example: `https://example.com/ine-back.jpg`. |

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
      "cic": "187639699",
      "citizenIdentifier": "031206745",
      "curp": "MAFC760611MYNRLR03",
      "documentType": "INE",
      "electorKey": "CSFTGV76061131H400",
      "fullName": "CARLA ISABEL MARTINEZ FERNANDEZ",
      "ocr": "0276031206745",
      "subType": "E",
      "type": "INE"
    },
    "validation": {
      "cic": "187639699",
      "documentNumber": "187639699",
      "documentType": "INE",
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

Flux one-shot pour une **INE** mexicaine : OCR Verifik sur recto/verso, puis validation de la liste nominale de l'INE avec les numéros extraits. La réponse contient `ocr`, `validation` et `validateParamsUsed`.

- **`front`** (requis) — URL publique ou image en base64 du recto
- **`back`** (optionnel) — URL publique ou base64 du verso ; recommandé pour CIC, OCR et MRZ

Pour une validation numéros seuls, utilisez **[Mexique — Validation INE](/verifik-fr/identity/mexico-ine)** (`GET v2/mx/ine`). Pour le CURP, utilisez **[Citoyen mexicain (CURP)](/verifik-fr/identity/mexico)** (`v2/mx/curp`).

## API reference

### Notes

- `front` is required; `back` is optional but recommended for CIC, OCR, citizen identifier, and MRZ fields.
- Images may be public URLs or base64 (with or without `data:` prefix). Supported formats: JPG, JPEG, PNG, GIF, PDF.
- Identifiers sent to the INE nominal list validation use these formats: `cic` and `citizen_identifier` are 9 digits, `ocr` is 13 digits, `elector_key` is 18 alphanumeric uppercase characters, and `emission_number` is 1–2 digits. Invalid formats are rejected before any charge.
- The INE nominal list validation can take around 50 seconds. Set the client request timeout to at least 60 seconds.
- Billed as **`mexico_api_ine_ocr`** once for the combined Verifik OCR and INE nominal list validation, and only on a successful **200** (including a negative electoral verdict). **4xx** and **5xx** responses are not charged.
- If the lookup cannot finish in time, or the service is temporarily unavailable, the API returns a retryable **409** with message `Endpoint timed out, try again later.` Retrying later is safe and will not double-charge.
- Sandbox: any valid `front` string returns a fixture; a `front` value containing `404` returns **404**.
- Related: [Mexico — INE Validation](/verifik-fr/identity/mexico-ine), [Mexican Citizen (CURP)](/verifik-fr/identity/mexico).

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/mx/ine/ocr
```

- Body params: `front`, `back`
