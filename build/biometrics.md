# Biometrics, HumanID, Document Liveness & OCR

> End-to-end identity anti-fraud stack combining Zero-Knowledge HumanID, iBeta Level 2 Face Biometrics, Document Liveness anti-spoofing, and SmartScan OCR with full CRUD APIs.

> Canonical docs: https://docs.verifik.co/biometrics/
const palettes = {
    GET: { accent: "#10b981", bg: "rgba(16, 185, 129, 0.14)", border: "rgba(16, 185, 129, 0.34)" },
    POST: { accent: "#3b82f6", bg: "rgba(59, 130, 246, 0.14)", border: "rgba(59, 130, 246, 0.34)" },
    PUT: { accent: "#f59e0b", bg: "rgba(245, 158, 11, 0.14)", border: "rgba(245, 158, 11, 0.36)" },
    DELETE: { accent: "#ef4444", bg: "rgba(239, 68, 68, 0.14)", border: "rgba(239, 68, 68, 0.34)" },
    GUIDE: { accent: "#8b5cf6", bg: "rgba(139, 92, 246, 0.14)", border: "rgba(139, 92, 246, 0.34)" },
    OBJECT: { accent: "#64748b", bg: "rgba(100, 116, 139, 0.14)", border: "rgba(100, 116, 139, 0.32)" },
  };
  const p = palettes[kind] || palettes.GET;
  return (

      {kind}

  );
};

## Base URL & Auth
- Base URL: https://api.verifik.co
- Headers: Authorization: Bearer , Content-Type: application/json
- Never expose VERIFIK_TOKEN in frontend/mobile code.

## Recommended 3-Layer Verification Pipeline

### Layer 1: HumanID & Face Biometrics
- Passive iBeta Level 2 Face Liveness: POST /v2/face-recognition/liveness
  Body: { os: "DESKTOP"|"IOS"|"ANDROID", image, liveness_min_score: 0.6 }
- Combined Face Liveness + 1:1 ID Portrait Match: POST /v2/face-recognition/compare-with-liveness
  Body: { probe, gallery: [idPortraitBase64], search_mode: "ACCURATE", liveness_min_score: 0.6, compare_min_score: 0.75 }
- 1:N Deduplication Search: POST /v2/face-recognition/search (or /search-live-face)
- Zero-Knowledge HumanID / HumanAuthn (no stored biometric templates):
  - POST /v2/human-id/encrypt | POST /v2/human-id/encrypt-qr-code
  - POST /v2/human-id/decrypt | POST /v2/human-id/preview
- Resource CRUD:
  - Persons: POST/GET /v2/face-recognition/persons, GET/PUT/DELETE /v2/face-recognition/persons/{id}, GET /v2/face-recognition/persons/lookup
  - Collections: POST/GET /v2/face-recognition/collections, GET/PUT/DELETE /v2/face-recognition/collections/{id}
  - Biometric Validations: POST/GET /v2/biometric-validations, GET/PUT/DELETE /v2/biometric-validations/{id}

### Layer 2: Document Liveness (Anti-Spoofing)
- Create validation: POST /v2/document-liveness
  Body: {
    image: "<base64-or-allowlisted-https-url>",
    validateScreenReplay: true,
    validatePrintedCopy: true,
    validatePortraitSubstitution: true,
    validateDigitalManipulation: true,
    screenReplayCalibration: "REGULAR",
    printedCopyCalibration: "REGULAR",
    portraitSubstitutionCalibration: "HARD",
    digitalManipulationCalibration: "HARD",
    includeForensicReport: true
  }
- Calibration thresholds: SOFT >= 0.35, REGULAR >= 0.50, HARD >= 0.70.
- includeForensicReport adds structured AI forensicAnalysis with no separate charge (~6s vs ~1s).
- If Verifik can't query the main source (4xx, 503, timeout), the credits are returned ($0); once the check is requested, the credits are charged.
- Immutable forensic CRUD: POST /v2/document-liveness, GET /v2/document-liveness/{id}, GET /v2/document-liveness, DELETE /v2/document-liveness/{id}.

### Layer 3: Document Scanning & OCR (SmartScan)
- Scan Studio v3 (recommended trained OCR): POST /v3/ocr/scan-studio
- Scan Agent (flow-trained OCR + optional Colombian PDF417 barcode anti-fraud): POST /v2/ocr/scan-agent
- Scan Prompt (flexible schema extraction): POST /v2/ocr/scan-prompt (+ CRUD /v2/ocr/scan-prompt/template)
- Document Validations CRUD: POST/GET /v2/document-validations, POST /v2/document-validations/app-registration, GET/PUT/DELETE /v2/document-validations/{id}, PUT /v2/document-validations/{id}/validate

