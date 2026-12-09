# Driver License Verification in Canada

> Validate Canadian driver licenses with Verifik's KYC API. Connect with official sources and verify driver license data in seconds.
> Canonical docs: https://docs.verifik.co/identity/canada/

### Endpoint

**GET** `https://api.verifik.co/v2/ca/ontario/driver-license`

The Ontario Driver's License service allows you to quickly obtain essential information about a driver's license issued in the province of Ontario, Canada. By providing the document number, you can access details such as the license status and the associated verification number.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Driver's license to consult, all data must be entered exactly as found in this document. Example: `S123456789123456`. |

### Example Query

```json
{
  "documentNumber": "S123456789123456"
}
```

### Sample Responses

#### 200 - Ontario

```json
{
  "data": {
    "documentNumber": "S123456789123456",
    "licenceStatus": "Valid",
    "verificationNumber": "123V5"
  },
  "signature": {
    "dateTime": "March 12, 2024 3:47 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "8X9FD"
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
  "message": "missing documentNumber\n"
}
```

Verifik's Driver License Verification API helps you authenticate Canadian driver licenses using official government data. It's designed to streamline your KYC (Know Your Customer) processes, prevent fraud, and ensure you meet all regulatory requirements effortlessly.

We built this integration for businesses that need a fast, secure, and automated way to confirm the validity of driver's licenses issued in Ontario.

## What does this API validate?

Our API connects directly with official records to validate:

-   **Driver License Number**: Verifies the authenticity of driver license numbers.
-   **License Status**: Confirms whether the license is currently valid.

By verifying these details, you can be confident that the driver license is authentic and valid, significantly lowering the risk of fraud.

Canadian identity validation services include driver license verification for Ontario. This service allows you to verify the authenticity and validity of driver's licenses issued in Ontario.

## Supported Provinces

| Province | Endpoint | Description |
|----------|----------|-------------|
| **Ontario** | `/v2/ca/ontario/driver-license` | Verify Ontario driver licenses with document number |

## Ontario Driver License

## Common Use Cases

-   **Fintech & Banking**: Verify driver licenses instantly during account opening or loan applications.
-   **Rideshare & Delivery**: Authenticate drivers before they become active on your platform.
-   **HR & Recruitment**: Validate driver credentials as part of your hiring workflow.
-   **Insurance & Automotive**: Confirm driver license validity before issuing policies or processing claims.

## Official Sources & Reliability

We connect directly with Ontario's official licensing system to ensure you receive verified, up-to-the-minute information.
Every query is handled with strict adherence to security and regulatory standards.

## Key Benefits

-   **Automated Compliance**: Streamline your verification checks to prevent fraud without adding friction for your users.
-   **Instant Results**: Process verifications in seconds, perfect for real-time digital onboarding.
-   **Trusted Data**: Rely on data sourced directly from official provincial records.
-   **Easy Integration**: Connect easily via our REST API or use our compatible SDKs.

## Compliance & Security

We prioritize the safety of your data. Verifik uses advanced encryption (HTTPS/TLS 1.3) and strict privacy management standards to ensure confidentiality.
Our service is monitored 24/7 for availability and offers role-based access controls to keep your team's access secure.

## About Verifik

Verifik is a leading platform for identity verification, compliance, and fraud prevention across Latin America and North America.
Our APIs automate KYC, KYB, AML, and biometric validation processes, connecting businesses with official data sources in Colombia, Mexico, Peru, Chile, Uruguay, Argentina, Brazil, Canada, and beyond.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/ca/ontario/driver-license
```

- Query params: `documentNumber`
