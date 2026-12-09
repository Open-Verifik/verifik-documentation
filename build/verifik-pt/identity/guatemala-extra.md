# Identity Verification in Guatemala (Extra)

> Validate the identity of individuals in Guatemala with additional details such as birth date and gender.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/guatemala-extra/

### Endpoint

**GET** `https://api.verifik.co/v2/gt/cedula/extra`

Validate the identity of individuals in Guatemala with additional details such as birth date and gender.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Document type. Allowed value: CUI. Values: `CUI`. |
| `documentNumber` | `string` | Yes | — | Document number. Example: `2222624190903`. |
| `dateOfBirth` | `string` | Yes | — | Date of birth (DD/MM/YYYY). Required by validation for this route. Example: `12/03/1984`. |

### Example Query

```json
{
  "documentType": "CUI",
  "documentNumber": "2222624190903",
  "dateOfBirth": "12/03/1984"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "ERICK",
      "ROBERTO",
      "RAMIREZ",
      "MORALES"
    ],
    "birthDate": "1984-03-12",
    "documentNumber": "2222624190903",
    "documentType": "CUI",
    "firstName": "ERICK ROBERTO",
    "fullName": "ERICK ROBERTO RAMIREZ MORALES",
    "gender": "MASCULINO",
    "lastName": "RAMIREZ MORALES"
  },
  "signature": {
    "dateTime": "January 15, 2026 1:56 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "OQPT8"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n. missing dateOfBirth\n"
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

Verifik's Identity Verification API helps you authenticate Guatemalan citizens using official government data. This endpoint provides additional details such as birth date and gender.

## What does this API validate?

Our API connects directly with official records to validate:

-   **Full Name & CUI Number**: Supports *Cédula de Vecindad* or *Documento Personal de Identificación* (CUI).
-   **Identity Match**: Confirms that the name provided matches the CUI number.
-   **Extra Data**: Retrieves **Birth Date** and **Gender**.

By verifying these details, you can be confident that the person you're dealing with is real and holds a valid document, significantly lowering the risk of impersonation and fraud.

## API Reference

### Notes

- `documentType` must be `CUI`.
- `dateOfBirth` is required and must use **`DD/MM/YYYY`** format (for example, `12/03/1984`), even though birth date in the response is sourced from a separate SAT lookup.

---

## Common Use Cases

-   **Fintech & Banking**: Verify identities instantly during account opening or loan applications.
-   **E-commerce & Delivery**: Authenticate users and couriers before they become active on your platform.
-   **HR & Recruitment**: Validate candidate documents as part of your hiring workflow.
-   **Insurance & Healthcare**: Confirm identities before issuing policies or providing medical benefits.

## Official Sources & Reliability

We connect directly with official Guatemalan government sources to ensure you receive verified, up-to-the-minute information.
Every query is handled with strict adherence to security and regulatory standards.

## Key Benefits

-   **Automated Compliance**: Streamline your KYC checks to prevent fraud without adding friction for your users.
-   **Instant Results**: Process verifications in seconds, perfect for real-time digital onboarding.
-   **Trusted Data**: Rely on data sourced directly from official records.
-   **Extra Details**: Get in-depth data with birth date and gender verification.
-   **Easy Integration**: Connect easily via our REST API or use our compatible SDKs.

## Compliance & Security

We prioritize the safety of your data. Verifik uses advanced encryption (HTTPS/TLS 1.3) and strict privacy management standards to ensure confidentiality.
Our service is monitored 24/7 for availability and offers role-based access controls to keep your team's access secure.

## About Verifik

Verifik is a leading platform for identity verification, compliance, and fraud prevention across Latin America.
Our APIs automate KYC, KYB, AML, and biometric validation processes, connecting businesses with official data sources in Colombia, Mexico, Peru, Chile, Uruguay, Argentina, Brazil, Guatemala, and beyond.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/gt/cedula/extra
```

- Query params: `documentType`, `documentNumber`, `dateOfBirth`
