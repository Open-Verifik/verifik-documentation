# United States - Passport & U.S. entries

> Query passport-related U.S. entry and exit information using traveler and passport fields
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/united-states-passport-entries/

### Endpoint

**GET** `https://api.verifik.co/v2/passport/us/entries`

Submit firstName, lastName, dateOfBirth, passportNumber, and passportCountry as query parameters. Date format should match your integration contract (commonly YYYY-MM-DD or dd/mm/yyyy).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `firstName` | `string` | Yes | — | Traveler’s first name as on the passport. Example: `JOHN`. |
| `lastName` | `string` | Yes | — | Traveler’s last name as on the passport. Example: `DOE`. |
| `dateOfBirth` | `string` | Yes | — | Date of birth (use the format agreed for your project). Example: `1990-01-15`. |
| `passportNumber` | `string` | Yes | — | Machine-readable passport number. Example: `P12345678`. |
| `passportCountry` | `string` | Yes | — | Issuing country of the passport (ISO code or country name, per integration). Example: `CO`. |

### Example Query

```json
{
  "firstName": "JOHN",
  "lastName": "DOE",
  "dateOfBirth": "1990-01-15",
  "passportNumber": "P12345678",
  "passportCountry": "CO"
}
```

### Sample Responses

#### 200

```json
{
  "data": {},
  "signature": {
    "dateTime": "October 10, 2025 7:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "EXAMPLE"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

Use this endpoint to request **passport-linked U.S. travel history** (entries and exits) for screening and compliance workflows. Provide the traveler’s identity fields and passport identifiers as query parameters.

## API Reference

### Notes

- **Availability** of this product may be restricted; confirm with your account team before production use.
- **Field formats** (especially `dateOfBirth`) must follow the contract used by your Verifik integration.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/passport/us/entries
```

- Query params: `firstName`, `lastName`, `dateOfBirth`, `passportNumber`, `passportCountry`
