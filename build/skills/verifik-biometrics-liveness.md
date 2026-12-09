---
name: verifik-biometrics-liveness
description: Master Verifik's 3-layer anti-fraud stack — HumanID ZK face proofs & iBeta Level 2 Face Biometrics (with Persons, Collections & Biometric Validations CRUD), Document Liveness CRUD, and SmartScan OCR & Document Validations CRUD.
docs: https://docs.verifik.co/biometrics.md
---

# Verifik Biometrics, HumanID, Document Liveness & OCR Skill

Use this skill when building Verifik's full 3-layer identity anti-fraud pipeline (**HumanID & Face Biometrics → Document Liveness → Document Scanning & OCR**) or managing Persons, Collections, Biometric Validations, Document Liveness records, and Document Validations.

Hub Overview: `https://docs.verifik.co/biometrics.md`

## Layer 1 — HumanID & Face Biometrics (`https://api.verifik.co`)

### HumanID (Zero-Knowledge Face Proofs)
| Operation | Method & Path | Doc Mirror |
| :--- | :--- | :--- |
| Encrypt ZK Face Proof | `POST /v2/human-id/encrypt` | `https://docs.verifik.co/biometrics/humanID-encrypt.md` |
| Encrypt QR Code Proof | `POST /v2/human-id/encrypt-qr-code` | `https://docs.verifik.co/biometrics/humanID-encrypt-qr-code.md` |
| Decrypt ZK Face Proof | `POST /v2/human-id/decrypt` | `https://docs.verifik.co/biometrics/humanID-decrypt.md` |
| Preview ZK Face Proof | `POST /v2/human-id/preview` | `https://docs.verifik.co/biometrics/humanID-preview.md` |

### Face Recognition (iBeta Level 2)
| Capability | Method & Path | Key Body Fields |
| :--- | :--- | :--- |
| Passive Face Liveness | `POST /v2/face-recognition/liveness` | `image` (base64 or `https://`), `os` (`DESKTOP` \| `IOS` \| `ANDROID`), `liveness_min_score` |
| Liveness Score | `POST /v2/face-recognition/liveness-score` | `image`, `os` |
| 1:1 Face Compare | `POST /v2/face-recognition/compare` | `probe` (`string[]`), `gallery` (`string[]`), `search_mode` (`FAST` \| `ACCURATE`), `compare_min_score` |
| Compare Live | `POST /v2/face-recognition/compare-live` | `probe`, `gallery`, `os` |
| Combined Compare + Liveness | `POST /v2/face-recognition/compare-with-liveness` | `probe`, `gallery` (`string[]`), `search_mode`, `liveness_min_score`, `compare_min_score` |
| 1:N Face Search | `POST /v2/face-recognition/search` | `images` (`string[]`), `collection_id`, `min_score`, `search_mode`, `max_results` |
| Search Live Face | `POST /v2/face-recognition/search-live-face` | `image`, `os`, `collection_id`, `liveness_min_score`, `min_score` |
| Search Active User | `POST /v2/face-recognition/search-active-user` | `image`, `collection_id` |
| Search Face Crops | `POST /v2/face-recognition/search/crops` | `image`, `collection_id` |
| Verify Face | `POST /v2/face-recognition/verify` | `image`, `person_id` |
| Face Validation | `POST /v2/face-recognition/face-validation` | `image` |

### Persons CRUD (`/v2/face-recognition/persons`)
- `POST /v2/face-recognition/persons` — Create a Person (`https://docs.verifik.co/resources/create-a-person.md`)
- `POST /v2/face-recognition/persons/search-live-face` — Create a Person with Liveness (`https://docs.verifik.co/resources/create-a-person-with-liveness.md`)
- `GET /v2/face-recognition/persons` — List All Persons (`https://docs.verifik.co/resources/list-all-persons.md`)
- `GET /v2/face-recognition/persons/lookup` — Lookup a Person (`https://docs.verifik.co/resources/lookup-a-person.md`)
- `GET /v2/face-recognition/persons/{id}` — Retrieve a Person (`https://docs.verifik.co/resources/retrieve-a-person.md`)
- `PUT /v2/face-recognition/persons/{id}` — Update a Person (`https://docs.verifik.co/resources/persons/update-a-person.md`)
- `DELETE /v2/face-recognition/persons/{id}` — Delete a Person (destructive; requires `confirm: true` in MCP) (`https://docs.verifik.co/resources/persons/delete-a-person.md`)

