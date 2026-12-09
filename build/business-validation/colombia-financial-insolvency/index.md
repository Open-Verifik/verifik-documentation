# Colombia — Financial insolvency and liquidation

> Screen Superintendencia Financiera concordato and liquidation records. A clean miss is HTTP 200 with inConcordatoOrLiquidation false.
> Canonical docs: https://docs.verifik.co/business-validation/colombia-financial-insolvency/

### Endpoint

**GET** `https://api.verifik.co/v2/co/superfinanciera/concordatos`

A hit includes status, entityType, and inConcordatoOrLiquidation true. A clean miss keeps HTTP 200 and sets the flag false.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <yourtoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | NIT or person number. Alias nit. Required if no name is sent. Example: `900123456`. |
| `businessName` | `string` | Conditional | — | Name. Aliases companyName and fullName. Required if no number is sent. Example: `EJEMPLO SAS`. |
| `documentType` | `string` | No | — | Optional: NIT, CC, CE, PAS, TI. |

### Example Query

```json
{
  "documentNumber": "860000001",
  "businessName": "EJEMPLO SAS",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200 (Record found)

```json
{
  "data": {
    "documentNumber": "860000001",
    "businessName": "FINANCIERA EJEMPLO SA",
    "inConcordatoOrLiquidation": true,
    "status": "EN LIQUIDACION FORZOSA ADMINISTRATIVA",
    "entityType": "Sociedad comisionista"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing parameter)

```json
{
  "code": "MissingParameter",
  "message": "missing parameter"
}
```

#### 200 (No match)

```json
{
  "data": {
    "documentNumber": "800000111",
    "matches": [],
    "inConcordatoOrLiquidation": false,
    "status": "ACTIVA / SIN PROCESO DE CONCORDATO O LIQUIDACION"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 401 (Unauthorized)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Source unavailable)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

The **financial insolvency** lookup reads Superintendencia Financiera concordato and liquidation rows. Send a NIT or a name. `inConcordatoOrLiquidation` is true only when a proceeding is on file. A company with no proceeding is still HTTP 200, with the flag false and a status that says there is no concordato or liquidation. This route does not use 404 for that clean miss.

## What the call returns

- `inConcordatoOrLiquidation`
- `status` and `entityType`
- `matches` — empty on a clean miss

## Use cases

- Stop onboarding a financial entity already in liquidation.
- Keep a clean financial screen as 200.
- Search by NIT or legal name.

---

## API Reference

### Notes

- A clean miss is HTTP 200 with `inConcordatoOrLiquidation` false.
- Send a number or a name.
- Do not map that 200 to 404.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `documentNumber: "860000001"` | 200 with inConcordatoOrLiquidation true on a hit. |
| Missing required value | Omit number and name | 409 when no search value is sent. |
| Unknown value | `documentNumber: "800000111"` | 200 with inConcordatoOrLiquidation false. A clean miss is not 404. |

401 when the bearer token is missing or rejected.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/superfinanciera/concordatos
```

- Query params: `documentNumber`, `businessName`, `documentType`
