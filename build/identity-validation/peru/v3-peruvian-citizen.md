# 🇵🇪 Peru - Full ID

> Extended Peruvian citizen identity verification with comprehensive DNI details using Verifik's KYC API. Connect with official sources and verify detailed identity data in seconds.
> Canonical docs: https://docs.verifik.co/identity-validation/peru/v3-peruvian-citizen/

### Endpoint

**GET** `https://api.verifik.co/v3/pe/cedula/extra`

Returns extended DNI data from sources derived from RENIEC for Peruvian citizens: full name, civil status, date of birth, address (department, province, and district), and related identity fields. Send documentType=DNI and the 8-digit documentNumber.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Document type. Allowed value: DNI. Values: `DNI`. |
| `documentNumber` | `string` | Yes | — | Eight-digit DNI number (no spaces). Example: `44868598`. |

### Example Query

```json
{
  "documentType": "DNI",
  "documentNumber": "44868598"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "address": "SAN MARTIN-SAN MARTIN-SHAPAJA",
    "arrayName": [
      "JORGE",
      "EDUARDO",
      "VARGAS",
      "RAMIREZ"
    ],
    "civilStatus": "SOLTERO",
    "dateOfBirth": "03-04-1986",
    "documentNumber": "44868598",
    "documentType": "DNI",
    "expeditionDate": "not_available",
    "expirationDate": "not_available",
    "firstName": "JORGE EDUARDO",
    "fullName": "JORGE EDUARDO VARGAS RAMIREZ",
    "lastName": "VARGAS RAMIREZ",
    "maternalLastName": "RAMIREZ",
    "paternalLastName": "VARGAS",
    "photo": "not_available",
    "sex": "M",
    "ubigeoReniec": "not_available",
    "verificationDigit": "not_available",
    "department": "SAN MARTIN",
    "province": "SAN MARTIN",
    "district": "SHAPAJA",
    "homeDistrict": "SHAPAJA"
  },
  "signature": {
    "dateTime": "October 5, 2026 7:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "G2ZOZ"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 - Missing parameters

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 - Invalid documentType

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNI]"
}
```

Verifik's Identity Verification API helps you perform extended identity verification for Peruvian citizens using their DNI (Documento Nacional de Identidad) number. It's designed to streamline your KYC (Know Your Customer) processes, prevent fraud, and ensure you meet all regulatory requirements effortlessly.

We built this integration for businesses that need a fast, secure, and automated way to access extended personal information, including full name, civil status, date of birth, address breakdown (department, province, and district), and related identity fields.

**The Authorization header is required for authentication to access this information securely.**

## What does this API validate?

Our API connects directly with official sources derived from RENIEC to validate:

-   **Full Name & DNI Number**: Supports *Documento Nacional de Identidad* (DNI) documents.
-   **Identity Match**: Confirms that the name provided matches the DNI number.
-   **Extended Personal Data**: Returns civil status, date of birth, sex, address, department, province, and district.
-   **Name Components**: Returns `firstName`, `lastName`, `paternalLastName`, `maternalLastName`, and `arrayName`.
-   **Document Information**: Returns document type and number.

Some fields are always present in the response but currently return the string `not_available` (they are not omitted): `photo`, `expeditionDate`, `expirationDate`, `ubigeoReniec`, and `verificationDigit`. Photo is not currently offered on this endpoint.

By verifying these details, you can be confident that the person you're dealing with is real and holds a valid document, significantly lowering the risk of impersonation and fraud.

### Response fields

| Field | Typical value | Notes |
| ----- | ------------- | ----- |
| `address`, `department`, `province`, `district`, `homeDistrict` | Populated strings | Official hierarchy: `department` (department or region, for example `ANCASH`), `province` (province, for example `HUAYLAS`), `district` (district, for example `CARAZ`). `homeDistrict` matches `district`. `area` is not returned. |
| `arrayName`, `firstName`, `lastName`, `paternalLastName`, `maternalLastName`, `fullName` | Populated strings | Name components. |
| `civilStatus`, `dateOfBirth`, `sex` | Populated strings | Demographic data. |
| `documentType`, `documentNumber` | Populated strings | DNI identifier. |
| `photo`, `expeditionDate`, `expirationDate`, `ubigeoReniec`, `verificationDigit` | `not_available` | Present in the response but not populated on the current product tier. |

---

## Common Use Cases

-   **Advanced KYC Processes**: Perform comprehensive identity verification for enhanced compliance and fraud detection.
-   **Financial Services**: Verify detailed identity data for banking and financial service applications.
-   **Employment Verification**: Validate comprehensive personal information for hiring processes.
-   **Compliance & Due Diligence**: Ensure compliance with Peruvian regulations requiring extended identity data.
-   **Fraud Detection**: Use extended demographic and address data for advanced fraud prevention.

## Official Sources & Reliability

We connect directly with official sources derived from RENIEC to ensure you receive verified, up-to-the-minute information.
Every query is handled with strict adherence to security and regulatory standards.

## Key Benefits

-   **Automated Compliance**: Streamline your KYC checks to prevent fraud without adding friction for your users.
-   **Extended Data Access**: Get comprehensive identity information including address, civil status, and demographic data.
-   **Instant Results**: Process verifications in seconds, perfect for real-time identity verification.
-   **Trusted Data**: Rely on data sourced from official sources derived from RENIEC.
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
GET https://api.verifik.co/v3/pe/cedula/extra
```

- Query params: `documentType`, `documentNumber`
