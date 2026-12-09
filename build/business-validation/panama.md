# Business Verification in Panama

> Look up Panamanian companies by RUC—legal name, status, representatives, and registry fields from official sources for KYB and due diligence.
> Canonical docs: https://docs.verifik.co/business-validation/panama/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/company`

Query Panama’s RUC (*Registro Único de Contribuyente*) registry. Send documentType (RUC), the company documentNumber, and the dv (verification digit). Typical uses include KYB, vendor onboarding, and compliance reviews when you need legal name, status, representatives, and key commercial fields in one HTTPS response.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Document type. Allowed value: RUC. Values: `RUC`. |
| `documentNumber` | `string` | Yes | — | Company identifier. Example: `155703400-2-2021`. |
| `dv` | `string` | Yes | — | Verification digit. Example: `39`. |

### Example Query

```json
{
  "documentType": "RUC",
  "documentNumber": "155703400-2-2021",
  "dv": "39"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "address": "PROVINCIA PANAMÁ",
    "businessName": "MATA ENTERPRISES, S.A.",
    "capital": "1,000.00",
    "currencyType": "Dólares americanos",
    "currentStatus": "DISUELTO",
    "documentNumber": "155703400-2-2021",
    "documentType": "RUC",
    "dv": "39",
    "folioOrFincaOrFicha": "(MERCANTIL) Folio Nº 126965 (S)",
    "idFolio": "1183912",
    "organizationType": "SOCIEDAD ANONIMA",
    "recordType": "Mercantil",
    "registrationDate": "13/03/1984",
    "representatives": {
      "director": "ABDIEL NU#EZ",
      "president": "JOSE ALBERTO RUIZ",
      "representative": "EL PRESIDENTE, EN SU AUSENCIA EL TESORERO O EL SECRETARIO.",
      "residentAgent": "JURGEN MOSSACK",
      "secretary": "LETICIA MONTOYA",
      "subscriber": "DIVA ARGELIS PATINO DE DONADO",
      "secretarioAsistente": "ABDIEL NU#EZ",
      "tesoreroAsistente": "CORNELIO MCKAY",
      "treasurer": "FRANCIS PEREZ",
      "vicePresident": "ABDIEL NU#EZ"
    },
    "status": "",
    "validity": "PERPETUA"
  },
  "signature": {
    "dateTime": "October 10, 2025 5:25 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1SPK4"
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
  "message": "documentType must be one of: [RUC]"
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

Verifik's Business Verification API helps you authenticate Panamanian companies using official government data. It's designed to streamline your KYB (Know Your Business) processes, prevent fraud, and ensure you meet all regulatory requirements effortlessly.

We built this integration for businesses that need a fast, secure, and automated way to confirm the legitimacy of companies, partners, or vendors.

## What does this API validate?

Our API connects directly with official records to validate:

-   **Company Name & RUC Number**: Supports *Registro Único de Contribuyente* (RUC).
-   **Business Information**: Returns company name, address, capital, organization type, registration date, and representatives.
-   **Company Status**: Provides current status, validity, and registration details.
-   **Company Match**: Confirms that the company information matches the RUC number.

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

We connect directly with official Panamanian government sources to ensure you receive verified, up-to-the-minute information.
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
Our APIs automate KYC, KYB, AML, and biometric validation processes, connecting businesses with official data sources in Colombia, Mexico, Peru, Chile, Uruguay, Argentina, Brazil, Panama, and beyond.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/pa/company
```

- Query params: `documentType`, `documentNumber`, `dv`
