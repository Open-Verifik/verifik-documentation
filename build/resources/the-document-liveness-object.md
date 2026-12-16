# The Document Liveness Object

> Complete field-by-field schema of the Document Liveness object returned by Verifik's Document Liveness API.
> Canonical docs: https://docs.verifik.co/resources/the-document-liveness-object/

The Document Liveness object represents the complete result of authenticity and tampering validations performed on an identity document image via [`POST /v2/document-liveness`](/resources/create-a-document-liveness). It includes per-pipeline liveness scores and calibrated probabilities (`1` = authentic physical document, `0` = presentation attack or tampering), calibration thresholds, advisory image-quality warnings, overall `isLive` verdict, `decisionConfidence`, `chargesCount`, and an optional AI `forensicAnalysis` report.

## Attributes

### Identifiers & storage

| Field | Type | Description |
| :--- | :--- | :--- |
| `_id` | `string` | Unique 24-character MongoDB ObjectId of the Document Liveness record. |
| `client` | `string \| object` | Owning client ID (or populated client object when requested via `populates[]=client`). |
| `appRegistration` | `string \| object` | Optional reference to an associated SmartEnroll `AppRegistration`. |
| `documentValidation` | `string` | Optional reference to a linked `DocumentValidation` record (set when `documentValidationId` is supplied). |
| `imageSaved` | `boolean` | `true` when `saveImage: true` was requested and allowed by the client's Data Retention policy. |
| `imageUrl` | `string \| null` | Time-limited presigned URL for the saved document image (when `imageSaved` is `true`); `null` otherwise. |

### Overall verdict & billing

| Field | Type | Description |
| :--- | :--- | :--- |
| `isLive` | `boolean` | Overall authenticity verdict. `true` **only** when every enabled pipeline meets or exceeds its configured calibration threshold. |
| `aggregatedScore` | `number` | Minimum liveness probability across all enabled pipelines (`0`–`1`, rounded to 4 decimals). |
| `chargesCount` | `number` | Count of enabled detection pipelines billed for this check (`1`–`4`). Present on `POST` responses. |
| `aggregateWarnings` | `string[]` | Deduplicated advisory warnings across the check: `DOCUMENT_CROPPED`, `COLORLESS_DOCUMENT`, and/or `FORENSIC_REPORT_UNAVAILABLE`. |

### Per-pipeline configuration & scores

| Field | Type | Description |
| :--- | :--- | :--- |
| `validateScreenReplay` | `boolean` | Whether screen replay detection was enabled. |
| `validatePrintedCopy` | `boolean` | Whether printed copy detection was enabled. |
| `validatePortraitSubstitution` | `boolean` | Whether portrait substitution detection was enabled. |
| `validateDigitalManipulation` | `boolean` | Whether digital manipulation detection was enabled. |
| `sreenReplayCalibration` | `string` | Calibration applied to Screen Replay (`SOFT`, `REGULAR`, `HARD`). Stored under the legacy schema key; `POST` accepts canonical `screenReplayCalibration` as well as `sreenReplayCalibration`. |
| `printedCopyCalibration` | `string` | Calibration applied to Printed Copy (`SOFT`, `REGULAR`, `HARD`). |
| `portraitSubstitutionCalibration` | `string` | Calibration applied to Portrait Substitution (`SOFT`, `REGULAR`, `HARD`). |
| `digitalManipulationCalibration` | `string` | Calibration applied to Digital Manipulation (`SOFT`, `REGULAR`, `HARD`). |
| `ignoreDocumentCroppedValidation` | `boolean` | Whether `DOCUMENT_CROPPED` warnings were suppressed. |
| `ignoreColourLessValidation` | `boolean` | Whether `COLORLESS_DOCUMENT` warnings were suppressed. |
| `screenReplayScore` / `screenReplayProbability` | `number` | Liveness score/probability (`0`–`1`) for Screen Replay when enabled. Canonical `screenReplayScore` is exposed alongside the legacy `sreenReplayScore` alias for backwards compatibility. |
| `printedCopyScore` / `printedCopyProbability` | `number` | Liveness score/probability (`0`–`1`) for Printed Copy when enabled. |
| `portraitSubstitutionScore` / `portraitSubstitutionProbability` | `number` | Liveness score/probability (`0`–`1`) for Portrait Substitution when enabled. |
| `digitalManipulationScore` / `digitalManipulationProbability` | `number` | Liveness score/probability (`0`–`1`) for Digital Manipulation when enabled. |
| `*Warnings` | `string[]` | Per-pipeline warning arrays (`screenReplayWarnings`, `printedCopyWarnings`, `portraitSubstitutionWarnings`, `digitalManipulationWarnings`). |
| `*Errors` | `string[]` | Per-pipeline error arrays (`screenReplayErrors`, `printedCopyErrors`, `portraitSubstitutionErrors`, `digitalManipulationErrors`). |

