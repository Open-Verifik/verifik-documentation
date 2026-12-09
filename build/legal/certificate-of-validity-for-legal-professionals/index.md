# Certificate of Validity for Legal Professionals

> Verify the current status and validity of legal professionals in Colombia
> Canonical docs: https://docs.verifik.co/legal/certificate-of-validity-for-legal-professionals/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/certificado/vigencia`

The Certificate of Validity for Legal Professionals service verifies the current registration status of legal professionals in Colombia. Send documentType, documentNumber, and quality as query parameters. documentType must be CC (Cédula de Ciudadanía) or CE (Cédula de Extranjería). quality identifies the professional role to check (com…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC or CE only (other types are rejected). |
| `documentNumber` | `string` | Yes | — | ID number for the professional to consult. Example: `123456789`. |
| `quality` | `string` | Yes | — | Professional category code (e.g. ABG, JUEZPAZ, LT). |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "quality": "ABG"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "certificado": "",
    "documentNumber": "123456789",
    "documentType": "CC",
    "encalidad": "Abogado",
    "estado": "Vigente",
    "fechaCreacion": "30/05/2014",
    "fechaExpedicion": "2014/05/30",
    "idHojaDeVida": "5757153a-0e73-e123-80f1-001234b16b17",
    "motivoNoVigencia": " - ",
    "numeroTarCarLice": "123456",
    "observacionesPenaAccesoria": null
  },
  "signature": {
    "dateTime": "April 5, 2024 2:17 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "CHKEH"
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
  "message": "Validation error (missing or invalid query parameter, or documentType not CC/CE)."
}
```

## Features

-   **Professional Verification**: Verify the current status of legal professionals in Colombia
-   **Multiple Professional Types**: Support for ABG (Abogado), JUEZPAZ (Juez de Paz), and LT (Legal Technician)
-   **Status Tracking**: Check if professional is currently active (Vigente) or inactive
-   **Certification Details**: Access creation and issuance dates of professional certifications
-   **Unique Identification**: Get unique resume identifier for each professional
-   **License Information**: Access professional license numbers and details
-   **Structured Response**: Organized data format for easy integration
-   **Multiple Programming Languages**: Support for JavaScript, Python, PHP, and Swift
-   **Error Handling**: Comprehensive error responses for various scenarios

## Use Cases

- **Professional Verification**: Verify the credentials and status of legal professionals
- **Due Diligence**: Check professional status during legal consultations
- **Compliance Verification**: Ensure legal professionals meet current requirements
- **Background Checks**: Verify professional history and current status
- **Legal Services**: Validate professionals before engaging their services

### Notes

- **`documentType`** is restricted to **`CC`** or **`CE`** at the API layer (not NIT).
- Typical **`quality`** values include **`ABG`** (lawyer), **`JUEZPAZ`**, and **`LT`**; confirm the code required for your integration.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/certificado/vigencia
```

- Query params: `documentType`, `documentNumber`, `quality`
