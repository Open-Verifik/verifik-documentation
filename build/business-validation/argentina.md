# Business Verification in Argentina

> Validate Argentine companies with Verifik's KYB API. Connect with official sources and verify business data in seconds.
> Canonical docs: https://docs.verifik.co/business-validation/argentina/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/company`

Look up an Argentine company using documentType CUIT and documentNumber. Returns registration fields to support KYB, vendor screening, and compliance.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Document type. Allowed value: CUIT. Values: `CUIT`. |
| `documentNumber` | `string` | Yes | — | 11-digit CUIT without separators. Example: `33516727409`. |

### Example Query

```json
{
  "documentType": "CUIT",
  "documentNumber": "33516727409"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "businessName": "MERCADOLIBRE S.R.L.",
    "contractDate": "15-07-1999",
    "documentNumber": "30703088534",
    "documentType": "CUIT",
    "economicActivities": {
      "mainActivity": [
        {
          "code": "620900 (F-883)",
          "description": "SERVICIOS DE INFORMÁTICA N.C.P.",
          "startDate": "04/2015"
        }
      ],
      "secondaryActivity": [
        {
          "code": "731009 (F-883)",
          "description": "SERVICIOS DE PUBLICIDAD N.C.P.",
          "startDate": "12/2014"
        },
        {
          "code": "649999 (F-883)",
          "description": "SERVICIOS DE FINANCIACIÓN Y ACTIVIDADES FINANCIERAS N.C.P.",
          "startDate": "12/2014"
        },
        {
          "code": "829900 (F-883)",
          "description": "SERVICIOS EMPRESARIALES N.C.P.",
          "startDate": "12/2014"
        },
        {
          "code": "523090 (F-883)",
          "description": "SERVICIOS DE GESTIÓN Y LOGÍSTICA PARA EL TRANSPORTE DE MERCADERÍAS N.C.P.",
          "startDate": "08/2017"
        }
      ]
    },
    "legalForm": "S.R.L."
  },
  "signature": {
    "dateTime": "October 10, 2025 10:26 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "AXR7A"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

Verifik's Business Verification API helps you authenticate Argentine companies using official government data. It's designed to streamline your KYB (Know Your Business) processes, prevent fraud, and ensure you meet all regulatory requirements effortlessly.

We built this integration for businesses that need a fast, secure, and automated way to confirm the legitimacy of companies, partners, or vendors.

## What does this API validate?

Our API connects directly with official records to validate:

-   **Company Name & CUIT Number**: Supports *Código Único de Identificación Tributaria* (CUIT).
-   **Business Information**: Returns company name, legal form, contract date, and economic activities.
-   **Economic Activities**: Provides main and secondary activity codes and descriptions.
-   **Company Match**: Confirms that the company information matches the CUIT number.

By verifying these details, you can be confident that the company you're dealing with is legitimate and properly registered, significantly lowering the risk of fraud and ensuring compliance.

## API Reference

### Notes

- `documentNumber` must be 11 digits without hyphens.

---

## Common Use Cases

-   **B2B Onboarding**: Verify companies instantly during partner or vendor registration.
-   **Financial Services**: Authenticate businesses before opening accounts or processing transactions.
-   **Compliance & Due Diligence**: Validate company information as part of your KYC/KYB workflows.
-   **E-commerce & Marketplaces**: Confirm business legitimacy before allowing companies to sell on your platform.

## Official Sources & Reliability

We connect directly with official Argentine government sources to ensure you receive verified, up-to-the-minute information.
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

Verifik is a leading platform for identity verification, compliance, and fraud prevention across Latin America.
Our APIs automate KYC, KYB, AML, and biometric validation processes, connecting businesses with official data sources in Colombia, Mexico, Peru, Chile, Uruguay, Argentina, and beyond.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/ar/company
```

- Query params: `documentType`, `documentNumber`
