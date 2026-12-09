---
id: smartcheck
title: SmartCheck
description: Search and test Verifik's current identity, business, vehicle, driver, background, legal, health, and voting verification catalog by country.
slug: /smartcheck
---

import SmartCheckCatalog from '@site/src/components/SmartCheckCatalog';
import { Card } from '@site/src/components/Card';

# SmartCheck

**SmartCheck is Verifik's verification catalog.** Search for an official data source, inspect the required inputs, test the endpoint in Smart-Agent, and use the same service from REST, SmartBatch, SmartReports, or MCP.

<div className="docs-intro-highlight">
  <div>
    <strong>Try the catalog</strong>
    <span>Open the SmartCheck API Playground, select an endpoint, and test it with account-scoped credentials.</span>
  </div>
  <a href="https://ai.verifik.co/postman" target="_blank" rel="noreferrer">Open SmartCheck <span aria-hidden="true">→</span></a>
</div>

## One catalog, four ways to use it

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Explore"
      title="SmartCheck"
      description="Search, filter, test, and inspect individual verification APIs in the SmartCheck API Playground."
      link="https://ai.verifik.co/postman"
      cta="Open SmartCheck"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Automate"
      title="REST API"
      description="Explore Hosted Flows, 240+ documented country endpoints, SmartBatch, and Management APIs."
      link="/api-reference/overview"
      cta="View API Reference"
    />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Scale"
      title="SmartBatch"
      description="Run repeated checks from a file or API, chain dependent lookups, and process asynchronously."
      link="/smart-batch"
      cta="Explore SmartBatch"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Connect an agent"
      title="Verifik MCP"
      description="Let Claude, Cursor, VS Code, and other MCP clients discover account-scoped endpoints safely."
      link="/ai/mcp"
      cta="Connect MCP"
    />
  </div>
</div>

<SmartCheckCatalog />

## What SmartCheck covers

- **Identity:** national IDs, foreign resident documents, tax IDs, professional licenses, and health worker registries.
- **Business:** company registries, tax IDs, insolvency, sanctions, and beneficial-ownership related lookups.
- **Vehicles:** registration, plate, VIN, insurance, technical review, stolen-vehicle, and transport records.
- **Background:** criminal records, PEP screening, sanctions, watchlists, police, court, and compliance sources.
- **Specialist records:** legal, voting, health, finance, driver, certificate, and communication checks.

## How to work with a catalog endpoint

1. Choose a country and verification capability.
2. Open the endpoint guide and review the required document type and input fields.
3. Create or reuse a token in [Smart-Agent Settings → API Keys](https://ai.verifik.co/settings/api-key).
4. Run the check interactively in the [SmartCheck API Playground](https://ai.verifik.co/postman) or [SmartCheck AI Chat](https://ai.verifik.co/chat).
5. Use the documented REST route from your backend or connect MCP for agent-assisted discovery.
6. Review the response envelope, errors, pricing metadata, and source-specific limitations before production.

:::tip Keep the catalog current
The coverage grid above is generated during the documentation build from the canonical English sidebar. New documented country endpoints appear here automatically; the old image-card lists are intentionally removed.
:::
