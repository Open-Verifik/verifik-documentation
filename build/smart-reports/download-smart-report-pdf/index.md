# Download Smart Report PDF

> Download the rendered binary PDF stream for a SmartReport row.
> Canonical docs: https://docs.verifik.co/smart-reports/download-smart-report-pdf/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports/{id}/download`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-reports/{id}/download using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/pdf` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartReport ObjectId. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rowIndex` | `number` | No | — | Zero-based row index to download. Falls back to dataSnapshot.rowIndex, then 0. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "rowIndex": 0
}
```

### Sample Responses

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 403

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "template_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "row_not_found",
  "code": "row_not_found"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

Download the rendered PDF file for a `SmartReport` as a binary stream (`Content-Type: application/pdf`). Use this endpoint whenever your backend, portal, or integration needs raw PDF bytes rather than the base64 JSON envelope returned by [Generate Smart Report PDF](/smart-reports/generate-smart-report-pdf).

The optional `rowIndex` query parameter selects which row in the linked `SmartBatch` to render or download. If `rowIndex` is omitted, the endpoint falls back to `dataSnapshot.rowIndex` on the `SmartReport`, and then to `0`.

#### Error codes

| Status | Error Code / Type | Cause |
| ------ | ----------------- | ----- |
| `401` | `Unauthorized` | Missing or invalid JWT. |
| `403` | `Forbidden` | Shared x402 execution was attempted; use your own per-client JWT. |
| `404` | `not_found` | Report ID does not exist or belongs to another client. |
| `404` | `template_not_found` | Linked template could not be found. |
| `409` | `MissingParameter` | Joi validation failed on query or path parameters. |
| `409` | `row_not_found` | The resolved `rowIndex` does not exist in the batch. |
| `422` | `UnprocessableEntity` | Mongoose validation error. |

### Short-Lived Signed Links (Up to 24h)

Need to share a PDF download URL with an external portal, email recipient, or ticket without exposing your account Bearer JWT?

1. Mint a signed link via `POST /v2/smart-reports/{id}/signed-link` (requires `smartReportsResults.export`):

```json
{
  "ttlSeconds": 3600,
  "rowIndex": 0
}
```

- `ttlSeconds`: Optional integer from `60` to `86400` seconds (24 hours max; defaults to `3600`).
- Response returns `{ "data": { "reportId", "url", "relativeUrl", "expiresAt", "ttlSeconds" } }`.

2. Anyone holding that URL can `GET /v2/smart-reports/{id}/download?exp=<epoch>&sig=<hmac>` until `expiresAt` without an `Authorization` header. Expired or tampered links return `403` (`link_expired` / `invalid_signature`), and every signed download is recorded in the tenant `StaffAuditLog` (`smart_report.signed_download`).

---

### Webhooks & MCP Integration

- **Webhooks**: Both `downloadUrl` (`/v2/smart-reports/{id}/download`) and `signedDownloadUrl` (24h pre-signed link) are emitted in lifecycle webhook payloads documented in [Smart Reports Webhooks](/resources/smart-reports-webhooks).
- **MCP Equivalent**: AI agents can fetch PDFs with `smart_report_download_pdf` or mint pre-signed links via `smart_report_create_signed_link`. See [MCP and AI Agents](/smart-reports/mcp-and-ai-agents).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP and AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Generate Smart Report PDF](/smart-reports/generate-smart-report-pdf)
- [Retrieve Smart Report HTML](/smart-reports/retrieve-smart-report-html)

### White-Label Billing Guard

Both `GET /v2/smart-reports/{id}/download` and `POST /v2/smart-reports/{id}/signed-link` enforce exact-once white-label billing for Starter / PAYG accounts when `systemBranding.hideVerifikBranding: true`. If the `$1.00 USD` add-on has not yet been recorded on `whiteLabelChargedAt`, it is charged on that first live download or signed-link creation (returning HTTP `402` when balance is insufficient). Re-downloads and paid plans with the active `whiteLabel` add-on are **`$0.00`**.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}/download
```

- Path params: `id`
- Query params: `rowIndex`
