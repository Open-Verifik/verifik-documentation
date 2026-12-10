# Colombia Legal Invoicer Verification

> Validate legal invoicer registration in DIAN for Colombian companies with Verifik's KYB API.
> Canonical docs: https://docs.verifik.co/business-validation/colombia-legal-invoicer-verification/

### Endpoint

**GET** `https://api.verifik.co/v2/co/company/dian/invoicer`

Verify whether a Colombian company is registered as an authorized electronic invoicer (facturador electrónico) with DIAN by NIT.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Must be NIT. |
| `documentNumber` | `string` | Yes | — | Tax ID (NIT). Spaces are removed server-side; you may include or omit the verification digit. Minimum length 5 characters (API validation). Example: `901708460`. |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "901708460"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentNumber": "901708460",
    "documentType": "NIT",
    "email": "billing@example-company.com",
    "nit": "901708460"
  },
  "signature": {
    "dateTime": "October 10, 2025 5:11 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "JS4GP"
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

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 409 (3)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

Verifik's Legal Invoicer Verification API helps you validate whether a Colombian company has a legal invoicer registered in DIAN (Dirección de Impuestos y Aduanas Nacionales). It's designed to streamline your KYB (Know Your Business) processes, prevent fraud, and ensure you meet all regulatory requirements effortlessly.

We built this integration for businesses that need a fast, secure, and automated way to confirm the invoicer registration status of Colombian companies, partners, or vendors.

## What does this API validate?

Our API connects directly with official DIAN records to validate:

-   **Company NIT & electronic invoicing (facturación electrónica) registration**: Supports *Número de Identificación Tributaria* (NIT).
-   **Invoicer contact**: Returns the registered invoicer **email** and related fields when DIAN exposes them.
-   **Registration check**: Confirms that the entity appears in DIAN’s **legal invoicer** dataset for electronic invoicing (distinct from general taxpayer status — see [Colombia DIAN Verification](./colombia-dian-verification.mdx)).

By verifying these details, you can be confident that the company you're dealing with has proper invoicing capabilities and is compliant with DIAN requirements, significantly lowering the risk of fraud and ensuring compliance.

## API Reference

### Notes

- **`GET` query only** — no body. Use **`Accept`** (not `Content-Type`) for JSON responses.
- This route returns **legal invoicer / e-invoicing registration** data (e.g. **email** when available). For **general taxpayer** status and obligations, use **[Colombia DIAN Verification](./colombia-dian-verification.mdx)** (`GET /v2/co/company/dian`).
- **404** may occur when DIAN does not return invoicer **email** for that NIT (see integration logic).

---

## Common Use Cases

-   **B2B Onboarding**: Verify companies instantly during partner or vendor registration.
-   **Financial Services**: Authenticate businesses before opening accounts or processing transactions.
-   **Compliance & Due Diligence**: Validate company invoicer registration as part of your KYC/KYB workflows.
-   **E-commerce & Marketplaces**: Confirm business invoicing capabilities before allowing companies to sell on your platform.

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

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/company/dian/invoicer
```

- Query params: `documentType`, `documentNumber`
