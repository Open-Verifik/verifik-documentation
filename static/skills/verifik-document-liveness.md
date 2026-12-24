---
name: verifik-document-liveness
description: Run real-time document anti-spoofing (Screen Replay, Printed Copy, Portrait Substitution, Digital Manipulation) and AI forensic analysis via POST /v2/document-liveness.
docs: https://docs.verifik.co/resources/create-a-document-liveness.md
---

# Verifik Document Liveness Skill

Use this skill when detecting fraudulent, replayed, photocopied, portrait-swapped, or digitally edited identity documents before OCR or registry checks.

## Endpoint

`POST https://api.verifik.co/v2/document-liveness`

Headers:
- `Authorization: Bearer <VERIFIK_TOKEN>`
- `Content-Type: application/json`

## Request Body Parameters

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `image` | `string` | required | Raw Base64, `data:image/...;base64,...` URI, or allowlisted Verifik HTTPS URL (`cdn.verifik.co`, `storage.verifik.co`). Max 8 MB (`JPEG`, `PNG`, `WebP`, `HEIC`). |
| `validateScreenReplay` | `boolean` | `false` | Detect photos of phone/monitor/tablet screens. |
| `validatePrintedCopy` | `boolean` | `false` | Detect photocopies and printed reproductions. |
| `validatePortraitSubstitution` | `boolean` | `false` | Detect pasted or digitally swapped face portraits. |
| `validateDigitalManipulation` | `boolean` | `false` | Detect tampered text fields, cloned backgrounds, or synthetic IDs. |
| `screenReplayCalibration` | `"SOFT" \| "REGULAR" \| "HARD"` | `"REGULAR"` | Threshold: `SOFT >= 0.35`, `REGULAR >= 0.50`, `HARD >= 0.70`. |
| `printedCopyCalibration` | `"SOFT" \| "REGULAR" \| "HARD"` | `"REGULAR"` | Threshold for printed copy detection. |
| `portraitSubstitutionCalibration` | `"SOFT" \| "REGULAR" \| "HARD"` | `"REGULAR"` | Threshold for portrait substitution detection. |
| `digitalManipulationCalibration` | `"SOFT" \| "REGULAR" \| "HARD"` | `"REGULAR"` | Threshold for digital manipulation detection. |
| `includeForensicReport` | `boolean` | `false` | Adds structured AI `forensicAnalysis` (`summary`, `suspiciousRegions`, `visualIndicators`, `recommendation`) with no separate charge (~1s -> ~6s latency). |
| `saveImage` | `boolean` | `false` | Persist submitted image in private storage (governed by Data Retention policy). |

**Important:** At least one `validate*` boolean must be `true`, or the API returns `409 Conflict`.

## Document Liveness CRUD (Immutable Forensic Records)

Document Liveness records are immutable audit proofs (no `PUT` endpoint in backend):

| Operation | Method & Path | Doc Mirror |
| :--- | :--- | :--- |
| Create Validation | `POST /v2/document-liveness` | `https://docs.verifik.co/resources/create-a-document-liveness.md` |
| Retrieve Validation | `GET /v2/document-liveness/{id}` | `https://docs.verifik.co/resources/retrieve-a-document-liveness.md` |
| List All Validations | `GET /v2/document-liveness` | `https://docs.verifik.co/resources/list-all-document-liveness.md` |
| Delete Validation | `DELETE /v2/document-liveness/{id}` | `https://docs.verifik.co/resources/delete-a-document-liveness.md` |

## Billing & Reliability Guarantees

- One price per document with all four pipelines; each enabled pipeline costs a quarter of it. `includeForensicReport: true` has no separate charge.
- **Credits returned when the source can't be reached:** if Verifik can't query the main source (`4xx`, `503`, the 25s timeout), the credits are returned, so the call costs $0. Once the check is requested, the credits are charged.
- Set HTTP client timeouts to at least `30_000 ms` when `includeForensicReport: true`.

## Reference Docs (Markdown Mirrors)

- Biometrics, HumanID, Document Liveness & OCR Hub: `https://docs.verifik.co/biometrics.md`
- Document Liveness Overview: `https://docs.verifik.co/resources/document-liveness.md`
- Document Liveness Endpoint: `https://docs.verifik.co/resources/create-a-document-liveness.md`
- Scoring & Forensics: `https://docs.verifik.co/resources/document-liveness/scoring-and-forensics.md`
