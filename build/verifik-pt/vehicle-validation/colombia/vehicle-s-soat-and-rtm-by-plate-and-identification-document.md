# Validação SOAT e RTM no RUNT

> Verifique SOAT e revisão técnico-mecânica (RTM) de veículos colombianos em tempo real.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/vehicle-s-soat-and-rtm-by-plate-and-identification-document/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehiculo`

Verifique SOAT e revisão técnico-mecânica (RTM) de veículos colombianos em tempo real.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valores permitidos are: CC, CE, PA, RC, NIT. |
| `documentNumber` | `string` | Yes | — | Número do documento do proprietário do veículo, sem espaços ou pontos. Example: `123456789`. |
| `plate` | `string` | Yes | — | Placa do veículo a consultar. Example: `ABC123`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "plate": "XXXXX",
    "vehicleInformation": {
      "color": "PLATEADO",
      "brand": "CHERY",
      "line": "QQ3 SQR7080 S116",
      "status": "ACTIVO",
      "enrollmentDate": "07/10/2010",
      "plate": "XXXXX"
    },
    "soat": {
      "valid": true,
      "expeditionDate": "10/09/2021",
      "dueDate": "11/09/2022",
      "coverageStartDate": "12/09/2021",
      "soatNumber": "XXXXXX"
    },
    "techReview": {
      "valid": true,
      "reviewNumber": "XXXXX",
      "expeditionDate": "12/09/2021",
      "dueDate": "12/09/2022",
      "requireTechReview": true
    },
    "consultationDateTime": "2022-03-03T17:10:00.568Z"
  },
  "signature": {
    "dateTime": "March 3, 2022 12:10 PM",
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
  "message": "missing documentType\n. missing documentNumber\n. missing plate\n"
}
```

#### 409 - Invalid Document Type

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC]"
}
```

Verifik's SOAT and RTM Validation API provides real-time access to the status of mandatory documents for vehicles registered in Colombia: the Mandatory Traffic Accident Insurance (SOAT) and the Mechanical Technical Review (RTM).

This service is critical for ensuring that vehicles comply with Colombian traffic regulations, helping to prevent fines and legal issues.

## O que a API retorna?

When a query is made using the license plate and owner's document, the API returns:

-   **SOAT Status**: Validity, policy number, insurer, issuance and expiration dates.
-   **RTM Status**: Validity, certificate number, diagnostic center, issuance and expiration dates.
-   **Vehicle Details**: Make, line, model, color, and registration status.
-   **Owner Verification**: Confirmation of the document number associated with the vehicle.

## Casos de uso

The RUNT SOAT and RTM query API is widely used for:

-   **Insurance Companies**: To verify current coverage before issuing new policies or processing claims.
-   **Fleet Management**: To automatically monitor expiration dates and schedule renewals.
-   **Ride-Hailing Apps**: To ensure that drivers' vehicles are legally compliant to operate.
-   **Traffic Authorities**: To automate compliance checks and enforcement.

## Conformidade e qualidade dos dados

### Compliance, availability, and accuracy

The API connects directly to official sources such as RUNT, ensuring:

-   Verified and up-to-date information.
-   High availability and optimal response times.
-   Regulatory compliance with traffic laws.

### Additional technical information

-   **Method**: GET
-   **Response format**: JSON
-   **Update frequency**: Real-time
-   **Official source**: RUNT Colombia
-   **Coverage**: Nationwide

## Sobre a Verifik

Verifik is an identity verification and compliance platform that connects companies with official data sources across Latin America.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehiculo
```

- Query params: `documentType`, `documentNumber`, `plate`
