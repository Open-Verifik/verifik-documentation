# 🇺🇸 United States - Vehicle Information

> Temporarily unavailable — use U.S. vehicle lookup by VIN instead
> Canonical docs: https://docs.verifik.co/vehicle-validation/united-states/vehicle-information/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/vehicle`

This route previously accepted plate and state query parameters. Prefer the VIN endpoint while plate lookup remains offline.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

> **INFO: Temporarily unavailable**
U.S. vehicle lookup by **license plate and state** (`GET /v2/usa/vehicle`) is temporarily disabled and is not available for new integrations.

Use **Vehicle by VIN** instead:

- **[United States - Vehicle by VIN](/vehicle-validation/united-states/vehicle-by-vin)** — `GET /v2/usa/vehicle-by-vin`

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/usa/vehicle
```
