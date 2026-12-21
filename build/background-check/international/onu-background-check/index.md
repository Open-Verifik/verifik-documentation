# UN Background Check

> This API provides a simple and efficient way to verify whether a person or entity is listed on the United Nations sanctions list. By submitting identifying information such as document type and document number, users can quickly determine if an individual or organization is subject to international sanctions.
> Canonical docs: https://docs.verifik.co/background-check/international/onu-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/onu`

Query the United Nations sanctions list to see whether a person or entity appears using documentType and documentNumber, or fullName. Use the results for global compliance, KYC, and AML workflows when screening counterparties.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | Document type that you want to request Example: `CC`. |
| `documentNumber` | `string` | No | — | Document number to consult, without spaces or points Example: `80251972`. |
| `fullName` | `string` | No | — | Instead of documentType and documentNumber, you can pass the name directly of the person/business |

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
    "documentNumber": "1234567894",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInONU": true
  },
  "signature": {
    "dateTime": "August 4, 2022 3:57 PM",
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

> **INFO: Pricing & Billing**
- **Name screening (`fullName` provided):** Billed under `world_api_onu` (**$0.10** standard catalog rate), even if document parameters are also included.
- **Document lookup (`documentType` + `documentNumber` without `fullName`):** Verifik resolves the official name first and then screens the UN list — billed under `world_api_onu_document` (**$0.30** standard catalog rate, recorded as a `dynamic_query_premium` adjustment in request history).
- **List outages:** If the official UN sanctions list cannot be downloaded or parsed, the API returns **HTTP 409 (`data_source_unavailable_try_again`)** at **$0 cost** (no credits deducted).

> **INFO**
For the complete list of supported **Document Types** and their specific mandatory parameters, please visit the [Document Types](/background-check/document-types) guide.

## API Reference

### Use Cases

- **International compliance:** Verify individuals and entities against UN sanctions before onboarding or transactions.
- **Risk assessment:** Reduce financial and reputational exposure from sanctioned parties.
- **Regulatory programs:** Support banking, finance, and insurance KYC/AML requirements.

### Notes

- **UN sanctions verification** for persons and entities.
- **Structured responses** for integration; supports JavaScript, Python, PHP, and Swift examples above.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/onu
```

- Query params: `documentType`, `documentNumber`, `fullName`
