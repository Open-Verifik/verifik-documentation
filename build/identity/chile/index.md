# Identity Verification in Chile

> Verify Chilean national ID (RUN/RUT): confirm name and identity fields against official civil-registry sources for KYC, onboarding, and fraud prevention.
> Canonical docs: https://docs.verifik.co/identity/chile/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/cedula`

Verify Chilean national ID (RUN/RUT): confirm name and identity fields against official civil-registry sources for KYC, onboarding, and fraud prevention.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Allowed value: RUN. Values: `RUN`. |
| `documentNumber` | `string` | Yes | — | RUN value without spaces or separators. Example: `212957739`. |

### Example Query

```json
{
  "documentType": "RUN",
  "documentNumber": "212957739"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "RUN",
    "documentNumber": "212957739",
    "firstName": "Carlos",
    "lastName": "Rodríguez",
    "fullName": "Carlos Rodríguez"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  },
  "id": "CL001"
}
```

#### 400

```json
{
  "message": "Invalid RUN number",
  "code": "INVALID_RUN"
}
```

Verifik's Identity Verification API helps you authenticate Chilean citizens using the Unique National Role (RUN). It's designed to streamline your KYC (Know Your Customer) processes, prevent fraud, and ensure you meet all regulatory requirements effortlessly.

We built this integration for businesses that need a fast, secure, and automated way to confirm the true identity of users, employees, or customers.

## What does this API validate?

Our API connects directly with official records to validate:

-   **Full Name & RUN**: Supports *Rol Único Nacional* (RUN).
-   **Identity Match**: Confirms that the name provided matches the RUN number.

By verifying these details, you can be confident that the person you're dealing with is real and holds a valid document, significantly lowering the risk of impersonation and fraud.

## API Reference

### Notes

-   Provide RUN without spaces or separators.

---

## Common Use Cases

-   **Fintech & Banking**: Verify identities instantly during account opening or loan applications.
-   **E-commerce & Delivery**: Authenticate users and couriers before they become active on your platform.
-   **HR & Recruitment**: Validate candidate documents as part of your hiring workflow.
-   **Insurance & Healthcare**: Confirm identities before issuing policies or providing medical benefits.

## Driver Onboarding in Chile

Mobility platforms usually pair the RUN check with two more:

-   [Certificado de Antecedentes](/background-check/chile-antecedentes): verify the driver's criminal-record certificate by folio and verification code.
-   [Vehicle in the transport register (D80)](/background-check/chile-d80): confirm a taxi or D80 vehicle by plate with the Ministry of Transport.

## Official Sources & Reliability

We connect directly with official Chilean government sources (Registro Civil) to ensure you receive verified, up-to-the-minute information.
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
GET https://api.verifik.co/v2/cl/cedula
```

- Query params: `documentType`, `documentNumber`
