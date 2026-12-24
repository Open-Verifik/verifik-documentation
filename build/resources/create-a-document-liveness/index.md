# Create a Document Liveness Validation

> Run real-time document presentation attack detection (screen replay, printed copy, portrait substitution, digital manipulation) and optional AI forensic analysis via POST /v2/document-liveness.
> Canonical docs: https://docs.verifik.co/resources/create-a-document-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/document-liveness`

Evaluates a single identity document image across any combination of Screen Replay, Printed Copy, Portrait Substitution, and Digital Manipulation pipelines, with independent SOFT / REGULAR / HARD thresholds and an optional structured AI forensicAnalysis report.

- Credits returned if the source can't be reached
- Forensic report: no separate charge
- $0.24 per document with all 4 pipelines (list) → $0.04 enterprise

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Document photo as raw Base64, `data:image/...;base64,...` data URI, or allowlisted Verifik HTTPS URL (`cdn.verifik.co`, `storage.verifik.co`, Verifik Spaces). Max **8 MB** (`JPEG`, `PNG`, `WebP`, `HEIC`). Example: `<base64-or-allowlisted-https-url>`. |
| `validateScreenReplay` | `boolean` | Conditional | `false` | Detect photographs of screens, monitors, tablets, or smartphones. |
| `validatePrintedCopy` | `boolean` | Conditional | `false` | Detect photocopies and printed reproductions. |
| `validatePortraitSubstitution` | `boolean` | Conditional | `false` | Detect physically pasted or digitally swapped portraits. |
| `validateDigitalManipulation` | `boolean` | Conditional | `false` | Detect edited text fields, cloned backgrounds, and synthetic templates. |
| `screenReplayCalibration` | `string` | No | `REGULAR` | Threshold for Screen Replay (`SOFT >= 0.35`, `REGULAR >= 0.50`, `HARD >= 0.70`). Legacy alias `sreenReplayCalibration` is also accepted. Values: `SOFT`, `REGULAR`, `HARD`. |
| `printedCopyCalibration` | `string` | No | `REGULAR` | Threshold for Printed Copy (`0.35` / `0.50` / `0.70`). Values: `SOFT`, `REGULAR`, `HARD`. |
| `portraitSubstitutionCalibration` | `string` | No | `REGULAR` | Threshold for Portrait Substitution (`0.35` / `0.50` / `0.70`). Values: `SOFT`, `REGULAR`, `HARD`. |
| `digitalManipulationCalibration` | `string` | No | `REGULAR` | Threshold for Digital Manipulation (`0.35` / `0.50` / `0.70`). Values: `SOFT`, `REGULAR`, `HARD`. |
| `ignoreDocumentCroppedValidation` | `boolean` | No | `false` | Suppress advisory `DOCUMENT_CROPPED` warnings. |
| `ignoreColourLessValidation` | `boolean` | No | `false` | Suppress advisory `COLORLESS_DOCUMENT` warnings. |
| `includeForensicReport` | `boolean` | No | `false` | Include a structured `forensicAnalysis` report (`summary`, `suspiciousRegions`, `visualIndicators`, `recommendation`) at no extra fee. Increases typical latency from `~1s` to `~6s`. |
| `saveImage` | `boolean` | No | `false` | Persist the submitted image in private storage (uploaded only on success, governed by Data Retention policy). |
| `documentValidationId` | `string` | No | — | Optional 24-hex `DocumentValidation` ID (owned by your tenant) to link this liveness check to. |

*At least one of the four `validate*` parameters must be `true`, otherwise the API returns `409 Conflict`.

### Example Request Body

```json
{
  "image": "<base64-or-allowlisted-https-url>",
  "validateScreenReplay": true,
  "validatePrintedCopy": true,
  "validatePortraitSubstitution": true,
  "validateDigitalManipulation": true,
  "screenReplayCalibration": "REGULAR",
  "printedCopyCalibration": "REGULAR",
  "portraitSubstitutionCalibration": "HARD",
  "digitalManipulationCalibration": "HARD",
  "includeForensicReport": true,
  "saveImage": false
}
```

### Sample Responses

#### 200 OK (Live)

Genuine physical ID card passing all 4 pipelines with AI forensic analysis.

