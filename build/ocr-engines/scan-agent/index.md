# Scan Agent

> SmartScan OCR agent endpoint (POST /v2/ocr/scan-agent) for structured multi-side document extraction with optional Colombian cédula PDF417 barcode validation.
> Canonical docs: https://docs.verifik.co/ocr-engines/scan-agent/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-agent`

SmartScan AI document extraction agent for single- or double-sided identity documents. Extracts structured fields using project flow rules or custom templates, sets validationMethod to SCAN_AGENT, and optionally runs Colombian cédula PDF417 barcode cross-checking.

- Front & Back Capture
- Optional Colombian PDF417 Barcode
- Data Retention Governed

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Conditional | — | Front document image as raw Base64, `data:image/...;base64,...` data URI, or HTTPS URL. Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `backImage` | `string` | No | — | Optional rear document image (required for Colombian cédula PDF417 barcode decoding). Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `documentType` | `string` | No | — | Optional document type hint (for example `CC`, `DNI`, `INE`, `PA`). |
| `template` | `string` | No | — | Optional 24-hex Scan Template ObjectId to pin extraction schema and fields. |
| `project` | `string` | No | — | Optional 24-hex Project ObjectId associated with this extraction. |
| `projectFlow` | `string` | No | — | Optional 24-hex ProjectFlow ObjectId supplying flow-level extraction and barcode rules. |
| `documentValidationId` | `string` | No | — | Optional 24-hex `DocumentValidation` ObjectId to attach the extraction to. |
| `colombianBarcodeValidation` | `boolean` | No | `false` | When `true`, runs Colombian cédula PDF417 barcode anti-fraud validation on `backImage` and attaches results under `OCRExtraction.barcodeValidation`. If omitted, the `projectFlow` setting applies. |
| `barcodeReadAttempts` | `integer` | No | — | Optional barcode decode retry budget (`1`–`20`) when `colombianBarcodeValidation` is enabled. |

Legacy alias `POST /v2/ocr/scan-gpt` shares the same `SCAN_AGENT` extraction family (`image` required; `documentType`, `backImage`, `template` optional). New integrations should use `POST /v2/ocr/scan-agent`.

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "backImage": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "documentType": "CC",
  "colombianBarcodeValidation": true
}
```

### Sample Responses

#### 200 OK (with Barcode)

Structured extraction with Colombian PDF417 barcode cross-check confirmed.

```json
{
  "data": {
    "validationMethod": "SCAN_AGENT",
    "OCRExtraction": {
      "documentType": "CC",
      "documentNumber": "1234567890",
      "firstName": "MARIA",
      "lastName": "LOPEZ GARCIA",
      "barcodeValidation": {
        "verdict": "confirmed",
        "attempts": 1,
        "barcode": {
          "documentNumber": "1234567890",
          "primerNombre": "MARIA",
          "segundoNombre": "ELENA",
          "primerApellido": "LOPEZ",
          "segundoApellido": "GARCIA",
          "gender": "F",
          "dateOfBirth": "15/03/1992",
          "bloodType": "O+",
          "fullName": "MARIA ELENA LOPEZ GARCIA"
        },
        "matchScores": {
          "documentNumber": 1,
          "firstName": 0.98,
          "lastName": 0.97
        },
        "disagreements": []
      }
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 3:00 PM"
  },
  "id": "SA12B"
}
```

#### 401 Unauthorized

Missing or invalid Bearer token.

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 409 MissingParameter

Invalid or missing required field.

```json
{
  "code": "MissingParameter",
  "message": "\"image\" is required"
}
```

**Scan Agent** is the SmartScan OCR entry point used by trained project flows and direct API integrations to extract structured fields from identity documents. It complements [Scan Prompt](/ocr-engines/scan-prompt) (flexible prompts) and [Scan Studio](/ocr-engines/scan-studio) (trained v3 models).

## Colombian barcode validation {#colombian-barcode-validation}

For Colombian **CC** flows, barcode cross-checking acts as an **automated anti-fraud shield**. If a fraudster presents a card with doctored front text (altered name or document number), barcode validation automatically flags the discrepancy (**`verdict: "mismatch"`**) and flags the registration for manual review (`NEEDS_MANUAL_VERIFICATION`). If the barcode itself has been tampered with or corrupted, decoding fails (**`verdict: "unreadable"`**).

Enable barcode validation in either place:

1. **Project flow** — turn on **`colombianBarcodeValidation`** in the SmartScan / SmartEnroll project flow settings in the Verifik client panel.
2. **Request body** — pass **`colombianBarcodeValidation: true`** on `POST /v2/ocr/scan-agent` to force the read for that call (useful for tests or one-off API integrations).

When enabled and a usable **back** image is present, the OCR extraction includes **`barcodeValidation`** with the same verdicts and fields as the standalone barcode API (`decoded` / `unreadable`, or `confirmed` / `mismatch` / `unreadable` when cross-check inputs are available from the flow).

Standalone reference, fraud prevention guide, and billing rules: [Colombia — Cédula barcode (PDF417)](/identity-validation/colombia/colombian-cedula-barcode).

## Data retention

Scans that are not linked to a project use the account [data retention](/getting-started/data-retention) policy. The default policy is `store`.

| | Immediate response | Saved scan row |
| --- | --- | --- |
| `url`, `backUrl` | `https` links that expire after one hour. They are never `data:` URIs. | The referenced image files remain only for as long as the selected policy retains them. |
| Extracted fields | Full values, as read from the document. | Masked for stored records; after a purge, retained personal fields keep only the last four characters. |

SmartEnroll scans linked to an app registration use the account, project, and flow policies. A stricter parent policy cannot be loosened by a child setting. Policy changes apply to newly created scans; older rows keep the retention stamp assigned when they were created.

## Notes

- Barcode validation requires a clear **rear** image; front-only uploads skip or mark the barcode step **`unreadable`**.
- Credit usage follows your **SmartScan / smartENROLL** feature configuration (client panel or Postman). See [Smart Scan overview](/smart-scan).
- Hosted document capture can also run barcode validation when the project enables it — see [App registration document validation](/resources/document-validations/create-an-app-registration-document-validation#colombian-cedula-barcode).

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/ocr/scan-agent
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Body params: `image`, `backImage`, `documentType`, `template`, `project`, `projectFlow`, `documentValidationId`, `colombianBarcodeValidation`, `barcodeReadAttempts`.
