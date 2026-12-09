# Delete a report template

> Delete a custom Smart Report template owned by your client account
> Canonical docs: https://docs.verifik.co/smart-reports/delete-a-report-template/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-report-templates/{id}`

The Smart-Agent proxy (https://ai.verifik.co) exposes the same /v2/... paths and requires your own Authorization: Bearer  header.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Smart Report template ObjectId. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report v2",
    "country": "CO",
    "category": "citizen",
    "isActive": true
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
  "message": "system_template_readonly",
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

Delete a custom Smart Report template owned by the authenticated client. The deleted template document is returned in `{ "data": ... }`.

In headless workflows and automated test pipelines, use this endpoint to clean up temporary templates or retire deprecated report designs. Built-in `"System"` templates cannot be deleted and return `403` (`system_template_readonly`). Deleting a template does not spend credits and does not remove previously generated `SmartBatch` reports.

### Notes

- Built-in `"System"` templates cannot be deleted (`403` `system_template_readonly`).
- Once deleted, subsequent `GET`, `PUT`, or `DELETE` requests targeting the same `{id}` return `{ "data": null }` (on `GET`) or `404` `not_found` (on `PUT`/`DELETE`).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP & AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [List report templates](/smart-reports/list-report-templates)
- [Create a report template](/smart-reports/create-a-report-template)
- [Retrieve a report template](/smart-reports/retrieve-a-report-template)

Plaintext Markdown Reference

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-report-templates/{id}
```

- Path params: `id`
