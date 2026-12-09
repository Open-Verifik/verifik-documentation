# Business Verification in Mexico

> Validate Mexican companies with Verifik's KYB API. Connect with official sources and verify business data in seconds.
> Canonical docs: https://docs.verifik.co/business-validation/mexico/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/company`

Catalog name: Mexico - Mexican Business Verification (mexico_api_company). This endpoint looks up a Mexican legal entity by its FME (*Folio Mercantil Electrónico*) identifier. documentType must be FME (not RFC). Send documentType=FME and documentNumber on GET to retrieve official registration details such as legal business name and cit…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Document type. Allowed value: FME. Values: `FME`. |
| `documentNumber` | `string` | Yes | — | FME identifier (e.g., N-2021007002). |

### Example Query

```json
{
  "documentType": "FME",
  "documentNumber": "N-2021007002"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "business": "AMASIJO INSUMOS",
    "city": "CHIHUAHUA",
    "detail": {
      "acts": [
        {
          "act": "Constitución de Sociedad por Acciones Simplificada",
          "documentNumber": "",
          "entryDate": "09/02/2021",
          "modality": "Inscripción vía web inmediata",
          "nci": "202100022232",
          "preCodedForm": "M47 - Constitución de Sociedad por Acciones Simplificada",
          "registrationDate": "09/02/2021"
        }
      ],
      "businessLine": "",
      "companyDuration": "INDEFINIDA",
      "corporatePurpose": "Comercio al por mayor de pan y pasteles y otros productos de panadería",
      "curp": "",
      "federalEntity": "Chihuahua",
      "fme": "N-2021007002",
      "fmeStatus": "Open",
      "legalName": "AMASIJO INSUMOS",
      "legalRegime": "Sociedad por Acciones Simplificada",
      "mainPartner": "LYDIA ESPARZA VARELA",
      "municipality": "Chihuahua",
      "nationality": "Mexican",
      "personType": "Legal entity",
      "registrationBackground": "",
      "registrationDate": "09/02/2021",
      "registrationOffice": "Chihuahua",
      "rfc": "",
      "socialAddress": "COLEGIO SAN MARCOS  1631,  , MISIONES UNIVERSIDAD, CHIHUAHUA, C. P. 31124"
    },
    "documentNumber": "N-2021007002",
    "documentType": "FME"
  },
  "signature": {
    "dateTime": "June 2, 2026 5:11 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "DG5PL"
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
  "message": "documentType must be one of: [FME]"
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

Verifik's Business Verification API helps you authenticate Mexican companies using official government data. It's designed to streamline your KYB (Know Your Business) processes, prevent fraud, and ensure you meet all regulatory requirements effortlessly.

We built this integration for businesses that need a fast, secure, and automated way to confirm the legitimacy of companies, partners, or vendors.

## What does this API validate?

Our API connects directly with official records to validate:

-   **Company Name & FME Number**: Supports *Folio Mercantil Electrónico* (FME).
-   **Business Information**: Returns company name, city, and registration details.
-   **Company Match**: Confirms that the company information matches the FME number.

By verifying these details, you can be confident that the company you're dealing with is legitimate and properly registered, significantly lowering the risk of fraud and ensuring compliance.

## API Reference

### Notes

- `documentNumber` must match an existing FME record.

---

## Common Use Cases

-   **B2B Onboarding**: Verify companies instantly during partner or vendor registration.
-   **Financial Services**: Authenticate businesses before opening accounts or processing transactions.
-   **Compliance & Due Diligence**: Validate company information as part of your KYC/KYB workflows.
-   **E-commerce & Marketplaces**: Confirm business legitimacy before allowing companies to sell on your platform.

## Official Sources & Reliability

We connect directly with official Mexican government sources to ensure you receive verified, up-to-the-minute information.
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
Our APIs automate KYC, KYB, AML, and biometric validation processes, connecting businesses with official data sources in Colombia, Mexico, Peru, Chile, Uruguay, Argentina, Brazil, and beyond.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/mx/company
```

- Query params: `documentType`, `documentNumber`
