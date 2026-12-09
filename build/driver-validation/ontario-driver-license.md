# Ontario Driver License

> Ontario driver license verification service
> Canonical docs: https://docs.verifik.co/driver-validation/ontario-driver-license/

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
| `documentNumber` | `String` | Yes | — | Driver's license to consult, all data must be entered exactly as found in this document. Example: `M4596-07657-60824`. |

### Example Query

```json
{
  "documentNumber": "M4596-07657-60824"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentNumber": "M4596-07657-60824",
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

### Features

-   **License Status Verification**: Quickly obtain essential information about Ontario driver licenses
-   **Simple Parameter**: Only requires document number for verification
-   **Verification Number**: Get the associated verification number for additional validation
-   **Multiple Programming Languages**: Support for JavaScript, Python, Swift, and PHP
-   **Regulatory Compliance**: Perfect for identification and regulatory purposes

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/ca/ontario/driver-license
```

- Query params: `documentNumber`
