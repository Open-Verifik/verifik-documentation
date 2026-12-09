# Scoring, Calibrations & Forensic Analysis

> Deep dive into Document Liveness probabilities, SOFT/REGULAR/HARD thresholds, aggregatedScore, decisionConfidence, and opt-in AI forensicAnalysis reports.
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/document-liveness/scoring-and-forensics/

Document Liveness separates **calibrated authenticity probability** from **decision thresholds** and **qualitative forensic explanation**, giving your risk team full control over friction versus fraud prevention.

---

## 1. Probability & score semantics

Every enabled pipeline produces a **liveness probability** between `0.0000` and `1.0000`:

- **`1.0000`** → Strong evidence of a genuine, unaltered physical document for that check.
- **`0.0000`** → Strong evidence of a presentation attack or tampering for that check.
- Inside `rawResponse.pipeline_results[]`, each pipeline also reports `fraud_probability`, which is the exact complement (`1 - liveness_probability`).

### How each pipeline passes or fails

For every enabled pipeline `p`:

```text
pipeline_is_live(p) = (liveness_probability(p) >= threshold(calibration(p)))
```

### How overall `isLive` and `aggregatedScore` are computed

Document Liveness uses **weakest-link aggregation** across all enabled pipelines:

1. **`aggregatedScore`** is the **minimum** `liveness_probability` among all enabled pipelines (`Math.min(...)`), rounded to 4 decimal places.
2. **`isLive`** is `true` **if and only if every enabled pipeline passes its own calibration threshold**.

> **INFO: Why weakest-link aggregation?**
A document that is clearly not a printed copy (`0.97`) and has no digital text edits (`0.95`), but is photographed off an iPhone screen (`0.14`), is still fraudulent. Taking the minimum ensures a single failed attack check can never be averaged away by passing checks.

---

## 2. Calibration levels (`SOFT`, `REGULAR`, `HARD`)

Each of the four pipelines accepts its own independent calibration parameter (`screenReplayCalibration`, `printedCopyCalibration`, `portraitSubstitutionCalibration`, `digitalManipulationCalibration`):

| Calibration | Minimum Liveness Score (`isLive = true`) | Fraud Tolerance | Recommended Use Case |
| :--- | :--- | :--- | :--- |
| **`SOFT`** | `>= 0.35` | Higher convenience, lowest false-reject rate | High-conversion consumer onboarding, noisy low-light mobile cameras, or flows paired with manual review on borderline scores |
| **`REGULAR`** *(Default)* | `>= 0.50` | Balanced conversion and fraud catch rate | General KYC, marketplaces, gig economy, and standard regulated onboarding |
| **`HARD`** | `>= 0.70` | Strictest anti-fraud bar | Banking, crypto/fintech payouts, high-value lending, and strict compliance programs |

### Mixing calibrations per pipeline

You do not have to apply the same threshold to every attack vector. A common production pattern is tightening digital/portrait tampering while keeping capture-sensitive checks balanced:

```json
{
  "image": "<base64-or-allowlisted-url>",
  "validateScreenReplay": true,
  "validatePrintedCopy": true,
  "validatePortraitSubstitution": true,
  "validateDigitalManipulation": true,
  "screenReplayCalibration": "REGULAR",
  "printedCopyCalibration": "SOFT",
  "portraitSubstitutionCalibration": "HARD",
  "digitalManipulationCalibration": "HARD"
}
```

> **NOTE: Backward-compatible alias**
Both `screenReplayCalibration` (canonical) and the legacy spelling `sreenReplayCalibration` are accepted. If both are sent, `screenReplayCalibration` takes precedence.

---

## 3. Calibrated confidence (`decisionConfidence`)

Alongside the authenticity probability, the response includes `decisionConfidence`:

```json
"decisionConfidence": {
  "screenReplay": 0.9412,
  "printedCopy": 0.8841,
  "portraitSubstitution": 0.9688,
  "digitalManipulation": 0.9521,
  "overall": 0.8841
}
```

