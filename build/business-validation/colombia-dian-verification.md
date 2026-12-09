# Colombia DIAN Verification

> Validate Colombian companies' DIAN status with Verifik's KYB API. Connect with official sources and verify tax authority data in seconds.
> Canonical docs: https://docs.verifik.co/business-validation/colombia-dian-verification/

Verifik's DIAN Verification API helps you authenticate Colombian companies' tax authority status using official government data. It's designed to streamline your KYB (Know Your Business) processes, prevent fraud, and ensure you meet all regulatory requirements effortlessly.

We built this integration for businesses that need a fast, secure, and automated way to confirm the tax status and legitimacy of Colombian companies, partners, or vendors.

## What does this API validate?

Our API connects directly with official DIAN (Dirección de Impuestos y Aduanas Nacionales) records to validate:

-   **Company Name & NIT Number**: Supports *Número de Identificación Tributaria* (NIT).
-   **Tax Status**: Returns the company's registration status with DIAN.
-   **Company Match**: Confirms that the company information matches the NIT number and validates active tax responsibilities.

By verifying these details, you can be confident that the company you're dealing with is legitimate, properly registered with the tax authority, and has active tax responsibilities, significantly lowering the risk of fraud and ensuring compliance.

## API Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/company/dian
```

Same path on the app host: `GET https://verifik.app/v2/co/company/dian`.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `documentType` | string | Yes | Must be **`NIT`**. |
| `documentNumber` | string | Yes | Tax ID (NIT). Spaces are removed server-side; you may include or omit the verification digit. Minimum length **5** characters (API validation). |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/company/dian", {
  params: { documentType: "NIT", documentNumber: "901708460" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/company/dian"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "NIT", "documentNumber": "901708460"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

The API can return two types of successful responses (200):

1. **Company Response**: Standard company information
2. **Natural Person Response**: When the NIT belongs to a "persona natural" (natural person) registered in DIAN, the response includes additional name fields that are split by Verifik's internal functions.

#### 200 - Company

```json
{
  "data": {
    "date": "2025-10-10T16:49:00Z",
    "descripcion": "Los datos de la persona estan activos, es decir tiene vigentes sus responsabilidades ",
    "estado": "REGISTRO ACTIVO",
    "nombreRazon": "SAY SHANNON COLOMBIA SAS",
    "nit": "901708460"
  },
  "signature": {
    "dateTime": "October 10, 2025 4:49 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "5RCBO"
}
```

#### 200 - Natural Person

```json
{
  "data": {
    "date": "2026-01-20T22:07:00Z",
    "descripcion": "Los datos de la persona estan activos, es decir tiene vigentes sus responsabilidades ",
    "estado": "REGISTRO ACTIVO",
    "nombreRazon": "RODRIGUEZ MARTINEZ CARLOS ANDRES",
    "nit": "1234567890",
    "fullName": "CARLOS ANDRES RODRIGUEZ MARTINEZ",
    "firstName": "CARLOS ANDRES",
    "lastName": "RODRIGUEZ MARTINEZ",
    "arrayName": [
      "RODRIGUEZ",
      "MARTINEZ",
      "CARLOS",
      "ANDRES"
    ]
  },
  "signature": {
    "dateTime": "January 20, 2026 10:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "5SQEM"
}
```

#### 404

```json

{
    "code": "NotFound",
    "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [NIT]"
}
```
```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```
```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

### Notes

- **`GET` query only** — no body. Use **`Accept`** (not `Content-Type`) for JSON responses.
- Use a valid NIT string; the integration handles formatting and verification digit as returned by DIAN.
- **Name Splitting for Natural Persons**: When the response is for a "persona natural" (natural person), Verifik automatically splits the name from the `nombreRazon` field into `firstName`, `lastName`, `fullName`, and `arrayName` using internal functions. However, since the source data returns the name as a single field (`nombreRazon`), the splitting may not always be 100% accurate. The `nombreRazon` field always contains the original, unmodified name as returned by DIAN.

---

## Common Use Cases

-   **B2B Onboarding**: Verify companies instantly during partner or vendor registration.
-   **Financial Services**: Authenticate businesses before opening accounts or processing transactions.
-   **Compliance & Due Diligence**: Validate company tax status as part of your KYC/KYB workflows.
-   **E-commerce & Marketplaces**: Confirm business legitimacy and tax compliance before allowing companies to sell on your platform.

## Official Sources & Reliability

We connect directly with official DIAN (Colombia's tax authority) sources to ensure you receive verified, up-to-the-minute information.
Every query is handled with strict adherence to security and regulatory standards.

## Key Benefits

-   **Automated Compliance**: Streamline your KYB checks to prevent fraud without adding friction for your business partners.
-   **Instant Results**: Process verifications in seconds, perfect for real-time business onboarding.
-   **Trusted Data**: Rely on data sourced directly from official tax authority records.
-   **Easy Integration**: Connect easily via our REST API or use our compatible SDKs.

## Compliance & Security

We prioritize the safety of your data. Verifik uses advanced encryption (HTTPS/TLS 1.3) and strict privacy management standards to ensure confidentiality.
Our service is monitored 24/7 for availability and offers role-based access controls to keep your team's access secure.

## About Verifik

Verifik is a leading platform for identity verification, compliance, and fraud prevention across Latin America.
Our APIs automate KYC, KYB, AML, and biometric validation processes, connecting businesses with official data sources in Colombia, Mexico, Peru, Chile, Uruguay, Argentina, Brazil, and beyond.
