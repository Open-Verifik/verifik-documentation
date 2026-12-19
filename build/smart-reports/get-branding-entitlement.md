# Get branding entitlement

> Check whether the authenticated account includes white-label SmartReport branding or incurs the per-report add-on fee
> Canonical docs: https://docs.verifik.co/smart-reports/get-branding-entitlement/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/branding-entitlement`

Free, read-only check that tells you whether hiding Verifik branding on Verifik Default (system_dossier) reports is included in your plan or charged per live report.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Sample Responses

#### 200

```json
{
  "data": {
    "included": false,
    "addonUsd": 1,
    "baseAddonUsd": 1,
    "isSandbox": false
  }
}
```

#### 401

```json
{
  "message": "Unauthorized"
}
```

## Response Fields

| Field | Type | Description |
| --- | --- | --- |
| `data.included` | `boolean` | `true` when your active plan includes white-label branding (`$0.00 / report`). |
| `data.addonUsd` | `number` | Effective add-on charge per live report in USD when `systemBranding.hideVerifikBranding` is `true` (`0` when included or in Sandbox). |
| `data.baseAddonUsd` | `number` | Standard PAYG / Starter white-label add-on price (`1.00` USD per report). |
| `data.isSandbox` | `boolean` | `true` when called in Sandbox mode (white-label previews and sample PDFs are always `$0.00`). |

## Billing Rules

- **Free & read-only:** Calling this endpoint never deducts credits.
- **Included plans:** Accounts with an active `whiteLabel` add-on (`smartBasic`, `smartPlus`, `smartBusiness`, `smartEnterprise`, and yearly equivalents) can set `hideVerifikBranding: true` at **`$0.00 / report`**.
- **Starter / PAYG accounts:** Keeping Verifik branding is free (`$0.00`). Enabling `systemBranding.hideVerifikBranding: true` charges **`+$1.00 USD / report` exactly once** on the first live PDF generation, download, email send, or signed link (`whiteLabelChargedAt`). Subsequent downloads/sends of the same report do not charge again.
- **Preview & Sandbox:** Always **`$0.00`**, even when `hideVerifikBranding: true`.
