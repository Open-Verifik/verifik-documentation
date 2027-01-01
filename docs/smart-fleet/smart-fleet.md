---
id: smart-fleet
title: "SmartFleet: Vehicle and Driver Monitoring for Fleets"
sidebar_label: SmartFleet
description: SmartFleet rechecks a fleet's vehicles and drivers in Colombia on a schedule and alerts you about SOAT, technical inspection, traffic fines and driver licenses.
slug: /smart-fleet
keywords:
  - fleet compliance monitoring
  - SOAT expiry alerts
  - driver license monitoring
  - traffic fine alerts
  - Colombia fleet verification
---

# SmartFleet

**SmartFleet is Verifik's monitoring product for vehicles and drivers.** You register a fleet once, choose what to watch, and SmartFleet repeats the checks on a schedule and alerts you when something needs attention: insurance or a technical inspection about to expire, a new traffic fine, a change of owner, a new insurance claim, or a problem with a driver's license.

It is made for companies that depend on many vehicles and drivers: ride-hailing and taxi platforms, logistics and delivery companies, vehicle rental, and any business that runs its own fleet.

**Live country:** Colombia. In other countries, use the [vehicle](/vehicle-validation) and [driver](/driver-validation) APIs for single checks.

## What SmartFleet checks

| Check | Applies to | You provide | You are alerted when |
| --- | --- | --- | --- |
| Mandatory insurance (SOAT) | Vehicle | Plate and owner's document, or VIN | It is about to expire or has expired |
| Technical inspection (RTM) | Vehicle | Plate and owner's document, or VIN | It is about to expire or has expired |
| Traffic fines | Vehicle | Plate | A new fine appears or an amount changes |
| Insurance claims | Vehicle | Plate | A new claim appears |
| Ownership | Vehicle | Plate | The owner changes |
| Driver license | Driver | Driver's document | It is about to expire or has expired |
| Traffic fines | Driver | Driver's document | A new fine appears or an amount changes |

SOAT and RTM come from the same check, so watching both does not cost twice. The ownership check needs a paid plan and approval from Verifik.

## How it works

1. **Add your fleet.** Register vehicles and drivers in the dashboard or through the API, and organize them in groups if you need to.
2. **Create watch rules.** A rule covers one vehicle or driver, a group, or the whole fleet. Choose daily, weekly, every two weeks, monthly, or your own interval from 1 to 90 days.
3. **Receive alerts.** Choose in-app, email, webhook, SMS or WhatsApp for each rule.

The first check records the starting point. Fines, claims and owners that already existed do not create alerts, but insurance, an inspection or a license that is expired or close to expiring does.

## What it costs

SmartFleet has no separate subscription and no monitoring fee. Each check uses your Verifik credits at the price of your plan. You can see an estimate before you save a rule.

| Plan | Vehicles and drivers you can monitor |
| --- | ---: |
| Pay-as-you-go | 50 |
| SmartBasic | 100 |
| SmartPlus | 500 |
| SmartBusiness | 2,500 |
| SmartEnterprise | 10,000 |

See [Plans & Pricing](/plans-and-pricing) for plan prices and the [Billing Policy](/legal/billing-policy) for when a check is charged.

## Connect SmartFleet to your systems

- **Webhooks:** every alert can reach your server as a `fleet_alert_*` event. See [SmartFleet webhooks](/resources/smart-fleet-webhooks).
- **AI assistants:** the [Verifik MCP server](/ai/mcp) can list your vehicles and drivers, watch rules and alerts.
- **REST API:** fleets, rules and alerts are available under `https://api.verifik.co/v2` with your [API token](/authentication/authentication).

## Common questions

### Does SmartFleet track where vehicles are?

No. SmartFleet checks documents, fines, claims and ownership. It does not provide GPS location, routes, fuel or engine data, so it works alongside a tracking system and does not replace one.

### Do I need SmartFleet for a single check?

No. To look up one vehicle or driver once, call the [Colombia vehicle APIs](/vehicle-validation/colombia) directly. For a file with many vehicles that you check once, use [SmartBatch](/smart-batch). SmartFleet is for checks that must repeat.

### Can I try it without spending credits?

Yes. With your account in Sandbox Mode, SmartFleet uses example data and does not charge credits.

## Related pages

- [Colombia vehicle APIs](/vehicle-validation/colombia)
- [Driver validation](/driver-validation)
- [When to use Verifik](/when-to-use-verifik)
