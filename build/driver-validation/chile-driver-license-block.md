# 🇨🇱 Chile - Driver License Block Register

> Canonical docs: https://docs.verifik.co/driver-validation/chile-driver-license-block/
"@context": "https://schema.org",
	"@type": "TechArticle",
	headline: "Chile driver license block verification | Registro Civil | Verifik API",
	description:
		"Check if a Chilean driver license has a nationwide block via Registro Civil: holder name, block status, reason, and date.",
	articleSection: "API Documentation",
	keywords: "Chile driver license block, Registro Civil, bloqueo licencia conducir, Verifik API, fleet compliance",
	about: {
		"@type": "Thing",
		name: "Driver license block verification API"}};

# 🇨🇱 Chile - Driver License Block Register

### Endpoint

**GET** `https://api.verifik.co/v2/cl/driver-license/block`

Query the Chile Registro Civil nationwide driver-license block register by RUN: check if a driver license is blocked, holder name, and block details for fleet and KYC compliance.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Chilean RUN with check digit (DV). Dots and dashes are optional (18.347.440-5 or 18347440-5). The check digit must be valid. |

### Example Query

```json
{
  "documentNumber": "18347440-5"
}
```

### Sample Responses

#### 200 (No Block)

```json
{
  "data": {
    "documentNumber": "18347440-5",
    "fullName": "MACÍAS IBARRA LEONARDO ANTONIO",
    "hasBlock": false,
    "blockStatusText": "NO SE REGISTRA BLOQUEO para los datos ingresados"
  },
  "signature": {
    "dateTime": "October 27, 2026 10:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "B752U"
}
```

#### 200 (Blocked)

```json
{
  "data": {
    "documentNumber": "10000001-6",
    "fullName": "GONZÁLEZ PÉREZ JUAN CARLOS",
    "licenseNumber": "10000001",
    "hasBlock": true,
    "blockStatusText": "REGISTRA BLOQUEO",
    "block": {
      "date": "15/03/2024",
      "type": "JUDICIAL",
      "reason": "ORDEN JUDICIAL JUZGADO POLICIA LOCAL",
      "status": "REGISTRA BLOQUEO",
      "code": "1"
    }
  },
  "signature": {
    "dateTime": "October 27, 2026 10:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "A1B2C"
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Invalid Check Digit)

```json
{
  "code": "invalid_check_digit",
  "message": "documentNumber has a check digit (DV) that does not match the RUN/RUT. Send the number with the correct check digit, or without it."
}
```

#### 409 (Missing Check Digit)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber must be a Chilean RUN with a valid check digit, e.g. 12345678-5"
}
```

Query the **Servicio de Registro Civil e Identificación** nationwide driver-license block register by RUN.

Unlike municipal portals which only cover a single commune, this endpoint provides **nationwide coverage** of driver-license blocks and suspensions ordered by courts or civil authorities across Chile.

## Features

- **Nationwide Registry**: Official data from Chile's Registro Civil e Identificación.
- **Block & Suspension Status**: Immediate confirmation of license blocks (`hasBlock: true/false`).
- **Holder Verification**: Returns the full legal name registered with the driver credential.
- **Block Metadata**: Includes court order date, block type, and reason when an active restriction is in place.
- **Check-Digit Protection**: Automatic Modulo-11 verification prevents upstream query waste and guards against data-entry typos without charging credits.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/cl/driver-license/block
```

- Query params: `documentNumber`
