# Retrieve Smart Batch row report

> Retrieve a built-in composed row report model (colombia_vehicle) with optional Verification Score for a batch row.
> Canonical docs: https://docs.verifik.co/smart-reports/retrieve-batch-row-report/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}/rows/{rowIndex}/report`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-batches/{id}/rows/{rowIndex}/report using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartBatch ObjectId. |
| `rowIndex` | `number` | Yes | — | 0-based index of the row inside the batch. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `score` | `boolean or string` | No | — | Pass true or "1" to compute and include verificationScore in the response. |
| `scoreProfile` | `string` | No | — | Scoring profile identifier. Providing scoreProfile also enables score. Example: `fleet_standard`. |

### Example Path Parameters

```json
{
  "id": "id_123456",
  "rowIndex": "rowIndex_123456"
}
```

### Example Query

```json
{
  "score": true,
  "scoreProfile": "fleet_standard"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "reportType": "colombia_vehicle",
    "meta": {
      "plate": "ABC123",
      "documentType": "CC",
      "documentNumber": "1032386359",
      "vin": "9FB4SRAC2NM123456",
      "batchName": "Colombia Fleet Inspection",
      "rowIndex": 0,
      "generatedAt": "2026-11-24T20:30:00.000Z"
    },
    "summary": {
      "soatVigente": "VIGENTE",
      "soatVencimiento": "2027-03-15",
      "rtmVigente": "SI",
      "rtmVencimiento": "2027-04-01",
      "tieneGravamenes": "NO",
      "blindado": "NO",
      "pazSalvo": "SI",
      "comparendoCount": 0,
      "sinisterCount": 0
    },
    "blocks": {
      "runt_vehicle_by_plate": {
        "featureCode": "colombia_api_vehicle_complete_by_plate",
        "title": "RUNT — Vehículo",
        "status": "ok",
        "sequence": 1,
        "sections": [
          {
            "id": "identity",
            "title": "Identificación",
            "priority": "high"
          }
        ],
        "displayRows": [],
        "tables": []
      }
    },
    "blockOrder": [
      "runt_vehicle_by_plate"
    ],
    "verificationScore": {
      "version": 1,
      "profile": "fleet_standard",
      "profileLabel": "Fleet Standard",
      "score": 0.96,
      "score100": 96,
      "decision": "approve",
      "band": "low_risk",
      "coverage": 1,
      "coveragePercent": 100
    }
  }
}
```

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

#### 404 (Batch)

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

#### 404 (Row)

```json
{
  "message": "batch_row_not_found",
  "code": "NotFound"
}
```

Compose the structured row report model for a single row (`rowIndex`) of a `SmartBatch`. This endpoint runs Verifik's built-in report composer (`colombia_vehicle`) over the row's stored step outputs and optionally attaches a `verificationScore` when `score` or `scoreProfile` is passed.

If the batch's `BatchConfiguration` does not match a built-in composer, this endpoint returns `409 Conflict` (`no_report_composer_for_configuration`). For arbitrary custom report templates, use `POST /v2/smart-reports/run`, `GET /v2/smart-reports/{id}/html`, or `/generate` instead. Reading this endpoint does not spend credits.

### Notes

- This endpoint only serves built-in composed row reports (`colombia_vehicle`). Any other configuration returns `409 Conflict` (`no_report_composer_for_configuration`).
- For custom templates, themed HTML rendering, or PDF dossiers across any configuration, use `POST /v2/smart-reports/run`, `GET /v2/smart-reports/{id}/html`, or `/generate` (see [Run a Smart Report](/smart-reports/run-a-smart-report)).
- `verificationScore` is omitted unless `score=true`, `score=1`, or `scoreProfile` is supplied.

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Run a Smart Report](/smart-reports/run-a-smart-report)
- [Retrieve a Smart Batch](/smart-reports/retrieve-a-smart-batch)
- [Generate Smart Report PDF](/smart-reports/generate-smart-report-pdf)

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}/rows/{rowIndex}/report
```

- Path params: `id`, `rowIndex`
- Query params: `score`, `scoreProfile`