## Safety & Discovery
- Inspect schemas & credit costs first via Verifik MCP (verifik_list_catalog -> verifik_get_feature at https://mcp.verifik.co/mcp) or read https://docs.verifik.co/skills/verifik-biometrics-liveness.md.
- Require explicit human approval before executing any credit-consuming call.`;

# Biometrics, HumanID, Document Liveness & OCR

Stop presentation attacks, deepfakes, screen replays, swapped portraits, and synthetic IDs with one cohesive verification stack—combining **Zero-Knowledge HumanID & iBeta Level 2 Face Biometrics**, **4-pipeline Document Liveness**, and **SmartScan OCR** with complete CRUD lifecycle APIs.

    - [HumanID & Face Biometrics](/biometrics/humanauthn/): Zero-knowledge HumanAuthn face proofs (zero stored templates), iBeta Level 2 passive face liveness, 1:1 comparison, 1:N deduplication, plus Persons, Collections & Biometric Validations CRUD.

    - [Document Liveness](/resources/document-liveness/): Detect screen replays, printed photocopies, portrait substitutions, and digital edits with SOFT/REGULAR/HARD calibration, optional AI forensic reports, and credits returned when the source can't be reached.

    - [Document Scanning & OCR](/ocr-engines/scan-studio/): Extract normalized identity fields, MRZ, and Colombian PDF417 anti-fraud barcodes via Scan Studio v3, Scan Agent, and Scan Prompt—backed by full Document Validations CRUD.

---

## Why Teams Combine All Three Layers

Fraud rings rarely rely on a single vector. Running OCR, Document Liveness, and Face Biometrics together closes every gap from capture to ongoing authentication:

| Defense Layer | Attack Vectors Blocked | Key Guarantees |
| :--- | :--- | :--- |
| **1. HumanID & Face Biometrics** | Selfie spoofs, printed masks, video replays, impostors, multi-account farming, and biometric database breaches | **iBeta Level 2** single-frame passive PAD (`ISO 30107 L1/L2`), 1:1 & 1:N matching, and **zero-knowledge HumanID** with zero central biometric template storage |
| **2. Document Liveness** | Photographs of phone/monitor screens, color photocopies, physically pasted or Photoshopped portraits, edited text fields | Independent `SOFT` (`0.35`) / `REGULAR` (`0.50`) / `HARD` (`0.70`) thresholds, an optional **AI forensic report** (no separate charge), and **credits returned** when the source can't be reached (`4xx`/`503`/timeout) |
| **3. Document Scanning & OCR** | Manual typo friction, doctored front text mismatched against rear barcodes, unnormalized dates & document types | Fine-tuned **Scan Studio v3**, **Scan Agent** with PDF417 barcode cross-check, flexible **Scan Prompt** templates, and full `DocumentValidation` audit records |

### End-to-End Anti-Fraud Pipeline

```mermaid
flowchart LR
  A["1. Capture: ID Front/Back + Live Selfie"] --> B["2. SmartScan OCR: Scan Studio v3 / Scan Agent"]
  B --> C["3. Document Liveness: 4 PAD Pipelines + AI Forensics"]
  C --> D["4. Face Biometrics: iBeta L2 PAD + 1:1 / 1:N Match"]
  D --> E["5. HumanID / Verified Identity"]
```

---

## Layer 1 — HumanID & Face Biometrics

### HumanID / HumanAuthn (Zero-Knowledge Face Proofs)

Authenticate humans directly from live biometric presence without storing raw biometric templates or feature vectors centrally.

| Method | Endpoint / Guide | Resource |
| :--- | :--- | :--- |
|  | Overview & WebAuthn comparison | [HumanAuthn Overview](/biometrics/humanauthn/) |
|  | Architecture comparison | [HumanAuthn vs UR Codes](/biometrics/humanauthn-vs-ur-codes/) |
|  | `POST /v2/human-id/encrypt` | [Encrypt HumanID Proof](/biometrics/humanID-encrypt/) |
|  | `POST /v2/human-id/encrypt-qr-code` | [Encrypt HumanID QR Code](/biometrics/humanID-encrypt-qr-code/) |
|  | `POST /v2/human-id/decrypt` | [Decrypt & Verify HumanID Proof](/biometrics/humanID-decrypt/) |
|  | `POST /v2/human-id/preview` | [Preview HumanID Metadata](/biometrics/humanID-preview/) |

### Face Liveness, 1:1 Compare & 1:N Search

Single-image **iBeta Level 2** liveness detection, portrait-to-selfie matching, and collection-wide deduplication.

| Method | Endpoint / Guide | Resource |
| :--- | :--- | :--- |
|  | Capture quality rules & rejection codes | [Face Image Requirements](/biometrics/face-image-requirements/) |
|  | `POST /v2/face-recognition/liveness` | [Face Liveness Detection](/biometrics/liveness/) |
|  | `POST /v2/face-recognition/liveness-score` | [Face Liveness Score](/biometrics/liveness-score/) |
|  | `POST /v2/face-recognition/compare` | [Compare Faces (1:1)](/biometrics/compare/) |
|  | `POST /v2/face-recognition/compare-live` | [Compare Live Face](/biometrics/compare-live/) |
|  | `POST /v2/face-recognition/compare-with-liveness` | [Compare with Liveness](/biometrics/compare-with-liveness/) |
|  | `POST /v2/face-recognition/search` | [Search Faces (1:N)](/biometrics/search/) |
|  | `POST /v2/face-recognition/search-live-face` | [Search Live Face (1:N + PAD)](/biometrics/search-live-face/) |
|  | `POST /v2/face-recognition/search-active-user` | [Search Active User](/biometrics/search-active-user/) |
|  | `POST /v2/face-recognition/search/crops` | [Search Face Crops](/biometrics/search-crops/) |
|  | `POST /v2/face-recognition/verify` | [Verify Face](/biometrics/verify-face/) |
|  | `POST /v2/face-recognition/face-validation` | [Face Validation](/biometrics/face-validation/) |

### Persons CRUD

Enroll, lookup, deduplicate, update, and remove enrolled biometric identities.

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | Resource overview | [Persons Overview](/resources/persons/) |
|  | Schema reference | [The Person Object](/resources/the-person-object/) |
|  | `POST /v2/face-recognition/persons` | [Create a Person](/resources/create-a-person/) |
|  | `POST /v2/face-recognition/persons/search-live-face` | [Create a Person with Liveness](/resources/create-a-person-with-liveness/) |
|  | `GET /v2/face-recognition/persons/{id}` | [Retrieve a Person](/resources/retrieve-a-person/) |
|  | `GET /v2/face-recognition/persons` | [List All Persons](/resources/list-all-persons/) |
|  | `GET /v2/face-recognition/persons/lookup` | [Lookup a Person](/resources/lookup-a-person/) |
|  | `PUT /v2/face-recognition/persons/{id}` | [Update a Person](/resources/persons/update-a-person/) |
|  | `DELETE /v2/face-recognition/persons/{id}` | [Delete a Person](/resources/persons/delete-a-person/) |

### Collections CRUD

Segment enrolled `Person` profiles by tenant, country, or risk tier for fast 1:N searches.

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | Schema reference | [The Collection Object](/resources/the-collection-object/) |
|  | `POST /v2/face-recognition/collections` | [Create a Collection](/resources/create-a-collection/) |
|  | `GET /v2/face-recognition/collections/{id}` | [Retrieve a Collection](/resources/retrieve-a-collection/) |
|  | `GET /v2/face-recognition/collections` | [List All Collections](/resources/list-all-collections/) |
|  | `PUT /v2/face-recognition/collections/{id}` | [Update a Collection](/resources/update-a-collection/) |
|  | `DELETE /v2/face-recognition/collections/{id}` | [Delete a Collection](/resources/delete-a-collection/) |

### Biometric Validations CRUD

Persist and manage audit-ready biometric verification sessions across SmartEnroll and standalone API calls.

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | Resource overview | [Biometric Validations Overview](/resources/biometric-validations/) |
|  | Schema reference | [The Biometric Validation Object](/resources/the-biometric-validation-object/) |
|  | `POST /v2/biometric-validations` | [Create a Biometric Validation](/resources/create-a-biometric-validation/) |
|  | `GET /v2/biometric-validations/{id}` | [Retrieve a Biometric Validation](/resources/retrieve-a-biometric-validation/) |
|  | `GET /v2/biometric-validations` | [List All Biometric Validations](/resources/list-all-biometric-validations/) |
|  | `PUT /v2/biometric-validations/{id}` | [Update a Biometric Validation](/resources/update-a-biometric-validation/) |
|  | `DELETE /v2/biometric-validations/{id}` | [Delete a Biometric Validation](/resources/delete-a-biometric-validation/) |

---

## Layer 2 — Document Liveness (Anti-Spoofing)

Verify that a submitted ID photo was captured from a **genuine physical document**—not a phone/monitor screen replay, color photocopy, swapped portrait, or digitally edited template. Forensic records are immutable (`POST`, `GET`, `GET ALL`, `DELETE` — no `PUT`).

| Method | Endpoint / Guide | Resource |
| :--- | :--- | :--- |
|  | Product overview & capabilities | [Document Liveness Overview](/resources/document-liveness/) |
|  | `SOFT` / `REGULAR` / `HARD` thresholds & AI forensics | [Scoring & Forensics](/resources/document-liveness/scoring-and-forensics/) |
|  | Per-pipeline pricing, forensic report & when credits are returned | [Capture, Pricing & Reliability](/resources/document-liveness/capture-pricing-and-reliability/) |
|  | Schema reference | [The Document Liveness Object](/resources/the-document-liveness-object/) |
|  | `POST /v2/document-liveness` | [Create a Document Liveness Validation](/resources/create-a-document-liveness/) |
|  | `GET /v2/document-liveness/{id}` | [Retrieve a Document Liveness Validation](/resources/retrieve-a-document-liveness/) |
|  | `GET /v2/document-liveness` | [List All Document Liveness Validations](/resources/list-all-document-liveness/) |
|  | `DELETE /v2/document-liveness/{id}` | [Delete a Document Liveness Validation](/resources/delete-a-document-liveness/) |

---

## Layer 3 — Document Scanning & OCR (SmartScan)

### OCR Engines

Choose **Scan Studio v3** for high-accuracy trained identity models, **Scan Agent** for project-flow OCR with optional Colombian PDF417 barcode anti-fraud cross-checking, or **Scan Prompt** for custom prompt-driven document templates.

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | `POST /v3/ocr/scan-studio` | [Scan Studio (OCR v3)](/ocr-engines/scan-studio/) |
|  | `POST /v2/ocr/scan-agent` | [Scan Agent](/ocr-engines/scan-agent/) |
|  | `POST /v2/ocr/scan-prompt` | [Scan Prompt](/ocr-engines/scan-prompt/) |
|  | `POST /v2/ocr/scan-prompt/template` | [Create a Scan Prompt Template](/ocr-engines/scan-prompt/create-a-scan-prompt-template/) |
|  | `GET /v2/ocr/scan-prompt/templates` | [List Scan Prompt Templates](/ocr-engines/scan-prompt/list-of-scan-prompt-templates/) |
|  | `PUT /v2/ocr/scan-prompt/template/{id}` | [Update a Scan Prompt Template](/ocr-engines/scan-prompt/update-a-scan-prompt-template/) |
|  | `DELETE /v2/ocr/scan-prompt/template/{id}` | [Delete a Scan Prompt Template](/ocr-engines/scan-prompt/delete-a-scan-prompt-template/) |

### Document Validations CRUD

Store, update, cross-validate extracted names/fields, and clean up document validation records.

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | Resource overview | [Document Validations Overview](/resources/document-validations/) |
|  | Schema reference | [The Document Validation Object](/resources/the-document-validation-object/) |
|  | `POST /v2/document-validations` | [Create a Document Validation](/resources/create-a-document-validation/) |
|  | `POST /v2/document-validations/app-registration` | [Create an App Registration Document Validation](/resources/document-validations/create-an-app-registration-document-validation/) |
|  | `GET /v2/document-validations/{id}` | [Retrieve a Document Validation](/resources/retrieve-a-document-validation/) |
|  | `GET /v2/document-validations` | [List All Document Validations](/resources/list-all-document-validations/) |
|  | `PUT /v2/document-validations/{id}` | [Update a Document Validation](/resources/update-a-document-validation/) |
|  | `PUT /v2/document-validations/{id}/validate` | [Validate Document Name & Registry](/resources/create-a-name-validation/) |
|  | `DELETE /v2/document-validations/{id}` | [Delete a Document Validation](/resources/delete-a-document-validation/) |

---

## Agent-Ready Quickstart & Interactive Lab

Copy the tailored prompt below straight into **Cursor**, **Claude Code**, **VS Code Copilot**, or **Codex** to scaffold the 3-layer Biometrics + Document Liveness + OCR pipeline safely with zero invented routes:

    - [Document Liveness Calibration Lab](/demos/): Toggle all 4 anti-spoofing pipelines, adjust SOFT/REGULAR/HARD thresholds, and inspect sample AI forensic JSON payloads.

    - [Live Biometrics & HumanID Demos](https://ai.verifik.co/smart-enroll/demos): Test passive iBeta Level 2 face liveness, 1:1 comparison, 1:N search, and zero-knowledge HumanID proofs interactively in Smart-Agent.

    - [Connect Verifik MCP to Your IDE](/ai/mcp/): Discover live biometric, liveness, and OCR tool schemas and credit costs directly inside Cursor or Claude Code before spending credits.
