# Preview template HTML

> Render a Smart Report template to HTML in memory without saving to the database or launching Chromium
> Canonical docs: https://docs.verifik.co/smart-reports/preview-template-html/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/preview-html`

The Smart-Agent proxy (https://ai.verifik.co) exposes the same /v2/... paths and requires your own Authorization: Bearer ...</head><body>...</body></html>",
    "verificationScore": {
      "profile": "cabify_driver",
      "scale": "percent",
      "score": 92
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

#### 409 (unknown_score_profile)

```json
{
  "message": "unknown_score_profile",
  "code": "Conflict"
}
```

#### 409 (MissingParameter)

```json
{
  "message": "\"pageSize\" must be one of [A4, Letter, Legal]",
  "code": "MissingParameter"
}
```

Render any Smart Report template definition into a standalone HTML document completely in memory. No database record is created or updated, and Chromium is not launched during preview rendering, keeping response times fast for interactive template editors, CI verification checks, and AI design loops.

In headless and AI pipelines, use this endpoint to iterate on `sections`, `reportTheme`, margins, and verification score settings (`score`, `scoreProfile`, `scoreScale`) before persisting the template with [Create a report template](/smart-reports/create-a-report-template) or [Update a report template](/smart-reports/update-a-report-template). If you render a themed or scored template without providing `steps` or `results` inside `sampleData`, the renderer automatically injects synthetic driver sample data so your preview stays complete.

### Notes

- `verificationScore` is included in `data` only when verification scoring is active (`score: true` or enabled in `reportTheme`).
- Because this endpoint renders purely in memory with no database write or Chromium launch, it is ideal for rapid layout iteration before calling [Download template sample](/smart-reports/download-template-sample) for final PDF pagination inspection.
- When persisting a previewed design via [Create a report template](/smart-reports/create-a-report-template) or [Update a report template](/smart-reports/update-a-report-template), place top-level preview helpers (`scoreScale`, `themeTokens`, `scoreSettings`) inside `reportTheme` (`reportTheme.scoreScale`, `reportTheme.tokens`, `reportTheme.scoreEnabled`/`reportTheme.scoreProfile`).

### Related

- [Smart Reports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [MCP & AI Agents](/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhooks](/resources/smart-reports-webhooks)
- [List score profiles](/smart-reports/list-score-profiles)
- [Generate template layout](/smart-reports/generate-template-layout)
- [Download template sample](/smart-reports/download-template-sample)
- [Create a report template](/smart-reports/create-a-report-template)

### `system_dossier` Preview & `whiteLabel` Metadata

Pass `renderMode: "system_dossier"`, optional `language` (`"es" | "en" | "pt"`), and `systemBranding` to preview the locked A4 dossier at zero credit cost (`$0.00` even when `hideVerifikBranding: true`). Responses include a `whiteLabel` summary (`included`, `addonUsd`, `isSandbox`) so clients can display accurate billing notices before generating a live PDF.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/preview-html
```

- Body params: `name`, `preview`, `renderMode`, `language`, `systemBranding`, `score`, `scoreProfile`, `scoreScale`, `themeTokens`, `scoreSettings`, `sections`, `reportTheme`, `sampleData`, `pageSize`, `orientation`, `margins`
