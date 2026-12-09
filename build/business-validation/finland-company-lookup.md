# Finland — Business & Corporate Registry Lookup (KYB)

> The Finland Business & Corporate Registry Lookup verifies a legal entity against the official business registry. Send the corporate registration or tax identifier (Y-tunnus / FI_VAT) as `documentNumber`. Use it for KYB onboarding, vendor due diligence, and supplier screening.
> Canonical docs: https://docs.verifik.co/business-validation/finland-company-lookup/

The **Finland Business & Corporate Registry Lookup** verifies a legal entity against the official business registry. Send the corporate registration or tax identifier (Y-tunnus / FI_VAT) as `documentNumber`. Use it for KYB onboarding, vendor due diligence, and supplier screening.

`documentNumber` is required. `documentType` is optional. When you send it, use the identifier family (for example `YTUNNUS`) so the registry can tell multi-number countries apart.

## What the registry returns

- Legal business name
- Registration status
- Incorporation date
- Tax or registration identifier
- Registered address

## Use cases

- Onboard a vendor or counterparty in Finland before the first payment.
- Confirm the legal name and registration status printed on a contract or invoice.
- Collect the incorporation date, tax identifier, and registered address for a KYB file.

---

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/fi/company
```

Query the official business registry of Finland with `documentNumber` and an optional `documentType`. A successful payload includes the legal business name, registration status, incorporation date, the tax identifier (Y-tunnus / FI_VAT), and the registered address. Run it in a KYB onboarding or vendor due-diligence workflow. The sample below shows those fields. Live values, including the wording of `status`, come from the registry.

### Headers

| Name | Value | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Request payload format |
| Accept | `application/json` | Response format |
| Authorization | `Bearer <your_token>` | Client JWT authentication token |

### Parameters

| Name | Type | Required | Example | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Yes** | `0112038-9` | Official corporate registration number or tax ID (Y-tunnus / FI_VAT). |
| `documentType` | string | No | `YTUNNUS` | Corporate document type or registry prefix. Accepted examples: `YTUNNUS`, `FI_VAT`. Omit it to send only the official number. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/fi/company",
  params: {
    documentType: "YTUNNUS",
    documentNumber: "0112038-9",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/fi/company"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentType": "YTUNNUS",
    "documentNumber": "0112038-9",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/fi/company?documentType=YTUNNUS&documentNumber=0112038-9" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Record found)

```json
{
  "data": {
    "documentType": "YTUNNUS",
    "documentNumber": "0112038-9",
    "businessName": "Example Oy",
    "status": "ACTIVE",
    "incorporationDate": "2014-03-18",
    "taxIdentifier": "0112038-9",
    "address": {
      "line1": "1 Example Street",
      "locality": "Helsinki",
      "postalCode": "00100",
      "country": "Finland"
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

---

### Notes

- **Identifier format.** The Y-tunnus is 7 digits, a hyphen, and a check digit (for example 0112038-9). A Finnish VAT number is the prefix FI plus 8 digits. Keep the hyphen when you send a Y-tunnus.
- Corporate document type or registry prefix. Accepted examples: `YTUNNUS`, `FI_VAT`. Omit it to send only the official number.
- The status label in the sample illustrates the field. The live registry returns its own label, which may be a local-language status.
- Send `documentNumber` and, when you need to name the identifier family, `documentType`. Those are the client parameters for this route.
- The JSON sample is an illustration of the fields above. A live call returns the registry record for the identifier you send.

---

## Sandbox

With the account in sandbox mode, the same parameters exercise this route. The table describes the response documented for each case.

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| **Identifier on file** | `documentType: "YTUNNUS"`, `documentNumber: "0112038-9"` | 200 with legal name, status, identifier, and address or identity attributes when the source holds the number. |
| **Missing documentNumber** | Omit `documentNumber` | 409 `MissingParameter` when `documentNumber` is omitted. |
| **Unknown number** | `documentNumber: "000000000"` | 404 `NotFound` when the registry has no record for that number. |

401 when the bearer token is missing or rejected.