```json
{
  "id": "DL9X2",
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": false,
    "imageUrl": null,
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "sreenReplayCalibration": "REGULAR",
    "printedCopyCalibration": "REGULAR",
    "portraitSubstitutionCalibration": "HARD",
    "digitalManipulationCalibration": "HARD",
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "aggregateWarnings": [],
    "chargesCount": 4,
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": {
      "summary": "Document exhibits natural physical card texture, consistent field typography, and an intact portrait region with no signs of screen replay or digital tampering.",
      "suspiciousRegions": [],
      "visualIndicators": [
        "Natural surface specular response",
        "Uniform typography and baseline alignment"
      ],
      "recommendation": "APPROVE"
    }
  },
  "signature": {
    "dateTime": "December 8, 2026 5:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 OK (Spoof)

Screen replay presentation attack detected with suspicious regions highlighted.

```json
{
  "id": "DL9X3",
  "data": {
    "_id": "69001b0d3440483cbaae2d69",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": false,
    "imageUrl": null,
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "screenReplayProbability": 0.085,
    "printedCopyProbability": 0.842,
    "portraitSubstitutionProbability": 0.911,
    "digitalManipulationProbability": 0.887,
    "isLive": false,
    "aggregatedScore": 0.085,
    "aggregateWarnings": [],
    "chargesCount": 4,
    "decisionConfidence": {
      "screenReplay": 0.962,
      "printedCopy": 0.891,
      "portraitSubstitution": 0.914,
      "digitalManipulation": 0.889,
      "overall": 0.889
    },
    "forensicAnalysis": {
      "summary": "Visible RGB moire interference and dark display bezel along the upper border indicate a photograph of an electronic screen rather than a physical ID card.",
      "suspiciousRegions": [
        {
          "region": "Upper border",
          "finding": "Visible LCD bezel and backlit glow",
          "severity": "HIGH"
        },
        {
          "region": "Card background",
          "finding": "Repeating diagonal subpixel moire grid",
          "severity": "HIGH"
        }
      ],
      "visualIndicators": [
        "LCD subpixel moire grid",
        "Monitor bezel visible at top edge"
      ],
      "recommendation": "REJECT"
    }
  },
  "signature": {
    "dateTime": "December 8, 2026 5:31 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 413 / 409 / 400

Validation or payload size error (never billed).

```json
{
  "code": "PayloadTooLarge",
  "message": "IMAGE_TOO_LARGE"
}
```

#### 503 Unavailable

Transient upstream unavailability or 25s deadline exceeded (never billed).

```json
{
  "code": "ServiceUnavailable",
  "message": "document_liveness_unavailable"
}
```

## Pricing & Reliability

- **Billing**: One price per document with all four pipelines (`$0.24` list, scaling down to `$0.04` on SmartEnterprise). Each enabled pipeline costs a quarter of it. `includeForensicReport: true` has no separate charge. See [Pricing & Reliability](/resources/document-liveness/capture-pricing-and-reliability).
- **Credits returned when the check can't run**: if Verifik can't query the main source (validation errors `4xx`, `503`, or the 25s timeout), the credits are returned, so the call costs `$0`. Once the check has been requested from the source, the credits are charged.

## Error Reference

| HTTP Status | `code` | Typical `message` | Meaning & Action | Billed? |
| :--- | :--- | :--- | :--- | :--- |
| `400` | `BadRequest` | `INVALID_IMAGE_FORMAT` / `invalid_image_url` / `image_fetch_failed` | Unsupported image bytes, non-allowlisted URL, or URL fetch exceeded 10s cap. | No |
| `401` | `Unauthorized` | `Authentication required` | Missing or invalid Bearer token. | No |
| `403` | `Forbidden` | `forbidden` | Token/staff lacks permission for Document Liveness. | No |
| `409` | `Conflict` | `At least one validation must be selected` / `insufficient_credits` | Enable at least one `validate*` flag, or top up account/team credits. | No |
| `413` | `PayloadTooLarge` | `IMAGE_TOO_LARGE` | Decoded image exceeds the `8 MB` limit. Resize/compress before sending. | No |
| `422` | `UnprocessableEntity` | `document_liveness_input_blocked` | Submitted image could not be processed due to safety/content restrictions. | No |
| `503` | `ServiceUnavailable` | `document_liveness_unavailable` | Transient upstream error or 25s deadline exceeded. Safe to retry with backoff. | No |

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/document-liveness
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `image` (Base64 / data URI / allowlisted Verifik HTTPS URL, max 8 MB) plus at least one of `validateScreenReplay`, `validatePrintedCopy`, `validatePortraitSubstitution`, `validateDigitalManipulation`.
- Optional calibration (`SOFT` | `REGULAR` | `HARD`, default `REGULAR`): `screenReplayCalibration`, `printedCopyCalibration`, `portraitSubstitutionCalibration`, `digitalManipulationCalibration`.
- Optional flags: `ignoreDocumentCroppedValidation`, `ignoreColourLessValidation`, `includeForensicReport`, `saveImage`, `documentValidationId`.
