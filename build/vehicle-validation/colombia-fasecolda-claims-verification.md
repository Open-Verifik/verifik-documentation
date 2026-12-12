# Claims Verification - Fasecolda

> Fasecolda insurance claims history verification service. Check vehicle insurance claim history in Colombia with Verifik's API.
> Canonical docs: https://docs.verifik.co/vehicle-validation/colombia-fasecolda-claims-verification/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fasecolda/sinister`

Check vehicle accident and insurance claim history from Fasecolda using the Colombia license plate as a query parameter (?plate=).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Vehicle plate to query, without spaces or periods. Example: `ABC123`. |

### Example Query

```json
{
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "KDK605",
    "sinister": [
      {
        "id": "1",
        "accidentDate": "20/01/2015",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "2",
        "accidentDate": "17/08/2012",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "3",
        "accidentDate": "16/01/2017",
        "protection": "Pérdida Menor Cuantía"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "February 9, 2024 7:43 PM"
  },
  "id": "PFDB2"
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
  "message": "missing plate"
}
```

Verifik's Fasecolda Claims Verification API helps you check the insurance claim history of vehicles in Colombia using Fasecolda's official public registry. It's designed to streamline your vehicle verification processes, assess risk, and surface publicly registered claim records for a vehicle.

We built this integration for businesses that need a fast, secure, and automated way to verify publicly registered vehicle insurance claims and accident history.

## What does this API validate?

Our API connects directly with Fasecolda's official public registry to validate:

-   **Vehicle License Plate**: Supports Colombian vehicle license plates.
-   **Insurance Claims History**: Returns insurance claims registered in Fasecolda's official public registry for the vehicle.
-   **Claim Details**: Provides claim ID, accident date, and protection type for each claim.

By verifying these details, you can assess a vehicle's public-registry insurance history and potential risks, significantly helping with vehicle valuation and risk assessment.

## API Reference

### Notes

- **HTTP `404` (`NotFound` — `"Record not found."`) is not billed (`cost: 0`)**, consistent with the [Billing and Credit Consumption Policy](/legal/billing-policy), and covers **`0`-claim** responses in Fasecolda's official public registry.
- **Public-registry coverage scope:** Claim results reflect Fasecolda's official public registry; some minor or partial claims handled directly by private insurers may not appear in public records.
- "Sinister" in the API endpoint refers to insurance claims or accidents in Colombian insurance terminology.
- "Pérdida Menor Cuantía" indicates minor loss claims.
- Each claim record includes a unique ID, accident date, and protection type.

### More information

The sections below are general product documentation (not part of the API contract).

---

## Common Use Cases

-   **Vehicle Purchasing**: Verify insurance claim history before purchasing a used vehicle.
-   **Insurance Underwriting**: Assess vehicle risk and insurance history for policy underwriting.
-   **Fleet Management**: Check insurance claims for vehicles in your fleet.
-   **Vehicle Valuation**: Use claim history to assess vehicle condition and value.

## Official Sources & Reliability

We connect directly with Fasecolda's official public registry to ensure you receive verified, up-to-date public-registry records.
Every query is handled with strict adherence to security and regulatory standards.

## Key Benefits

-   **Risk Assessment**: Access public-registry insurance claim history from Fasecolda to assess vehicle risk.
-   **Instant Results**: Process verifications in seconds, perfect for real-time vehicle checks.
-   **Trusted Data**: Rely on data sourced directly from Fasecolda's official public registry.
-   **Easy Integration**: Connect easily via our REST API or use our compatible SDKs.

## Compliance & Security

We prioritize the safety of your data. Verifik uses advanced encryption (HTTPS/TLS 1.3) and strict privacy management standards to ensure confidentiality.
Our service is monitored 24/7 for availability and offers role-based access controls to keep your team's access secure.

## About Verifik

Verifik is a leading platform for identity verification, compliance, and fraud prevention across Latin America.
Our APIs automate KYC, KYB, AML, vehicle validation, and biometric validation processes, connecting businesses with official data sources in Colombia, Mexico, Peru, Chile, Uruguay, Argentina, Brazil, and beyond.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/fasecolda/sinister
```

- Query params: `plate`
