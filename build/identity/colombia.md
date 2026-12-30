# Colombia ID Verification API (cédula / Registraduría)

> Verify a Colombian cédula against Registraduría records with the Verifik ID verification API.
> Canonical docs: https://docs.verifik.co/identity/colombia/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula`

Verify Colombian citizens and migrants in real time against official Registraduría Nacional del Estado Civil records. Supports Cédula de Ciudadanía (CC) and Permiso por Protección Temporal (PPT). POST with the same fields is also supported.

- Official Registraduría Source
- Law 1581 of 2012 Compliant
- Also supports POST /v2/co/cedula

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | **`CC`** (Cédula de Ciudadanía) or **`PPT`** (Permiso por Protección Temporal) only (not `NIT` or `CE`). Values: `CC`, `PPT`. |
| `documentNumber` | `string` | Yes | — | **5–10** characters (API validation). Enter digits only without spaces or periods. Example: `123456789`. |

Same path is also reachable at `GET https://verifik.app/v2/co/cedula`. `POST` with the same fields is also supported.

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200 OK

Verified identity returned from Registraduría records.

```json
{
  "data": {
    "arrayName": [
      "MARIA",
      "ELENA",
      "LOPEZ",
      "GARCIA"
    ],
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "MARIA ELENA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "lastName": "LOPEZ GARCIA"
  },
  "signature": {
    "dateTime": "October 8, 2025 8:21 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "I70IL"
}
```

#### 404 Not Found

No matching record found in the official registry.

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 Missing Type

Missing required documentType query parameter.

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

#### 409 Invalid Type

Unsupported documentType value supplied.

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,PPT]"
}
```

#### 409 Missing Number

Missing required documentNumber query parameter.

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

See the product page: [Colombia KYC API](https://verifik.co/en/colombia-kyc-api/).

Verifik's Identity Verification API helps you authenticate Colombian citizens using official government data. It's designed to streamline your KYC (Know Your Customer) processes, prevent fraud, and ensure you meet all regulatory requirements effortlessly.

We built this integration for businesses that need a fast, secure, and automated way to confirm the true identity of users, employees, or customers.

## What does this API validate?

Our API connects directly with official records to validate:

-   **Full Name & ID Number**: Returns `documentType`, `documentNumber`, `firstName`, `lastName`, `fullName`, and `arrayName` for **CC**, **CE**, **PPT**, **NIT**, and **PEP**.
-   **Official Record Verification**: Confirms the identity against official national civil and public records.
-   **Need Expedition Date or Extended Fields?**: This endpoint does not return `expeditionDate`. For issue date or extended CC data use `/v2/co/cedula/extra` or `/v2/co/cedula/premium`; for foreign ID immigration status use `/v2/co/foreigner-id/ce` or `/v2/co/foreigner-id/ppt`.
-   **Identity Match**: Confirms that the name provided matches the ID number.

By verifying these details, you can be confident that the person you're dealing with is real and holds a valid document, significantly lowering the risk of impersonation and fraud.

### Notes

- Use `documentType=CC` for citizenship card; `PPT` for Temporary Protection Permit.
- Same path: `GET https://verifik.app/v2/co/cedula`. **`POST`** with the same fields is also supported.

---

## Common Use Cases

-   **Fintech & Banking**: Verify identities instantly during account opening or loan applications.
-   **E-commerce & Delivery**: Authenticate users and couriers before they become active on your platform.
-   **HR & Recruitment**: Validate candidate documents as part of your hiring workflow.
-   **Insurance & Healthcare**: Confirm identities before issuing policies or providing medical benefits.

## Official Sources & Reliability

We connect directly with Colombia's *Registraduría Nacional del Estado Civil* to ensure you receive verified, up-to-the-minute information.
Every query is handled with strict adherence to security and regulatory standards, including:

-   **Law 1581 of 2012** (Personal Data Protection)
-   **KYC/AML Circulars** from the UIAF and Financial Superintendence of Colombia

## Key Benefits

-   **Automated Compliance**: Streamline your KYC checks to prevent fraud without adding friction for your users.
-   **Instant Results**: Process verifications in seconds, perfect for real-time digital onboarding.
-   **Trusted Data**: Rely on data sourced directly from the Colombian government.
-   **Easy Integration**: Connect easily via our REST API or use our compatible SDKs.

## Compliance & Security

We prioritize the safety of your data. Verifik uses advanced encryption (HTTPS/TLS 1.3) and strict privacy management standards to ensure confidentiality.
Our service is monitored 24/7 for availability and offers role-based access controls to keep your team's access secure.

## About Verifik

Verifik is a leading platform for identity verification, compliance, and fraud prevention across Latin America.
Our APIs automate KYC, KYB, AML, and biometric validation processes, connecting businesses with official data sources in Colombia, Mexico, Peru, Chile, Uruguay, and beyond.

## Related APIs

Explore other verification services in the Colombian ecosystem:

-   [**INPEC Background Check**](/background-check/colombia-inpec): Verify criminal records and judicial history.
-   [**SIGEP Public Servant Verification**](/legal/sigep-public-servant-by-number): Validate public employment status.
-   [**RUNT Vehicle Validation**](/vehicle-validation/colombia/runt-vehicle-by-plate): Check vehicle history and ownership.

## Frequently Asked Questions (FAQ)

  Is this API compliant with Colombian data protection laws?

    Yes, Verifik complies with **Law 1581 of 2012 (Habeas Data)** and adheres to KYC/AML regulations set by the UIAF and Financial Superintendence. We ensure all data is processed securely and with proper authorization.

  What document types can be verified?

    The API supports **Cédula de Ciudadanía (CC)** for Colombian citizens and **Permiso por Protección Temporal (PPT)** for Venezuelan migrants.

  Is the data retrieved in real-time?

    Yes, our API connects directly to official government sources to provide **real-time** and up-to-date information, ensuring you always have the latest status of an identity.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula
```

- Headers: `Accept: application/json`, `Authorization: Bearer <token>`
- Required query params: `documentType` (`CC` | `PPT`), `documentNumber` (5–10 characters, no spaces or periods).
