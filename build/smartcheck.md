# SmartCheck

> Search and test Verifik's current identity, business, vehicle, driver, background, legal, health, and voting verification catalog by country.
> Canonical docs: https://docs.verifik.co/smartcheck/

**SmartCheck is Verifik's verification catalog.** Search for an official data source, inspect the required inputs, test the endpoint in Smart-Agent, and use the same service from REST, SmartBatch, SmartReports, or MCP.

    **Try the catalog**
    Open the SmartCheck API Playground, select an endpoint, and test it with account-scoped credentials.

  [Open SmartCheck →](https://ai.verifik.co/postman)

## One catalog, four ways to use it

    - [SmartCheck](https://ai.verifik.co/postman): Search, filter, test, and inspect individual verification APIs in the SmartCheck API Playground.

    - [REST API](/api-reference/overview): Explore Hosted Flows, 240+ documented country endpoints, SmartBatch, and Management APIs.

    - [SmartBatch](/smart-batch): Run repeated checks from a file or API, chain dependent lookups, and process asynchronously.

    - [Verifik MCP](/ai/mcp): Let Claude, Cursor, VS Code, and other MCP clients discover account-scoped endpoints safely.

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

> **TIP: Keep the catalog current**
The coverage grid above is generated during the documentation build from the canonical English sidebar. New documented country endpoints appear here automatically; the old image-card lists are intentionally removed.
