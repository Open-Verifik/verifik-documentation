# Florida Driver License Validation

> Florida driver license validation service
> Canonical docs: https://docs.verifik.co/identity-validation/united-states/florida-driver-license-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/florida/driver-license`

This service allows developers to validate the status, restrictions, endorsements, and designations of Florida driver licenses. By providing a valid Florida driver license number, the service response with the license status, expiration date, restrictions, endorsements, and designations.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `String` | Yes | — | Document number of the person to be queried. Example: `B123-456-78-910-0`. |

### Example Query

```json
{
  "documentNumber": "B123-456-78-910-0"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "designations": "None on Record",
    "documentNumber": "B123-456-78-910-0",
    "endorsements": "None on Record",
    "restrictions": "None on Record",
    "status": "As of February 26, 2024, at 12:11 AM, Florida driver license number B123-456-78-910-0 is Valid. This license is a Class E with an expiration date of 12/28/2026."
  },
  "signature": {
    "dateTime": "March 12, 2024 8:15 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "XUXSL"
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Invalid Type)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNIAR]"
}
```

### Features

-   **License Status Validation**: Validate the current status of Florida driver licenses
-   **Comprehensive Information**: Get restrictions, endorsements, and designations
-   **Expiration Date**: Retrieve license expiration information
-   **Multiple Programming Languages**: Support for JavaScript, Python, Swift, and PHP
-   **Real-time Data**: Access to current license information from official records

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/usa/florida/driver-license
```

- Query params: `documentNumber`
