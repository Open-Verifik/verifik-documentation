---
id: when-to-use-verifik
title: "When to Use Verifik: Products, Coverage and Limits"
sidebar_label: When to use Verifik
description: Find the Verifik product for your case, see which countries each type of check covers, how pricing works, and when Verifik is not the right choice.
slug: /when-to-use-verifik
keywords:
  - choose identity verification API
  - KYC and KYB API coverage
  - Latin America verification API
  - Verifik products
---

# When to Use Verifik

Verifik checks people, companies, vehicles and documents through one account. Its widest coverage is in Latin America, with Colombia as the deepest country. You can use it from a dashboard, a hosted flow, a REST API, or an AI assistant through MCP.

Use this page to decide whether Verifik fits your case and where to start.

## Find the right product

| You need to | Use | Start here |
| --- | --- | --- |
| Check a person's identity document against a registry | SmartCheck and the identity APIs | [Identity APIs](/identity-validation) |
| Register new customers with document, face and database checks | SmartEnroll | [SmartEnroll](/smartenroll) |
| Verify that a company exists and who represents it (KYB) | Business APIs | [KYB guide](/business-validation/kyb-business-verification-guide) |
| Look up a vehicle by plate or VIN | Vehicle APIs | [Vehicle APIs](/vehicle-validation) |
| Keep watching a fleet's insurance, inspections, fines and licenses | SmartFleet (Colombia) | [SmartFleet](/smart-fleet) |
| Screen people or companies against sanctions and background lists | Background check APIs | [Background checks](/background-check) |
| Detect a photographed, printed or edited identity document | Document Liveness | [Document Liveness](/resources/document-liveness) |
| Confirm that a real person is in front of the camera | Face Liveness, iBeta Level 2 | [Biometrics](/biometrics) |
| Read the fields of an identity document | SmartScan | [SmartScan](/smart-scan) |
| Let users sign in without a password | SmartAccess | [SmartAccess](/smartaccess) |
| Run the same check on a file with many rows | SmartBatch | [SmartBatch](/smart-batch) |
| Combine several checks in one scored report | SmartReports | [SmartReports](/smart-reports) |
| Let an AI assistant run checks | Verifik MCP | [AI & MCP](/ai/mcp) |

## Where each type of check is available

| Type of check | Countries documented here |
| --- | --- |
| Vehicles | Argentina, Bolivia, Brazil, Canada, Chile, Colombia, Costa Rica, Ecuador, Mexico, Paraguay, Peru, Spain, United States |
| Driver licenses | Canada, Chile, Colombia, Peru, United States |
| Identity | 29 countries, including Argentina, Brazil, Chile, Colombia, Mexico, Peru, Spain and the United States |
| Companies | 39 countries and territories, plus EU VAT and global company identifiers |
| Background and sanctions | 39 countries, plus European Union and global lists |

The information returned changes by country, and some checks cover only a state or a city. Look for your country in [SmartCheck](/smartcheck) before you decide.

## How pricing works

- You can start with pay-as-you-go: no monthly fee and a minimum top-up of $10.
- Registry checks start at $0.05 per call, and the median list price is $0.30.
- Paid plans lower the price of most calls.
- Prices are public. See [Plans & Pricing](/plans-and-pricing) and the [price of each API](https://verifik.co/en/pricing/).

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
