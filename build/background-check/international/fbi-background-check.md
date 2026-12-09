# FBI Background Check

> FBI background check service
> Canonical docs: https://docs.verifik.co/background-check/international/fbi-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/fbi`

Search FBI-published records using documentType and documentNumber, or fullName. When a match exists, the response can include identity fields and a public FBI URL for the subject.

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
    "documentNumber": "80251972",
    "fullName": "WILVER VILLEGAS PALOMINO",
    "firstName": "WILVER",
    "lastName": "VILLEGAS PALOMINO",
    "arrayName": [
      "WILVER",
      "VILLEGAS",
      "PALOMINO"
    ],
    "foundInFBI": true,
    "urlFBI": "https://www.fbi.gov/wanted/cei/wilver-villegas-palomino-"
  },
  "signature": {
    "dateTime": "June 28, 2022 12:36 PM",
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

- **Identity verification:** Validate documents against FBI-published information.
- **Compliance:** Support screening for sensitive roles or transactions.
- **Fraud prevention:** Confirm identities before establishing relationships.

### Notes

- Returns `foundInFBI` and optional `urlFBI` when a public FBI page applies.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/fbi
```

- Query params: `documentType`, `documentNumber`, `fullName`
