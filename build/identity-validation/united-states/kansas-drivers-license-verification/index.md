# Kansas Driver's License Verification

> Kansas driver license verification service
> Canonical docs: https://docs.verifik.co/identity-validation/united-states/kansas-drivers-license-verification/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/kansas/driver-license`

The Kansas Driver License Validation Service allows developers to programmatically validate the status, restrictions, endorsements, and designations of Kansas driver licenses. By providing a valid Kansas driver license number, users can obtain a response that includes details such as the license status, expiration date, any restriction…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `String` | Yes | — | Document number of the person to be queried. Example: `K12345678`. |
| `dateOfBirth` | `String` | Yes | — | The birthdate of the license holder (format: DD/MM/YYYY). Example: `29/1/1974`. |
| `firstName` | `String` | Yes | — | Name of the license holder. Example: `MATEO`. |
| `lastName` | `String` | Yes | — | Last name of the license holder. Example: `VERIFIK`. |

### Example Query

```json
{
  "documentNumber": "K12345678",
  "dateOfBirth": "29/01/1974",
  "firstName": "MATEO",
  "lastName": "VERIFIK"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "cdlStatus": "",
    "currentCredentialInformation": [
      {
        "credentialType": "Driver's License",
        "issueDate": "03/04/2020",
        "expirationDate": "01/29/2026"
      }
    ],
    "dateOfBirth": "29/1/1974",
    "dlNumber": "K02884565",
    "dlStatus": "Valid",
    "documentNumber": "K12345678",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "systemGeneratedDl": "N"
  },
  "signature": {
    "dateTime": "January 19, 2024 4:36 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1Q8UH"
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
  "message": "missing documentNumber\n. missing dateOfBirth\n. missing firstName\n. missing lastName\n"
}
```

#### 409 (Format Error)

```json
{
  "code": "MissingParameter",
  "message": "dateOfBirth format required: DD/MM/YYYY\n"
}
```

### Features

-   **Comprehensive License Validation**: Validate status, restrictions, endorsements, and designations
-   **Multiple Required Parameters**: Document number, date of birth, first name, and last name
-   **Detailed License Information**: Get issue date, expiration date, and credential type
-   **Multiple Programming Languages**: Support for JavaScript, Python, Swift, and PHP
-   **State Compliance**: Essential for verifying driver credentials and ensuring compliance

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/usa/kansas/driver-license
```

- Query params: `documentNumber`, `dateOfBirth`, `firstName`, `lastName`