### Confidence, forensic analysis & raw breakdown

| Field | Type | Description |
| :--- | :--- | :--- |
| `decisionConfidence` | `object` | Calibrated confidence (`0`–`1`) for each enabled pipeline (`screenReplay`, `printedCopy`, `portraitSubstitution`, `digitalManipulation`) plus `overall` (minimum confidence). |
| `forensicAnalysis` | `object \| null` | Present when `includeForensicReport: true`: `{ summary, suspiciousRegions: [{ region, finding, severity }], visualIndicators: string[], recommendation: "APPROVE" \| "REVIEW" \| "REJECT" }`. Set to `null` if not requested or if soft-failed (`FORENSIC_REPORT_UNAVAILABLE`). |
| `rawResponse` | `object` | Normalized per-pipeline breakdown returned on `POST` responses: `pipeline_results[]` (with versioned `pipeline_name` values: `screen-replay_2024-09`, `printed-copy_2024-09`, `portrait-substitution_2024-09`, `digital-manipulation_2025-02`, plus `liveness_score`, `liveness_probability`, `fraud_probability`, `confidence`, `calibration`, `threshold`, `is_live`, `image_quality_warnings`, `status`), `charges_count`, `aggregate_liveness_probability`, `aggregate_is_live`, `aggregate_image_quality_warnings`, and `sandbox: true` in Sandbox Mode. |
| `createdAt` / `updatedAt` | `string` | ISO 8601 timestamps. |

## Example object

```json
{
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
  "portraitSubstitutionCalibration": "REGULAR",
  "digitalManipulationCalibration": "REGULAR",
  "ignoreDocumentCroppedValidation": false,
  "ignoreColourLessValidation": false,
  "screenReplayScore": 0.9412,
  "screenReplayProbability": 0.9412,
  "screenReplayWarnings": [],
  "screenReplayErrors": [],
  "printedCopyScore": 0.7764,
  "printedCopyProbability": 0.7764,
  "printedCopyWarnings": [],
  "printedCopyErrors": [],
  "portraitSubstitutionScore": 0.9688,
  "portraitSubstitutionProbability": 0.9688,
  "portraitSubstitutionWarnings": [],
  "portraitSubstitutionErrors": [],
  "digitalManipulationScore": 0.9521,
  "digitalManipulationProbability": 0.9521,
  "digitalManipulationWarnings": [],
  "digitalManipulationErrors": [],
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
    "summary": "Document shows natural physical surface texture and intact portrait edges with no screen moire or digital splice artifacts.",
    "suspiciousRegions": [],
    "visualIndicators": [
      "Consistent typography and baseline alignment",
      "Natural polycarbonate specular response"
    ],
    "recommendation": "APPROVE"
  },
  "rawResponse": {
    "pipeline_results": [
      {
        "pipeline_name": "screen-replay_2024-09",
        "liveness_score": 0.9412,
        "liveness_probability": "0.9412",
        "fraud_probability": "0.0588",
        "confidence": 0.9412,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "printed-copy_2024-09",
        "liveness_score": 0.7764,
        "liveness_probability": "0.7764",
        "fraud_probability": "0.2236",
        "confidence": 0.8841,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "portrait-substitution_2024-09",
        "liveness_score": 0.9688,
        "liveness_probability": "0.9688",
        "fraud_probability": "0.0312",
        "confidence": 0.9688,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "digital-manipulation_2025-02",
        "liveness_score": 0.9521,
        "liveness_probability": "0.9521",
        "fraud_probability": "0.0479",
        "confidence": 0.9521,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      }
    ],
    "charges_count": 4,
    "aggregate_liveness_probability": "0.7764",
    "aggregate_is_live": true,
    "aggregate_image_quality_warnings": []
  },
  "createdAt": "2026-12-08T17:30:00.000Z",
  "updatedAt": "2026-12-08T17:30:00.000Z"
}
```
