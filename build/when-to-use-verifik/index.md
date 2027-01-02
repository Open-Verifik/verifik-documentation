# When to Use Verifik

> Find the Verifik product for your case, see which countries each type of check covers, how pricing works, and when Verifik is not the right choice.
> Canonical docs: https://docs.verifik.co/when-to-use-verifik/

Verifik checks people, companies, vehicles and documents through one account. Its widest coverage is in Latin America, with Colombia as the deepest country. You can use it from a dashboard, a hosted flow, a REST API, or an AI assistant through MCP.

Use this page to decide whether Verifik fits your case and where to start.

[Start with the Quickstart](/quickstart) [Search the catalog](/smartcheck)

## Find the right product

### Check people

- [Identity APIs](/identity-validation) Check a person's identity document against a registry
- [SmartEnroll](/smartenroll) Register new customers with document, face and database checks
- [Background checks](/background-check) Screen people or companies against sanctions and background lists
- [SmartAccess](/smartaccess) Let users sign in without a password

### Check companies and vehicles

- [KYB guide](/business-validation/kyb-business-verification-guide) Verify that a company exists and who represents it
- [Vehicle APIs](/vehicle-validation) Look up a vehicle by plate or VIN
- [SmartFleet](/smart-fleet) Keep watching a fleet's insurance, inspections, fines and licenses in Colombia

### Check documents and faces

- [Document Liveness](/resources/document-liveness) Detect a photographed, printed or edited identity document
- [Biometrics](/biometrics) Confirm that a real person is in front of the camera, with iBeta Level 2 face liveness
- [SmartScan](/smart-scan) Read the fields of an identity document

### Run many checks or automate them

- [SmartBatch](/smart-batch) Run the same check on a file with many rows
- [SmartReports](/smart-reports) Combine several checks in one scored report
- [AI & MCP](/ai/mcp) Let an AI assistant run checks

## Where each type of check is available

The number above each column is how many countries this site documents for that check. The table shows Latin American countries with more coverage, plus Canada, Spain and the United States. "Drivers" means driver licenses, and "Background" includes sanctions lists.

| Country | **29** Identity | **39** Companies | **13** Vehicles | **5** Drivers | **39** Background |
| --- | :---: | :---: | :---: | :---: | :---: |
| Argentina | ✓ | ✓ | ✓ |   | ✓ |
| Bolivia | ✓ | ✓ | ✓ |   | ✓ |
| Brazil | ✓ | ✓ | ✓ |   | ✓ |
| Canada | ✓ | ✓ | ✓ | ✓ | ✓ |
| Chile | ✓ | ✓ | ✓ | ✓ | ✓ |
| Colombia | ✓ | ✓ | ✓ | ✓ | ✓ |
| Costa Rica | ✓ | ✓ | ✓ |   | ✓ |
| Ecuador | ✓ | ✓ | ✓ |   | ✓ |
| Mexico | ✓ | ✓ | ✓ |   | ✓ |
| Panama | ✓ | ✓ |   |   | ✓ |
| Paraguay | ✓ | ✓ | ✓ |   | ✓ |
| Peru | ✓ | ✓ | ✓ | ✓ | ✓ |
| Spain | ✓ | ✓ | ✓ |   | ✓ |
| United States | ✓ | ✓ | ✓ | ✓ | ✓ |
| Uruguay | ✓ | ✓ |   |   | ✓ |
| Venezuela | ✓ | ✓ |   |   | ✓ |

The information returned changes by country, and some checks cover only a state or a city. Look for your country in [SmartCheck](/smartcheck) before you decide.

## How pricing works

**$0** Monthly fee with pay-as-you-go

**$10** Minimum top-up

**$0.05** Registry checks start here, per call

**$0.30** Median list price of registry checks, per call

Paid plans lower the price of most calls. Prices are public. See [Plans & Pricing](/plans-and-pricing) and the [price of each API](https://verifik.co/en/pricing/).

## When Verifik is not the right choice

- **The country or record is not in the catalog.** Coverage is not the same everywhere, so check it first.
- **You need GPS tracking, routes or vehicle diagnostics.** SmartFleet checks documents and records, not location.
- **You need continuous fleet monitoring outside Colombia.** Other countries offer single vehicle or driver checks.
- **You need a decision made for you.** Verifik returns data, scores and alerts. Your company decides whether to accept a person, company or vehicle.

## Common questions

### How do I start?

Create an account, get an [API token](/authentication/authentication), and follow the [Quickstart](/quickstart). If you don't write code, start with [SmartCheck](/smartcheck).

### Can AI assistants use Verifik directly?

Yes. Connect Claude, ChatGPT, Cursor, VS Code or another MCP client to `https://mcp.verifik.co/mcp`. Looking through the catalog and its prices is free. See [AI & MCP](/ai/mcp).

### Why do verifik.co and this site show different API counts?

The [pricing page](https://verifik.co/en/pricing/) counts every API with a price, including global services. This site counts the country endpoints documented here.
