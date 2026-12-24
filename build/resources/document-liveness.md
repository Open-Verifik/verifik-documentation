# Document Liveness

> Real-time document presentation attack detection (PAD) and tampering analysis. Detect screen replays, printed copies, portrait substitutions, and digital edits in a single API call.
> Canonical docs: https://docs.verifik.co/resources/document-liveness/

**Document Liveness verifies that a submitted identity document image comes from a real, unaltered physical document** — not a photograph of a screen, a photocopy or printout, a physical card with a pasted portrait, or a digitally edited template.

In a single `POST /v2/document-liveness` request, you choose any combination of **four independent anti-spoofing pipelines**, tune each pipeline's sensitivity (`SOFT`, `REGULAR`, `HARD`), receive calibrated `0–1` probabilities and confidence scores, and optionally attach a structured AI **Forensic Analysis** report (`includeForensicReport: true`) at no extra cost.

    **Ready to run your first check?**
    Send a single base64 image or allowlisted URL to <code>POST /v2/document-liveness</code> — or discover the schema safely via Verifik MCP.

  [Create a check →](/resources/create-a-document-liveness)

## What Document Liveness detects

Each request evaluates one to four independent detection pipelines against the submitted document image. You pay **only for the pipelines you enable**.

| Pipeline | Parameter | Attack Vector | What the Detector Examines |
| :--- | :--- | :--- | :--- |
| **Screen Replay** | `validateScreenReplay` | Photographing a document displayed on a phone, tablet, laptop, or monitor | Moiré interference patterns, RGB subpixel grids, LCD/OLED backlight glow, screen refresh banding, monitor bezels, and display surface reflections |
| **Printed Copy** | `validatePrintedCopy` | Presenting a color/B&W photocopy or home-printed reproduction instead of the original card | Halftone dot matrices, paper fiber grain, inkjet/toner banding, flat non-laminated surface specular response, missing card thickness/edges, and scan artifacts |
| **Portrait Substitution** | `validatePortraitSubstitution` | Physically gluing, overlaying, or digitally swapping the headshot on a genuine ID | Edge seams around the portrait box, mismatched noise/resolution/compression between face and background, broken watermarks/holograms across the photo boundary, and lighting direction mismatches |
| **Digital Manipulation** | `validateDigitalManipulation` | Editing text fields (name, DOB, ID number, expiry) or generating synthetic ID templates | Font/kerning/baseline inconsistencies, copy-move/cloning smudges, unnatural background smoothing behind altered text, alignment shifts, and tampered security backgrounds |

> **TIP: Single-image, multi-attack inspection**
All enabled pipelines run together on a single submitted image in **~0.5–1.5 seconds** (or **~5–6.5 seconds** when `includeForensicReport: true` is requested). No video recording or active user challenge is required.

## How it fits into an end-to-end KYC pipeline

Document Liveness stops forged or replayed documents **before** you spend downstream credits on government database lookups or manual compliance review:

```text
  [1. Capture ID Photo]
            │
            ▼
  [2. Document Liveness] ──► Rejects screen replays, printouts, swapped portraits & edits
            │                (optional Forensic Analysis for REVIEW / audit queues)
            ▼
  [3. SmartScan / OCR]   ──► Extracts structured fields (name, ID number, DOB, MRZ)
            │
            ▼
  [4. Face Liveness &    ──► Confirms live selfie (iBeta Level 2) matches ID portrait
      1:1 Comparison]
            │
            ▼
  [5. SmartCheck / Gov   ──► Validates extracted identity against official registries
      Registry Lookup]
```

- Pair with **[SmartScan](/smart-scan)** for structured OCR extraction after authenticity passes, or re-run Document Liveness directly against any stored SmartScan record by passing `documentValidationId` in `POST /v2/document-liveness` (which links and updates `DocumentValidation.documentLiveness` and can emit standalone `document_liveness_completed` / `document_liveness_failed` webhooks).
- Pair with **[Face Liveness](/biometrics/liveness)** and **[Face Comparison](/biometrics/compare-with-liveness)** to prove the person holding the ID matches the authentic document portrait.
- Or run the entire journey out of the box with **[SmartEnroll](/smartenroll)**. When `projectFlow.documents.documentLiveness.enabled` is turned on in SmartEnroll Step 2:
  - Failing checks emit the **`onboarding_document_liveness_failed`** webhook (with the forensic summary) **before** returning HTTP `409 document_liveness_failed`.
  - Passing checks attach the populated **`documentLiveness`** summary onto the `DocumentValidation` record and the `onboarding_document_validation_created` webhook payload.

## Deep-dive guides

    - [Scoring, Calibrations & Forensic Analysis](/resources/document-liveness/scoring-and-forensics): Understand 0–1 liveness probabilities, SOFT/REGULAR/HARD thresholds, decisionConfidence, and opt-in forensicAnalysis reports.

    - [Capture, Pricing, Sandbox & Reliability](/resources/document-liveness/capture-pricing-and-reliability): Image requirements (8 MB cap), quality warnings, per-plan pricing ($0.04–$0.24 per document), Sandbox Mode, 25s fail-fast guarantees, and retention.

## API reference

| Endpoint | Method | Purpose |
| :--- | :--- | :--- |
| `https://api.verifik.co/v2/document-liveness` | `POST` | Run Document Liveness across 1–4 enabled pipelines with optional forensic report |
| `https://api.verifik.co/v2/document-liveness/{id}` | `GET` | Retrieve a single stored Document Liveness record (with presigned image URL if saved) |
| `https://api.verifik.co/v2/document-liveness` | `GET` | List and filter your tenant's Document Liveness validations with pagination |
| `https://api.verifik.co/v2/document-liveness/{id}` | `DELETE` | Delete a Document Liveness record and purge its stored image from object storage |

    - [The Document Liveness Object](/resources/the-document-liveness-object): Complete field-by-field reference for scores, probabilities, calibrations, quality warnings, confidence, and forensicAnalysis.

    - [Create a Validation](/resources/create-a-document-liveness): Run a live or sandbox liveness check with cURL, Node.js, Python, PHP, and Go examples plus full error codes.

    - [Retrieve a Validation](/resources/retrieve-a-document-liveness): Fetch an individual validation by 24-character ID with tenant scoping and time-limited presigned image URLs.

    - [List All Validations](/resources/list-all-document-liveness): Query historical validations with pagination, status/verdict filters, and optional relationship population.

    - [Delete a Validation](/resources/delete-a-document-liveness): Permanently delete a record and automatically remove any saved document image from private storage.

    - [Use with Verifik MCP](/ai/mcp): Inspect document-liveness inputs and your account-specific plan pricing safely via verifik_get_feature before calling.

## Real response snapshot

Below is a trimmed example of a real `200 OK` payload returned by `POST /v2/document-liveness` with all four pipelines enabled and `includeForensicReport: true`:

```json
{
  "id": "DL9X2",
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "isLive": true,
    "aggregatedScore": 0.7764,
    "chargesCount": 4,
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "aggregateWarnings": [],
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": {
      "summary": "Document surface exhibits natural physical card texture, consistent typography, and an intact portrait region with no signs of screen replay or digital tampering.",
      "suspiciousRegions": [],
      "visualIndicators": [
        "Natural paper/polycarbonate specular reflections",
        "Consistent typography and baseline alignment across fields"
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
