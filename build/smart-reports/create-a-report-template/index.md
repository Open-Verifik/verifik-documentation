# Create a report template

> Create a custom Smart Report template with branding, layout sections, theme configuration, and PDF settings
> Canonical docs: https://docs.verifik.co/smart-reports/create-a-report-template/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates`

The Smart-Agent proxy (https://ai.verifik.co) exposes the same /v2/... paths and requires your own Authorization: Bearer  header.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Display name for the template. Maximum 150 characters. Example: `Colombia Driver Onboarding Report`. |
| `description` | `string` | No | — | Human-readable description of the template. Maximum 500 characters. Example: `Themed driver verification report for fleet onboarding`. |
| `batchConfiguration` | `string` | No | — | ObjectId of an associated SmartBatch configuration. |
| `country` | `string` | No | — | Country identifier or label. Maximum 60 characters. Example: `CO`. |
| `category` | `string` | No | — | Verification domain: "citizen", "company", or "vehicle". |
| `isActive` | `boolean` | No | `s` | Whether the template is active. Defaults to true. |
| `logo` | `string` | No | — | Brand logo URL or base64 data URI. |
| `primaryColor` | `string` | No | `s` | Primary brand accent hex color. Defaults to "#4F46E5". |
| `identityColor` | `string` | No | `s` | Secondary/identity accent hex color. Defaults to "#000000". Example: `#111827`. |
| `pageBackgroundColor` | `string` | No | `s` | Page background hex color. Defaults to "#ffffff". |
| `header` | `object` | No | — | Custom header layout and content configuration. |
| `footer` | `object` | No | — | Custom footer layout and content configuration. |
| `legend` | `string` | No | — | Footer legend or compliance notice text. Maximum 2000 characters. |
| `legendPosition` | `string` | No | — | Legend alignment: "left", "center", or "right". |
| `termsAndConditions` | `string` | No | — | Legal terms and conditions text. Maximum 4000 characters. |
| `termsPosition` | `string` | No | — | Terms alignment: "left", "center", or "right". |
| `sections` | `object[]` | No | — | Ordered array of ReportSection objects defining content blocks and data bindings (see ReportSection properties). |
| `pageSize` | `string` | No | `s` | PDF paper size: "A4", "Letter", or "Legal". Defaults to "A4". |
| `layoutVersion` | `integer` | No | — | Layout renderer version: 1 or 2. |
| `orientation` | `string` | No | `s` | Page orientation: "portrait" or "landscape". Defaults to "portrait". |
| `margins` | `object` | No | `s` | Margin object ` { "top": 40, "right": 40, "bottom": 40, "left": 40 } . Defaults to 40` on all four sides. |
| `pdfEngine` | `string` | No | `s` | PDF rendering engine: "puppeteer" or "pdfkit". Defaults to "puppeteer". |
| `showPageNumbers` | `boolean` | No | — | Show page numbers on rendered PDFs. Example: `true`. |
| `pageNumberPosition` | `string` | No | — | Page number position: "top-left", "top-center", "top-right", "bottom-left", "bottom-center", or "bottom-right". |
| `pageNumberDivider` | `boolean / string` | No | — | Page number divider configuration. |
| `watermark` | `object` | No | — | Watermark overlay settings. |
| `security` | `object` | No | — | PDF encryption settings ` { "enabled": true, "password": "..." } `. |
| `signature` | `object` | No | — | Signature block configuration. |
| `logoSettings` | `object` | No | — | Logo sizing and placement configuration. |
| `sheetImages` | `object[]` | No | — | Embedded template image assets. Maximum 12 items. |
| `customFonts` | `object[]` | No | — | Custom font declarations (Google Fonts, external URL, or uploaded file). Maximum 6 items. |
| `headerLogos` | `object[]` | No | — | Additional logos displayed in the header. Maximum 16 items. |
| `bodyTopPadding` | `number` | No | — | Top padding applied to the document body, from 0 to 600. |
| `sampleData` | `object` | No | — | Sample verification payload (inputData, results, batchName, rowIndex) used as the fallback dataset for previews and sample downloads. |
| `endpointDesign` | `object` | No | — | Endpoint-specific presentation metadata. |
| `reportTheme` | `string / object` | No | — | Theme preset ID ("premium_dark", "light_cards", "editorial", "dashboard") or full theme configuration object (see Theme configuration). |

### Example Request Body

```json
{
  "name": "Colombia Driver Onboarding Report",
  "description": "Themed driver verification report for fleet onboarding",
  "country": "CO",
  "category": "citizen",
  "isActive": true,
  "pageSize": "A4",
  "layoutVersion": 2,
  "orientation": "portrait",
  "margins": {
    "top": 40,
    "right": 40,
    "bottom": 40,
    "left": 40
  },
  "pdfEngine": "puppeteer",
  "primaryColor": "#4F46E5",
  "identityColor": "#111827",
  "pageBackgroundColor": "#ffffff",
  "showPageNumbers": true,
  "pageNumberPosition": "bottom-right",
  "reportTheme": {
    "id": "light_cards",
    "scoreEnabled": true,
    "scoreProfile": "cabify_driver",
    "scoreScale": "percent",
    "locale": "en",
    "showVerifiedBadge": true
  },
  "sections": [
    {
      "id": "sec-header",
      "type": "header",
      "order": 0,
      "label": "Driver Verification Report"
    },
    {
      "id": "sec-score",
      "type": "scoreGauge",
      "order": 1,
      "label": "Verification Score"
    },
    {
      "id": "sec-subject",
      "type": "keyValueGrid",
      "order": 2,
      "label": "Subject Details",
      "dataPath": "inputData",
      "columnsPerRow": 2
    }
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report",
    "description": "Themed driver verification report for fleet onboarding",
    "country": "CO",
    "category": "citizen",
    "isActive": true,
    "pageSize": "A4",
    "layoutVersion": 2,
    "orientation": "portrait",
    "margins": {
      "top": 40,
      "right": 40,
      "bottom": 40,
      "left": 40
    },
    "pdfEngine": "puppeteer",
    "primaryColor": "#4F46E5",
    "identityColor": "#111827",
    "pageBackgroundColor": "#ffffff",
    "showPageNumbers": true,
    "pageNumberPosition": "bottom-right",
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent",
      "locale": "en",
      "showVerifiedBadge": true
    },
    "sections": [
      {
        "id": "sec-header",
        "type": "header",
        "order": 0,
        "label": "Driver Verification Report"
      },
      {
        "id": "sec-score",
        "type": "scoreGauge",
        "order": 1,
        "label": "Verification Score"
      },
      {
        "id": "sec-subject",
        "type": "keyValueGrid",
        "order": 2,
        "label": "Subject Details",
        "dataPath": "inputData",
        "columnsPerRow": 2
      }
    ],
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:32:00.000Z"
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

#### 409

```json
{
  "message": "\"name\" is required",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "Validation failed",
  "code": "UnprocessableEntity"
}
```

Create a custom Smart Report template owned by the authenticated client. Only `name` is required; all branding, layout `sections`, `reportTheme`, `sampleData`, and PDF engine options are optional and can be updated later with [Update a report template](/smart-reports/update-a-report-template).

In headless and AI-driven pipelines, use this endpoint to persist layouts produced by [Generate template layout](/smart-reports/generate-template-layout), clone and brand a built-in starter from [List theme starters](/smart-reports/list-theme-starters), or provision environment-specific PDF templates for `SmartBatch` pipelines from code. Saving a template triggers asynchronous thumbnail generation and returns **HTTP `200`** (not `201`) with the created document in `{ "data": ... }`.

#### `ReportSection` properties

Each element in `sections` describes one block in the report. Common properties include `id`, `type`, `order`, `dataPath`, `label`, `staticContent`, `columns`, `columnsPerRow`, `keyOverrides`, `valueRules`, `chartKind`, `style`, `condition`, and `frame`.

Supported `type` values include:

- **Core layout**: `header`, `text`, `table`, `field`, `image`, `divider`, `spacer`, `shape`
- **Structured blocks**: `dataTable`, `card`, `badge`, `keyValueGrid`, `repeater`, `reportBlocks`, `themeBlock`
- **Themed verification blocks**: `coverPage`, `scoreGauge`, `categoryBreakdown`, `checkTable`, `findings`, `sources`, `sourceCards`

#### Theme configuration

`reportTheme` accepts either a preset string (`"premium_dark"`, `"light_cards"`, `"editorial"`, `"dashboard"`) or an object containing:

`{ id, scoreScale, scoreEnabled, scoreProfile, locale, density, eyebrow, coverTitle, headlines, legalNote, showVerifiedBadge, showWeights, showDeductions, showFields, showHowItWorks, blocks, tokens }`

When migrating a payload tested on [Preview template HTML](/smart-reports/preview-template-html), move top-level preview helpers (`scoreScale`, `themeTokens`, `scoreSettings`) into `reportTheme` (`reportTheme.scoreScale`, `reportTheme.tokens`, `reportTheme.scoreEnabled`, and `reportTheme.scoreProfile`) before saving.

### Notes

- Successful creation returns HTTP **`200`** (not `201`) and triggers asynchronous thumbnail generation in the background.
- Top-level preview helpers (`scoreScale`, `themeTokens`, `scoreSettings`) used by [Preview template HTML](/smart-reports/preview-template-html) are not stored as top-level template fields. Place them inside `reportTheme` (`scoreScale`, `tokens`, `scoreEnabled`/`scoreProfile`) when persisting a template.
- Save the returned `_id` to render sample PDFs, send stakeholder previews, or attach the template to automated `SmartBatch` jobs.

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP & AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [List report templates](/smart-reports/list-report-templates)
- [Generate template layout](/smart-reports/generate-template-layout)
- [Preview template HTML](/smart-reports/preview-template-html)
- [List theme starters](/smart-reports/list-theme-starters)

### Dual Design Modes (`renderMode`, `systemBranding`, `language`)

Templates also accept:
- `renderMode`: `"system_dossier"` (**Verifik Default**, locked print-ready A4 dossier) or `"builder"` (**Custom PDF Builder**, drag-and-drop canvas).
- `language`: `"es"`, `"en"`, or `"pt"` — controls localized section titles, field labels, and status chips.
- `systemBranding`: `{ logoUrl, businessName, brandColor, contactEmail, contactWhatsapp, hideVerifikBranding, includeTrustScore }`. `brandColor` must be a `#RRGGBB` hex string; `logoUrl` supports up to 700,000 characters. Check white-label eligibility first via [Get branding entitlement](/smart-reports/get-branding-entitlement).

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates
```

- Body params: `name`, `description`, `batchConfiguration`, `country`, `category`, `isActive`, `renderMode`, `language`, `systemBranding`, `logo`, `primaryColor`, `identityColor`, `pageBackgroundColor`, `header`, `footer`, `legend`, `legendPosition`, `termsAndConditions`, `termsPosition`, `sections`, `pageSize`, `layoutVersion`, `orientation`, `margins`, `pdfEngine`, `showPageNumbers`, `pageNumberPosition`, `pageNumberDivider`, `watermark`, `security`, `signature`, `logoSettings`, `sheetImages`, `customFonts`, `headerLogos`, `bodyTopPadding`, `sampleData`, `endpointDesign`, `reportTheme`