- Each per-pipeline confidence (`0–1`) reflects how decisive the visual evidence was for that check (high when features are clear and unambiguous; lower on heavy motion blur, extreme glare, or tiny low-res crops).
- `decisionConfidence.overall` is the minimum confidence across all enabled pipelines.

### Using confidence to eliminate blind spots

Do not rely solely on boolean `isLive` for high-stakes flows. Combine `isLive`, `aggregatedScore`, and `decisionConfidence.overall` into a three-way routing policy:

| Condition | Recommended Action |
| :--- | :--- |
| `isLive === true` **and** `decisionConfidence.overall >= 0.75` **and** no critical warnings | **Auto-Approve** — continue to OCR / face match / registry check |
| `isLive === true` **and** (`decisionConfidence.overall < 0.75` **or** `aggregatedScore` within `+0.10` of threshold) | **Manual Review or Prompt Recapture** — ask user for a clearer photo or route to reviewer queue |
| `isLive === false` **and** `aggregatedScore < 0.30` | **Auto-Reject** — clear presentation attack or forgery |
| `isLive === false` **and** `aggregatedScore >= 0.30` | **Recapture or Review** — borderline reject; inspect `forensicAnalysis` or allow 1 recapture attempt |

---

## 4. Optional AI Forensic Analysis (`includeForensicReport: true`)

Set `"includeForensicReport": true` to attach a structured, reviewer-ready **`forensicAnalysis`** object explaining *why* the document passed or failed:

```json
"forensicAnalysis": {
  "summary": "The submitted image displays a horizontal moire interference grid and specular bezel reflection along the upper edge consistent with photographing a backlit LCD display.",
  "suspiciousRegions": [
    {
      "region": "Upper-right border and display frame",
      "finding": "Visible dark monitor bezel and backlit edge bloom",
      "severity": "HIGH"
    },
    {
      "region": "Central background field",
      "finding": "Repeating diagonal RGB moire grid across light card surfaces",
      "severity": "HIGH"
    }
  ],
  "visualIndicators": [
    "LCD subpixel moire grid",
    "Screen bezel visible along upper edge",
    "Uniform planar backlight glare"
  ],
  "recommendation": "REJECT"
}
```

### Forensic report fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `summary` | `string` | Concise forensic narrative summarizing the visual evidence (never repeats sensitive PII from the card) |
| `suspiciousRegions` | `Array<{ region, finding, severity }>` | Specific document areas exhibiting anomalies, each tagged `LOW`, `MEDIUM`, or `HIGH` |
| `visualIndicators` | `string[]` | Short bulleted forensic cues observed in the image |
| `recommendation` | `"APPROVE" \| "REVIEW" \| "REJECT"` | Reviewer-oriented disposition aligned with the pipeline verdict |

### Cost, privacy, latency, and soft-fail behavior

- **Cost**: Included in your standard per-pipeline price (**$0.00** additional fee).
- **Privacy**: Processed with zero server-side retention of your document image or forensic prompt.
- **Latency**: Standard checks complete in **~0.5–1.5s**; adding `includeForensicReport: true` runs a second sequential inspection step, bringing total latency to **~5–6.5s**.
  - If your mobile UX enforces a strict `< 3s` capture timeout, run `includeForensicReport: false` inline during capture, or use a `>= 15s` client timeout when requesting forensic reports.
- **Graceful soft-failure**: If the liveness decision succeeds but the optional forensic step encounters a transient error (without breaching the overall 25s deadline), the API **still returns `200 OK`** with all pipeline scores intact, sets `forensicAnalysis: null`, and appends `"FORENSIC_REPORT_UNAVAILABLE"` to `aggregateWarnings`.

---

## Next steps

- Review [Capture Guidelines, Pricing, Sandbox & Reliability](/resources/document-liveness/capture-pricing-and-reliability) before going live.
- Inspect the complete field reference in [The Document Liveness Object](/resources/the-document-liveness-object).
- Send a test request via [Create a Document Liveness Validation](/resources/create-a-document-liveness).
