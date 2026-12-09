# Business Verification in Canada

> Validate Canadian companies with Verifik's KYB API. Connect with official sources and verify business data in seconds.
> Canonical docs: https://docs.verifik.co/business-validation/canada/

### Endpoint

**GET** `https://api.verifik.co/v2/ca/company`

Look up a Canadian legal entity in provincial business registries using business (company name) and province (two-letter code). Typical fields include business number, status, registry identifiers, and address. Use for KYB, vendor due diligence, and compliance.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `business` | `string` | Yes | — | Company name. Example: `BAI HENG PACKAGING SUPPLIES INC`. |
| `province` | `string` | Yes | — | Canadian province code. Example: `ON`. |

### Example Query

```json
{
  "business": "BAI HENG PACKAGING SUPPLIES INC",
  "province": "ON"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "business": "BAI HENG PACKAGING SUPPLIES INC",
    "businessNumber": "783439201",
    "businessType": "ONTARIO BUSINESS CORP.",
    "compayName": "BAI HENG PACKAGING SUPPLIES INC.",
    "province": "ON",
    "regOfficeCity": "Richmond Hill",
    "regOfficeProvince": "Ontario",
    "registryId": "2859292",
    "status": "Active",
    "statusDate": "2021-08-10"
  },
  "signature": {
    "dateTime": "October 10, 2025 4:19 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1J9CJ"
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

Verifik's Business Verification API helps you authenticate Canadian companies using official government data. It's designed to streamline your KYB (Know Your Business) processes, prevent fraud, and ensure you meet all regulatory requirements effortlessly.

We built this integration for businesses that need a fast, secure, and automated way to confirm the legitimacy of companies, partners, or vendors.

## What does this API validate?

Our API connects directly with official records to validate:

-   **Company Name & Business Number**: Supports Canadian business registry lookups by company name and province.
-   **Business Information**: Returns company name, business number, business type, status, registration details, and address.
-   **Company Match**: Confirms that the company information matches the business registry.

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

We connect directly with official Canadian government sources to ensure you receive verified, up-to-the-minute information.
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

Verifik is a leading platform for identity verification, compliance, and fraud prevention across Latin America and beyond.
Our APIs automate KYC, KYB, AML, and biometric validation processes, connecting businesses with official data sources in Colombia, Mexico, Peru, Chile, Uruguay, Argentina, Brazil, Canada, and beyond.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/ca/company
```

- Query params: `business`, `province`
