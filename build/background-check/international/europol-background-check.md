# Europol Background Check

> The Europol background check service allows developers to perform real-time checks against Europol''s criminal records database. By providing a person''s document type and document number, or full name, users can verify whether the information matches any entry in Europol''s system.
> Canonical docs: https://docs.verifik.co/background-check/international/europol-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/europol`

Check Europol criminal-records data in real time using documentType with documentNumber, or fullName alone. Responses indicate whether a match exists and may include a direct Europol reference URL when found.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | The document type that you want to request. Example: `CC`. |
| `documentNumber` | `string` | No | — | Document number to consult, without spaces or points. Example: `80251972`. |
| `fullName` | `string` | No | — | Instead of documentType and documentNumber, you can pass the name directly of the person/business. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80251972"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInEuropol": true,
    "urlEuropol": "https://eumostwanted.eu/es#/es/node/162"
  },
  "signature": {
    "dateTime": "June 28, 2022 12:40 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

> **INFO**
For the complete list of supported **Document Types** and their specific mandatory parameters, please visit the [Document Types](/background-check/document-types) guide.

## API Reference

### Use Cases

- **Fraud prevention:** Identify individuals flagged in Europol's criminal database before sensitive transactions.
- **Identity verification:** Validate that supplied personal data is legitimate.
- **Compliance:** Support KYC and AML checks in banking, finance, and real estate.

### Notes

- **Europol database check** with document-based or full-name queries.
- **Match detection** may include a direct Europol URL when applicable.
- **Structured responses** for integration; supports JavaScript, Python, PHP, and Swift examples above.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/europol
```

- Query params: `documentType`, `documentNumber`, `fullName`
