# Interpol Background Check

> This API endpoint allows you to search the criminal background of an individual or a company. To receive a successful response, it is necessary to provide the document type and document number. The response returns details such as document type, document number, first name, last name, full name, and name components for both natural and legal persons.
> Canonical docs: https://docs.verifik.co/background-check/international/interpol-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/interpol`

Use this endpoint to search Interpol-linked criminal background information for a natural or legal person using documentType and documentNumber, or fullName alone. Successful responses return identity fields and match details when a record exists; the service is intended for secure, authorized law enforcement and security use cases.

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

#### 200 (Found)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "19304877",
    "firstName": "IVAN LUCIANO MARQUEZ",
    "lastName": "MARIN ARANGO",
    "fullName": "IVAN LUCIANO MARQUEZ MARIN ARANGO",
    "arrayName": [
      "IVAN",
      "LUCIANO",
      "MARQUEZ",
      "MARIN",
      "ARANGO"
    ],
    "foundInInterpol": true,
    "details": {
      "totalCards": "2",
      "cards": [
        {
          "arrestWarrants": [
            {
              "issuingCountryId": "CO",
              "charge": "ARTICULO 162.  - RECLUTAMIENTO ILÍCITO \r\nARTICULO 135-6 - HOMICIDIO EN PERSONA PROTEGIDA \r\nARTICULO 165 y 166 causal 3 - DESAPARICIÓN FORZADA AGRAVADA POR LA MENOR EDAD DE LA VÍCTIMA"
            }
          ],
          "weight": "0",
          "languagesSpokenIds": [
            "SPA"
          ],
          "height": "1.75",
          "sexId": "M",
          "countryOfBirthId": "CO",
          "distinguishingMarks": null,
          "eyesColorsId": null,
          "hairsId": null,
          "placeOfBirth": "FLORENCIA - CAQUETA"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "June 16, 2025 4:31 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "PHVXK"
}
```

#### 200 (Not Found)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "fullName": "MATEO VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInInterpol": false,
    "details": {}
  },
  "signature": {
    "dateTime": "June 16, 2025 4:32 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "FX5TI"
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

- **Criminal background verification:** Hiring, security clearances, or legal compliance, including international records.
- **Law enforcement:** Authorized agencies screening against Interpol data.

### Notes

- This service accesses Interpol's database and is intended exclusively for authorized law enforcement and security agencies. Unauthorized use is strictly prohibited.
- The data retrieved is highly sensitive and subject to international privacy and data protection laws. Handle with care and ensure compliance with all relevant regulations.
- Always verify the information with official Interpol channels or local authorities for critical decisions.
- **Criminal background search** across Interpol-linked records.
- **Structured responses** for integration; supports JavaScript, Python, PHP, and Swift examples above.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/interpol
```

- Query params: `documentType`, `documentNumber`, `fullName`
