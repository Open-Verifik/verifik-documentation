# Business Verification in Spain

> Validate Spanish companies with Verifik's KYB API. Connect with official sources and verify business data in seconds.
> Canonical docs: https://docs.verifik.co/business-validation/spain/

### Endpoint

**GET** `https://api.verifik.co/v2/es/company`

Look up a Spanish legal entity using documentNumber (company tax identifier, e.g. CIF). Returns core registration-oriented fields to support KYB, vendor screening, and compliance.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Document type (CIF or NIF). |
| `documentNumber` | `string` | Yes | — | Company identifier. Example: `33011826`. |

### Example Query

```json
{
  "documentType": "CIF",
  "documentNumber": "33011826"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "address": "C/ MATEMATICO PEDRAYES, 23 33005, OVIEDO, ASTURIAS",
    "businessName": "SERESCO SA.",
    "cnae": "6209 Otros servicios relacionados con las tecnologías de la información y la informática",
    "constitutionDate": "",
    "documentNumber": "33011826",
    "documentType": "CIF",
    "legalForm": "SOCIEDAD ANONIMA",
    "phone": "985235364",
    "sic": "7379 Servicios relacionados con computación SC",
    "socialObject": ""
  },
  "signature": {
    "dateTime": "May 18, 2026 10:30 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "BC529"
}
```

#### 400

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [NIF,CIF]"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

Verifik's Business Verification API helps you authenticate Spanish companies using official government data. It's designed to streamline your KYB (Know Your Business) processes, prevent fraud, and ensure you meet all regulatory requirements effortlessly.

We built this integration for businesses that need a fast, secure, and automated way to confirm the legitimacy of companies, partners, or vendors.

## What does this API validate?

Our API connects directly with official records to validate:

-   **Company Name & Identifier**: Supports Spanish company identifiers (CIF/NIF).
-   **Business Information**: Returns company name and status.
-   **Company Match**: Confirms that the company information matches the identifier.

By verifying these details, you can be confident that the company you're dealing with is legitimate and properly registered, significantly lowering the risk of fraud and ensuring compliance.

## API Reference

### Notes

- Contact support for full dataset fields.

---

## Common Use Cases

-   **B2B Onboarding**: Verify companies instantly during partner or vendor registration.
-   **Financial Services**: Authenticate businesses before opening accounts or processing transactions.
-   **Compliance & Due Diligence**: Validate company information as part of your KYC/KYB workflows.
-   **E-commerce & Marketplaces**: Confirm business legitimacy before allowing companies to sell on your platform.

## Official Sources & Reliability

We connect directly with official Spanish government sources to ensure you receive verified, up-to-the-minute information.
Every query is handled with strict adherence to security and regulatory standards.

## Key Benefits

-   **Automated Compliance**: Streamline your KYB checks to prevent fraud without adding friction for your business partners.
-   **Instant Results**: Process verifications in seconds, perfect for real-time business onboarding.
-   **Trusted Data**: Rely on data sourced directly from official records.
-   **Easy Integration**: Connect easily via our REST API or use our compatible SDKs.

## Compliance & Security

We prioritize the safety of your data. Verifik uses advanced encryption (HTTPS/TLS 1.3) and strict privacy management standards to ensure confidentiality.
Our service is monitored 24/7 for availability and offers role-based access controls to keep your team's access secure.

## About Verifik

Verifik is a leading platform for identity verification, compliance, and fraud prevention across Latin America and Europe.
Our APIs automate KYC, KYB, AML, and biometric validation processes, connecting businesses with official data sources in Colombia, Mexico, Peru, Chile, Uruguay, Argentina, Brazil, Spain, and beyond.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/es/company
```

- Query params: `documentType`, `documentNumber`
