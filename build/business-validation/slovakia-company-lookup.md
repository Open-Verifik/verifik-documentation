# Slovakia — Business & Corporate Registry Lookup (KYB)

> The Slovakia Business & Corporate Registry Lookup verifies a legal entity against the official business registry. Send the corporate registration or tax identifier (IČO) as `documentNumber`. Use it for KYB onboarding, vendor due diligence, and supplier screening.
> Canonical docs: https://docs.verifik.co/business-validation/slovakia-company-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/sk/company`

Query the official business registry of Slovakia with documentNumber and an optional documentType. A successful payload includes the legal business name, registration status, incorporation date, the tax identifier (IČO), and the registered address. Run it in a KYB onboarding or vendor due-diligence workflow. The sample below shows thos…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <yourtoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Official corporate registration number or tax ID (IČO). Example: `31333532`. |
| `documentType` | `string` | No | — | Corporate document type or registry prefix. Accepted examples: ICO. Omit it to send only the official number. |

### Example Query

```json
{
  "documentType": "ICO",
  "documentNumber": "31333532"
}
```

### Sample Responses

#### 200 (Record found)

```json
{
  "data": {
    "documentType": "ICO",
    "documentNumber": "31333532",
    "businessName": "Example s.r.o.",
    "status": "ACTIVE",
    "incorporationDate": "2014-03-18",
    "taxIdentifier": "31333532",
    "address": {
      "line1": "1 Example Street",
      "locality": "Bratislava",
      "postalCode": "811 01",
      "country": "Slovakia"
    }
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
  "message": "missing documentNumber"
}
```

#### 404 (Not found)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (Unauthorized)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Registry unavailable)

```json
{
  "code": "InternalServerError",
  "message": "The official registry is temporarily unavailable. Please retry shortly."
}
```

The **Slovakia Business & Corporate Registry Lookup** verifies a legal entity against the official business registry. Send the corporate registration or tax identifier (IČO) as `documentNumber`. Use it for KYB onboarding, vendor due diligence, and supplier screening.

`documentNumber` is required. `documentType` is optional. When you send it, use the identifier family (for example `ICO`) so the registry can tell multi-number countries apart.

## What the registry returns

- Legal business name
- Registration status
- Incorporation date
- Tax or registration identifier
- Registered address

## Use cases

- Onboard a vendor or counterparty in Slovakia before the first payment.
- Confirm the legal name and registration status printed on a contract or invoice.
- Collect the incorporation date, tax identifier, and registered address for a KYB file.

---

## API Reference

### Notes

- **Identifier format.** The IČO is 8 digits. Send digits only, without spaces.
- Corporate document type or registry prefix. Accepted examples: `ICO`. Omit it to send only the official number.
- The status label in the sample illustrates the field. The live registry returns its own label, which may be a local-language status.
- Send `documentNumber` and, when you need to name the identifier family, `documentType`. Those are the client parameters for this route.
- The JSON sample is an illustration of the fields above. A live call returns the registry record for the identifier you send.

---

## Sandbox

With the account in sandbox mode, the same parameters exercise this route. The table describes the response documented for each case.

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| **Identifier on file** | `documentType: "ICO"`, `documentNumber: "31333532"` | 200 with legal name, status, identifier, and address or identity attributes when the source holds the number. |
| **Missing documentNumber** | Omit `documentNumber` | 409 `MissingParameter` when `documentNumber` is omitted. |
| **Unknown number** | `documentNumber: "000000000"` | 404 `NotFound` when the registry has no record for that number. |

401 when the bearer token is missing or rejected.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/sk/company
```

- Query params: `documentNumber`, `documentType`
