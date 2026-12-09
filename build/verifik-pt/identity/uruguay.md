# Identity Verification in Uruguay

> Validate the identity of individuals in Uruguay with Verifik's KYC API. Connect with official sources and verify personal data in seconds.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/uruguay/

### Endpoint

**GET** `https://api.verifik.co/v2/uy/cedula`

Verify Uruguayan identification by documentType=CCUY, documentNumber, and dateOfBirth.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Allowed: CCUY. Values: `CCUY`. |
| `documentNumber` | `string` | Yes | — | Document number. Example: `123456789`. |
| `dateOfBirth` | `string` | Yes | — | DD/MM/YYYY. Example: `20/02/1978`. |

### Example Query

```json
{
  "documentType": "CCUY",
  "documentNumber": "123456789",
  "dateOfBirth": "20/02/1978"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CCUY",
    "documentNumber": "123456789",
    "firstName": "Ana",
    "lastName": "García",
    "fullName": "Ana García"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  },
  "id": "UY001"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "FORBIDDEN"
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
  "message": "missing dateOfBirth"
}
```

Verifik's Identity Verification API helps you authenticate Uruguayan citizens using official government data. It's designed to streamline your KYC (Know Your Customer) processes, prevent fraud, and ensure you meet all regulatory requirements effortlessly.

We built this integration for businesses that need a fast, secure, and automated way to confirm the true identity of users, employees, or customers.

## What does this API validate?

Our API connects directly with official records to validate:

-   **Full Name & CCUY Number**: Supports *Cédula de Ciudadanía Uruguaya* (CCUY).
-   **Identity Match**: Confirms that the name provided matches the CCUY number.
-   **Date of Birth Verification**: Validates the date of birth matches the official records.

By verifying these details, you can be confident that the person you're dealing with is real and holds a valid document, significantly lowering the risk of impersonation and fraud.

## API Reference

### Notes

- Birth date is required and must match.

---

## Common Use Cases

-   **Fintech & Banking**: Verify identities instantly during account opening or loan applications.
-   **E-commerce & Delivery**: Authenticate users and couriers before they become active on your platform.
-   **HR & Recruitment**: Validate candidate documents as part of your hiring workflow.
-   **Insurance & Healthcare**: Confirm identities before issuing policies or providing medical benefits.

## Official Sources & Reliability

We connect directly with official Uruguayan government sources to ensure you receive verified, up-to-the-minute information.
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

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/uy/cedula
```

- Query params: `documentType`, `documentNumber`, `dateOfBirth`
