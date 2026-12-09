# DEA Background Check

> DEA background check service
> Canonical docs: https://docs.verifik.co/background-check/international/dea-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/dea`

Screen individuals or entities against the U.S. Drug Enforcement Administration (DEA) watchlist using documentType and documentNumber, or fullName. The API returns whether a match was found and, when applicable, a URL to the official DEA record.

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
    "foundInDEA": true,
    "urlDEA": "https://www.dea.gov/fugitives/ismael-zambada-garcia"
  },
  "signature": {
    "dateTime": "June 28, 2022 11:41 AM",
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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

> **INFO**
For the complete list of supported **Document Types** and their specific mandatory parameters, please visit the [Document Types](/background-check/document-types) guide.

## API Reference

### Use Cases

- **Regulatory compliance:** Screen for DEA-related flags under U.S. federal rules.
- **Fraud prevention:** Identify risk tied to controlled-substance enforcement records.
- **KYC and AML:** Support healthcare, pharma, logistics, and finance programs.

### Notes

- Returns `foundInDEA` and optional `urlDEA` when a public DEA reference exists.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/dea
```

- Query params: `documentType`, `documentNumber`, `fullName`
