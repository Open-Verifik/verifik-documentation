---
name: verifik-smartreports-batch
description: Run chained multi-source verification recipes, async queues (async.verifik.co), bulk SmartBatches (up to 20,000 rows), and scored HTML/PDF SmartReports.
docs: https://docs.verifik.co/smart-reports.md
---

# Verifik SmartReports & SmartBatch Skill

Use this skill when chaining multiple country/compliance checks into one workflow, queueing slow upstream registries asynchronously, or generating scored PDF/HTML compliance dossiers.

## Primary Endpoints

| Capability | Method & Path | Notes |
| :--- | :--- | :--- |
| Discover Presets (Free) | `GET /v2/smart-batch-presets` | Inspect built-in recipes, required input fields, and `estimatedCreditsPerRow`. |
| Headless All-in-One Report | `POST /v2/smart-reports/run` | Provide `systemKey` or `batchConfigurationId`, `inputs`/`rows`, `mode` (`sync` for <=5 rows, `async` for >5), and `generatePdf: true`. |
| Async Single-Call Queue | `https://async.verifik.co/v2/...?type=queue` | Enqueues any catalog check, returns `202 Accepted`, delivers via webhook or `GET /v2/smart-batches/{id}`. |
| Create Bulk Batch | `POST /v2/smart-batches` / `POST /v2/smart-batches/from-file` | Process up to 20,000 rows asynchronously with chained variables (`{{results.N.*}}`). |
| Retrieve PDF / HTML | `GET /v2/smart-reports/{id}/pdf` / `GET /v2/smart-reports/{id}/html` | Download rendered compliance dossier. |
| SmartReports MCP | `https://ai.verifik.co/mcp` | Dedicated MCP endpoint for SmartReports workflows only. |

## Implementation Rules

1. Always inspect `GET /v2/smart-batch-presets` or `GET /v2/batch-configurations/{id}/input-schema` first so you never guess step variable names.
2. Use `mode: "async"` + webhooks for batches > 5 rows or pipelines containing slow government registries (e.g., Mexico INE ~50s).
3. Do not confuse `https://ai.verifik.co/mcp` (SmartReports MCP) with `https://mcp.verifik.co/mcp` (Public API Catalog MCP).

## Reference Docs (Markdown Mirrors)

- SmartReports PDF Builder: `https://ai.verifik.co/smart-reports/builder`
- SmartBatch Runs & Configs: `https://ai.verifik.co/smart-reports/batch`
- SmartReports Guide: `https://docs.verifik.co/smart-reports.md`
- Run a SmartReport: `https://docs.verifik.co/smart-reports/run-a-smart-report.md`
- Headless API Guide: `https://docs.verifik.co/smart-reports/headless-api-guide.md`
- SmartBatch Guide: `https://docs.verifik.co/smart-batch.md`
- Async Queue Gateway: `https://docs.verifik.co/smart-batch/async-queue.md`
