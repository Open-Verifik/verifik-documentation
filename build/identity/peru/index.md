# Identity Verification in Peru

> Verify identities of Peruvian citizens using DNI v3 API
> Canonical docs: https://docs.verifik.co/identity/peru/

### Endpoint

**GET** `https://api.verifik.co/v3/pe/cedula`

Standard Peruvian DNI (v3). Identity check against RENIEC derived sources. Validates that the document number matches official records and returns core identity fields (name, dates, civil status, and address). Use documentType=DNI and the 8-digit documentNumber. Address fields are department (department or region), province (province), district (distri…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Document type. Allowed value: DNI. Values: `DNI`. |
| `documentNumber` | `string` | Yes | — | Document number of the person to be queried. Example: `1234567`. |

### Example Query

```json
{
  "documentType": "DNI",
  "documentNumber": "1234567"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "address": "CARACALLA",
    "arrayName": [
      "FELIPE",
      "TRUJILLO",
      "HERNANDEZ"
    ],
    "civilStatus": "SOLTERO",
    "dateOfBirth": "19-12-1995",
    "documentNumber": "71647369",
    "documentType": "DNI",
    "firstName": "FELIPE",
    "fullName": "FELIPE TRUJILLO HERNANDEZ",
    "lastName": "TRUJILLO HERNANDEZ",
    "sex": "M",
    "ubigeoReniec": "070101",
    "verificationDigit": "2",
    "department": "CALLAO",
    "province": "CALLAO",
    "district": "CALLAO",
    "homeDistrict": "CALLAO"
  },
  "signature": {
    "dateTime": "April 16, 2025 2:43 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "FHBCC"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 - Missing documentNumber

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 409 - Invalid documentNumber length

```json
{
  "code": "MissingParameter",
  "message": "documentNumber maximum length: 8\n"
}
```

Verifik's Identity Verification API helps you authenticate Peruvian citizens using the National Identity Document (DNI). It's designed to streamline your KYC (Know Your Customer) processes, prevent fraud, and ensure you meet all regulatory requirements effortlessly.

We built this integration for businesses that need a fast, secure, and automated way to confirm the true identity of users, employees, or customers.

## What does this API validate?

Our API connects directly with official records to validate:

-   **Full Name & DNI**: Supports *Documento Nacional de Identidad* (DNI).
-   **Personal Details**: Returns date of birth, gender, civil status, and address (`department`, `province`, `district`, and `homeDistrict`).
-   **Identity Match**: Confirms that the name provided matches the DNI number.

By verifying these details, you can be confident that the person you're dealing with is real and holds a valid document, significantly lowering the risk of impersonation and fraud.

## API Reference

### Response fields

| Field | Typical value | Notes |
| ----- | ------------- | ----- |
| `department` | String, for example `CALLAO` or `ANCASH` | Department or region. |
| `province` | String, for example `CALLAO` or `HUAYLAS` | Province. |
| `district` | String, for example `CALLAO` or `CARAZ` | District. |
| `homeDistrict` | Same value as `district` | District. On this endpoint it matches `district`. |
| `address` | String | Street or locality text. |

`area` is not returned.

---

## Common Use Cases

-   **Fintech & Banking**: Verify identities instantly during account opening or loan applications.
-   **E-commerce & Delivery**: Authenticate users and couriers before they become active on your platform.
-   **HR & Recruitment**: Validate candidate documents as part of your hiring workflow.
-   **Insurance & Healthcare**: Confirm identities before issuing policies or providing medical benefits.

## Official Sources & Reliability

We connect directly with official sources derived from RENIEC to ensure you receive verified, up-to-the-minute information.
Every query is handled with strict adherence to security and regulatory standards.

## Key Benefits

-   **Automated Compliance**: Streamline your KYC checks to prevent fraud without adding friction for your users.
-   **Instant Results**: Process verifications in seconds, perfect for real-time digital onboarding.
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
GET https://api.verifik.co/v3/pe/cedula
```

- Query params: `documentType`, `documentNumber`
