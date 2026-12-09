# 🇨🇱 Chile - Driver License

> Look up a Chilean driver license by license number: class, restrictions, control dates, RUT, and address from official motor-vehicle records for fleet and workforce compliance.
> Canonical docs: https://docs.verifik.co/driver-validation/chile-driver-license/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/driver-license`

Look up a Santiago-issued Chilean driver license by license number (query documentNumber). Returned fields typically include RUT, license class, restrictions, control dates, municipality, and address, subject to registry availability—useful for fleet, workforce, and KYC checks where driving credentials matter.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Eight-digit RUN/license body. Dots, commas, spaces, and an optional -K verification digit are stripped (12.345.678-K → 12345678). |

### Example Query

```json
{
  "documentNumber": "12345678"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "RUT": "12.345.678-9",
    "address": "PEDRO LEON UGALDE 1825",
    "class": "B",
    "controlDate": "23/08/2009",
    "documentNumber": "012345678",
    "lastControlDate": "15/07/2003",
    "lastName": "VERIFIK",
    "license": "CA-12345678",
    "municipality": "SANTIAGO",
    "names": "MATEO",
    "procedure": "DUPLICADO",
    "restrictions": ".USAR LENTES O DE CONTACTO. "
  },
  "signature": {
    "dateTime": "November 2, 2023 3:12 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1tm6q"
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

This service looks up a Chilean driver license by license number (RUN body). Today it queries **Municipalidad de Santiago only** (`tramites.munistgo.cl`). Licenses issued by other communes (for example Ñuñoa) return **404** even when the number is valid. That is expected coverage, not an outage.

## Features

- **RUT Validation**: Verify Chilean tax identification numbers
- **License Class Information**: Get detailed license class details (A, B, C, etc.)
- **Control Dates**: Access license control and last control dates
- **Driver Information**: Retrieve driver names, addresses, and municipality
- **License Restrictions**: Get information about driving restrictions
- **Procedure Information**: Access license procedure details (duplicate, renewal, etc.)
- **Multiple Programming Languages**: Support for JavaScript, Python, PHP, and Swift
- **Real-time Data**: Access current and up-to-date driver license information
- **Comprehensive Error Handling**: Detailed error responses for various scenarios
- **Structured Responses**: Well-formatted JSON responses with signature verification
- **Santiago municipal portal**: Resolves licenses issued by Municipalidad de Santiago; other communes return 404

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/cl/driver-license
```

- Query params: `documentNumber`
