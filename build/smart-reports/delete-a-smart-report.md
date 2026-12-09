# Delete a Smart Report

> Delete a SmartReport belonging to your authenticated client and receive the removed document.
> Canonical docs: https://docs.verifik.co/smart-reports/delete-a-smart-report/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-reports/{id}`

This endpoint is also reachable through the Smart-Agent proxy at https://ai.verifik.co/v2/smart-reports/{id} using your own per-client Authorization: Bearer . Shared x402 execution is blocked with 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartReport ObjectId to delete. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d1",
    "template": "6801a2b3c4d5e6f7a8b9c0d2",
    "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
    "name": "Background Check - Applicant 42",
    "status": "generated",
    "externalRefId": "applicant-42",
    "rowIndex": 0,
    "createdByChannel": "api",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:04.000Z"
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

#### 404

```json
{
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"id\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

Delete a `SmartReport` record belonging to the authenticated client. On success, the API returns the removed `SmartReport` document inside `{ "data": ... }`.

If the report ID is missing or belongs to a different client, the endpoint returns `404 Not Found` (`{ "message": "not_found", "code": "NotFound" }`). Deleting a report removes the `SmartReport` document without deleting the underlying `SmartBatch` verification data.

### Notes

- Subsequent `GET /v2/smart-reports/{id}` calls return `{ "data": null }`, while `PUT`, `DELETE`, `/generate`, `/download`, `/html`, and `/send-email` return `404` (`not_found`).
- Deleting a `SmartReport` does not emit report delivery or generation webhooks; see [Smart Reports Webhooks](/resources/smart-reports-webhooks) and [MCP and AI Agents](/smart-reports/mcp-and-ai-agents) for lifecycle automation details.

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP and AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [List Smart Reports](/smart-reports/list-smart-reports)
- [Create a Smart Report](/smart-reports/create-a-smart-report)

Plaintext Markdown Reference

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-reports/{id}
```

- Path params: `id`
