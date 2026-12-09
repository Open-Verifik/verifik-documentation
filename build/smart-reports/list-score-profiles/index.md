# List score profiles

> List available verification score profiles for Smart Report templates and previews
> Canonical docs: https://docs.verifik.co/smart-reports/list-score-profiles/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/score-profiles`

The Smart-Agent proxy (https://ai.verifik.co) exposes the same /v2/... paths and requires your own Authorization: Bearer  header.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "id": "cabify_driver",
      "name": "Cabify Driver"
    },
    {
      "id": "kyc",
      "name": "KYC"
    },
    {
      "id": "kyb",
      "name": "KYB"
    },
    {
      "id": "fleet",
      "name": "Fleet"
    },
    {
      "id": "vehicle_purchase",
      "name": "Vehicle Purchase"
    },
    {
      "id": "identity_lookup",
      "name": "Identity Lookup"
    },
    {
      "id": "background_check",
      "name": "Background Check"
    },
    {
      "id": "lending",
      "name": "Lending"
    },
    {
      "id": "healthcare_professional",
      "name": "Healthcare Professional"
    },
    {
      "id": "biometrics",
      "name": "Biometrics"
    }
  ]
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

List all supported verification score profiles that can be attached to a Smart Report template (`reportTheme.scoreProfile`) or passed to [Preview template HTML](/smart-reports/preview-template-html) (`scoreProfile`).

In headless configuration UIs and AI agent workflows, query this endpoint before enabling scoring so your application validates `scoreProfile` identifiers dynamically and avoids `409` (`unknown_score_profile`) errors during HTML preview or report rendering. Available profiles cover driver, identity, business, fleet, vehicle, lending, healthcare, and biometric workflows:

- `cabify_driver`
- `kyc`
- `kyb`
- `fleet`
- `vehicle_purchase`
- `identity_lookup`
- `background_check`
- `lending`
- `healthcare_professional`
- `biometrics`

### Notes

- Use the returned `id` value in `reportTheme.scoreProfile` when creating or updating a template, or as `scoreProfile` on [Preview template HTML](/smart-reports/preview-template-html).
- Sending an unrecognized `scoreProfile` to `POST /v2/smart-report-templates/preview-html` returns `409` (`unknown_score_profile`).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP & AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [Preview template HTML](/smart-reports/preview-template-html)
- [List theme starters](/smart-reports/list-theme-starters)
- [Create a report template](/smart-reports/create-a-report-template)

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/score-profiles
```
