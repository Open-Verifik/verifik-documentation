# List theme starters

> Retrieve built-in themed Smart Report starter templates ready to preview or clone into custom templates
> Canonical docs: https://docs.verifik.co/smart-reports/list-theme-starters/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/theme-starters`

The Smart-Agent proxy (https://ai.verifik.co) exposes the same /v2/... paths and requires your own Authorization: Bearer  header.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `theme` | `string` | No | — | Optional theme filter: "premium_dark", "light_cards", "editorial", "dashboard", or "smart_enroll_v2" (aliases "light_cards"; using canonical "light_cards" is recommended). |

### Example Query

```json
{
  "theme": "light_cards"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "name": "Light Cards KYC Starter",
      "description": "Clean card-based background verification report with score gauge",
      "type": "System",
      "systemKey": "starter_light_cards_kyc",
      "country": "CO",
      "category": "citizen",
      "tier": "comprehensive",
      "pageSize": "A4",
      "orientation": "portrait",
      "pdfEngine": "puppeteer",
      "primaryColor": "#4F46E5",
      "pageBackgroundColor": "#ffffff",
      "sections": [
        {
          "id": "sec-cover",
          "type": "coverPage",
          "order": 0,
          "label": "Verification Summary"
        },
        {
          "id": "sec-score",
          "type": "scoreGauge",
          "order": 1,
          "label": "Verification Score"
        }
      ],
      "reportTheme": {
        "id": "light_cards",
        "scoreEnabled": true,
        "scoreProfile": "kyc",
        "scoreScale": "percent"
      },
      "sampleData": {
        "batchName": "KYC Sample",
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1020304050"
        },
        "results": {}
      }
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

#### 409

```json
{
  "message": "\"theme\" must be one of [premium_dark, light_cards, editorial, dashboard, smart_enroll_v2]",
  "code": "MissingParameter"
}
```

Retrieve Verifik's built-in themed starter templates, optionally filtered by `theme`. Each starter includes preconfigured `sections`, `reportTheme`, `sampleData`, page layout properties, and colors so you can launch production-grade report designs without assembling section trees from scratch.

In headless onboarding flows and AI agents, call this endpoint to pick a curated visual starting point, preview it immediately via [Preview template HTML](/smart-reports/preview-template-html), customize brand colors or logos, and save your own editable template via [Create a report template](/smart-reports/create-a-report-template).

### Notes

- `"smart_enroll_v2"` is accepted as an alias for `"light_cards"`, though filtering by the canonical theme ID `"light_cards"` is recommended.
- Starter items returned here carry `type: "System"` for reference. When saving a customized copy via [Create a report template](/smart-reports/create-a-report-template), send only your `name` and design fields (`sections`, `reportTheme`, `sampleData`, colors, and PDF settings).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP & AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [List report templates](/smart-reports/list-report-templates)
- [Create a report template](/smart-reports/create-a-report-template)
- [Preview template HTML](/smart-reports/preview-template-html)
- [List score profiles](/smart-reports/list-score-profiles)

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/theme-starters
```

- Query params: `theme`