### Collections CRUD (`/v2/face-recognition/collections`)
- `POST /v2/face-recognition/collections` — Create a Collection (`https://docs.verifik.co/resources/create-a-collection.md`)
- `GET /v2/face-recognition/collections` — List All Collections (`https://docs.verifik.co/resources/list-all-collections.md`)
- `GET /v2/face-recognition/collections/{id}` — Retrieve a Collection (`https://docs.verifik.co/resources/retrieve-a-collection.md`)
- `PUT /v2/face-recognition/collections/{id}` — Update a Collection (`https://docs.verifik.co/resources/update-a-collection.md`)
- `DELETE /v2/face-recognition/collections/{id}` — Delete a Collection (`https://docs.verifik.co/resources/delete-a-collection.md`)

### Biometric Validations CRUD (`/v2/biometric-validations`)
- `POST /v2/biometric-validations` — Create (`https://docs.verifik.co/resources/create-a-biometric-validation.md`)
- `GET /v2/biometric-validations` — List All (`https://docs.verifik.co/resources/list-all-biometric-validations.md`)
- `GET /v2/biometric-validations/{id}` — Retrieve (`https://docs.verifik.co/resources/retrieve-a-biometric-validation.md`)
- `PUT /v2/biometric-validations/{id}` — Update (`https://docs.verifik.co/resources/update-a-biometric-validation.md`)
- `DELETE /v2/biometric-validations/{id}` — Delete (`https://docs.verifik.co/resources/delete-a-biometric-validation.md`)

## Layer 2 — Document Liveness CRUD (`/v2/document-liveness`)

Immutable forensic anti-spoofing records (`POST`, `GET`, `GET ALL`, `DELETE` — no `PUT`):
- `POST /v2/document-liveness` — Create validation (`validateScreenReplay`, `validatePrintedCopy`, `validatePortraitSubstitution`, `validateDigitalManipulation`, `includeForensicReport`)
- `GET /v2/document-liveness` — List All validations
- `GET /v2/document-liveness/{id}` — Retrieve validation
- `DELETE /v2/document-liveness/{id}` — Delete validation

## Layer 3 — Document Scanning & OCR (SmartScan)

### OCR Engines & Prompt Templates CRUD
- `POST /v3/ocr/scan-studio` — Structured ID & document OCR (`https://docs.verifik.co/ocr-engines/scan-studio.md`)
- `POST /v2/ocr/scan-agent` — Canonical Scan Agent AI document extraction (`https://docs.verifik.co/ocr-engines/scan-agent.md`)
- `POST /v2/ocr/scan-prompt` — Prompt-based extraction (`https://docs.verifik.co/ocr-engines/scan-prompt.md`)
- `POST /v2/ocr/scan-prompt/template` — Create template (`https://docs.verifik.co/ocr-engines/scan-prompt/create-a-scan-prompt-template.md`)
- `GET /v2/ocr/scan-prompt/templates` — List templates (`https://docs.verifik.co/ocr-engines/scan-prompt/list-of-scan-prompt-templates.md`)
- `PUT /v2/ocr/scan-prompt/template/{id}` — Update template (`https://docs.verifik.co/ocr-engines/scan-prompt/update-a-scan-prompt-template.md`)
- `DELETE /v2/ocr/scan-prompt/template/{id}` — Delete template (`https://docs.verifik.co/ocr-engines/scan-prompt/delete-a-scan-prompt-template.md`)

### Document Validations CRUD (`/v2/document-validations`)
- `POST /v2/document-validations` — Create (`https://docs.verifik.co/resources/create-a-document-validation.md`)
- `POST /v2/document-validations/app-registration` — Create for App Registration (`https://docs.verifik.co/resources/document-validations/create-an-app-registration-document-validation.md`)
- `GET /v2/document-validations` — List All (`https://docs.verifik.co/resources/list-all-document-validations.md`)
- `GET /v2/document-validations/{id}` — Retrieve (`https://docs.verifik.co/resources/retrieve-a-document-validation.md`)
- `PUT /v2/document-validations/{id}` — Update (`https://docs.verifik.co/resources/update-a-document-validation.md`)
- `PUT /v2/document-validations/{id}/validate` — Validate document/name (`https://docs.verifik.co/resources/create-a-name-validation.md`)
- `DELETE /v2/document-validations/{id}` — Delete (`https://docs.verifik.co/resources/delete-a-document-validation.md`)

## Best Practices

1. Run **OCR (`POST /v3/ocr/scan-studio`) + Document Liveness (`POST /v2/document-liveness`)** before calling national registries so spoofed IDs are rejected immediately.
2. Prefer `POST /v2/face-recognition/compare-with-liveness` in KYC flows so selfie liveness and ID portrait matching happen atomically in one call.
3. Image URLs must be `https://` (no `http://` or private/localhost IPs). Never log Base64 face/document images or biometric templates.
4. For privacy-preserving proof-of-humanity without storing raw biometrics, use **HumanID** (`https://docs.verifik.co/biometrics/humanauthn.md`).
