---
id: smart-scan
title: "Smart Scan"
description: "AI-powered document extraction with Scan Agent (POST /v2/ocr/scan-agent), Scan Prompt, Document Liveness integration, and SmartScan validation history (/v2/document-validations)."
slug: /smart-scan
---

# Smart Scan

**Smart Scan** is Verifik's document extraction, authenticity, and audit suite. It combines **Scan Agent** (`POST /v2/ocr/scan-agent`) for intelligent global identity & business document OCR, **Scan Prompt** (`POST /v2/ocr/scan-prompt`) for custom template-driven extraction, **Document Liveness** (`POST /v2/document-liveness`) for anti-spoofing, and the **SmartScan Document Validation History API** (`/v2/document-validations`) for searching, auditing, and manually reviewing extracted records.

:::tip Pair OCR with Document Liveness
Before extracting fields or running official registry lookups, validate that the submitted ID photo is a real physical document — not a screen replay, photocopy, swapped portrait, or digitally edited image — using [Document Liveness](/verifik-pt/resources/document-liveness). You can also re-run Document Liveness on any stored SmartScan record by passing `documentValidationId`.
:::

---

## Motores de OCR

| Motor | Endpoint | Ideal para | Status |
| --- | --- | --- | --- |
| **[Scan Agent](/verifik-pt/ocr-engines/scan-agent)** *(recomendado)* | `POST /v2/ocr/scan-agent` | Primary engine for global IDs, passports, driver licenses, MRZ, PDF417 Colombian barcodes (`colombianBarcodeValidation`), and structured JSON extraction | **Principal (recomendado)** |
| **[Scan Prompt](/verifik-pt/ocr-engines/scan-prompt)** | `POST /v2/ocr/scan-prompt` | Custom prompt/template-driven extraction for invoices, certificates, contracts, and arbitrary documents | **Ativo** |
| **[Scan Studio](/verifik-pt/ocr-engines/scan-studio)** | `POST /v3/ocr/scan-studio` | Endpoint de OCR legado | **Deprecated — migrate to Scan Agent** |

### Início rápido: Scan Agent (`POST /v2/ocr/scan-agent`)

```bash
curl -X POST https://api.verifik.co/v2/ocr/scan-agent \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "image": "<base64_front_image>",
    "backImage": "<base64_back_image>",
    "documentType": "CC",
    "country": "CO"
  }'
```

See the full [Scan Agent API Reference](/verifik-pt/ocr-engines/scan-agent) for supported document types, response schemas, and Colombian PDF417 barcode cross-checks.

---

## SmartScan Document Validation History (`/v2/document-validations`)

Every document processed through SmartScan or SmartEnroll creates a persistent `DocumentValidation` record with extracted OCR fields, presigned image URLs, official source verification results, and linked `documentLiveness` forensics.

### Principais endpoints

| Método | Endpoint | Finalidade |
| --- | --- | --- |
| `GET` | `/v2/document-validations` | List and search document scans with pagination and liveness filters |
| `GET` | `/v2/document-validations/summary` | Retrieve KPI summary counts and Document Liveness pass/spoof breakdown |
| `GET` | `/v2/document-validations/:id` | Retrieve a single scan with OCR fields, presigned image URLs, registry match, and populated `documentLiveness` |
| `PUT` | `/v2/document-validations/:id/manual-verification` | Manually approve or reject a document validation |
| `PUT` | `/v2/document-validations/:id/manual-name-review` | Record a manual name-match decision (`namesMatch`, `note`); emits `document_validation_manual_name_reviewed` webhook |

### Query Filters on `GET /v2/document-validations`

| Parâmetro de consulta | Tipo | Descrição |
| --- | --- | --- |
| `search` | `string` | Search across extracted full name, document number, or record ID |
| `status` | `string` | Filter by validation status (e.g. `VALIDATED`, `FAILED`, `NEEDS_MANUAL_VERIFICATION`, `ASSESSING`) |
| `documentType` | `string` | Filter by document type (`CC`, `CE`, `PA`, `DNI`, `INE`, `RG`, etc.) |
| `hasDocumentLiveness` | `boolean` | Filter to records that have (`true`) or lack (`false`) a linked `DocumentLiveness` check |
| `livenessStatus` | `string` | Filter by Document Liveness verdict: `live`, `spoof`, or `none` |
| `page` / `perPage` | `number` | Controles de paginação |

```bash
# List SmartScan records where Document Liveness flagged a spoof
curl -X GET "https://api.verifik.co/v2/document-validations?hasDocumentLiveness=true&livenessStatus=spoof&page=1&perPage=20" \
  -H "Authorization: Bearer <your_jwt_token>"

# Fetch KPI summary counts across your workspace
curl -X GET "https://api.verifik.co/v2/document-validations/summary" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### Re-Running Document Liveness on an Existing Scan

To run or re-run Document Liveness against a previously captured SmartScan record, call `POST /v2/document-liveness` with `documentValidationId`:

```bash
curl -X POST https://api.verifik.co/v2/document-liveness \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "image": "<presigned_verifik_url_or_base64>",
    "documentValidationId": "674f9e2b1d8c3a001f4b9012",
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "includeForensicReport": true
  }'
```

The new `DocumentLiveness` record automatically links to `DocumentValidation.documentLiveness`, updates SmartScan filters (`hasDocumentLiveness`, `livenessStatus`), and dispatches `document_liveness_completed` or `document_liveness_failed` to subscribed webhooks.

---

## SmartScan pelo MCP da Verifik

AI agents connected to `https://mcp.verifik.co/mcp` can manage SmartScan history directly using dedicated tools:
- `verifik_list_document_scans` · `verifik_document_scans_summary` · `verifik_get_document_scan`
- `verifik_manual_verify_scan` · `verifik_manual_name_review`
- `verifik_document_liveness` (with `documentValidationId` re-run support)

See the [AI & MCP Guide](/verifik-pt/ai/mcp) for setup instructions.

---

## Documentação relacionada

- [Referência da API Scan Agent](/verifik-pt/ocr-engines/scan-agent) — Motor de OCR principal (`POST /v2/ocr/scan-agent`)
- [Referência da API Scan Prompt](/verifik-pt/ocr-engines/scan-prompt) — Extração com prompt personalizado (`POST /v2/ocr/scan-prompt`)
- [Document Liveness Overview](/verifik-pt/resources/document-liveness) — 4-pipeline document anti-spoofing
- [The Document Validation Object](/verifik-pt/resources/the-document-validation-object) — Full schema including `documentLiveness` and `manualReviewLog`
- [Plans & Pricing](/verifik-pt/plans-and-pricing) — Unified global subscription discounts across SmartScan and Document Liveness
