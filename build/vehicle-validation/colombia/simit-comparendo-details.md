# SIMIT - Subpoena Details

> Get detailed information for a specific SIMIT traffic subpoena (comparendo) via GET /v2/co/simit/comparendo.
> Canonical docs: https://docs.verifik.co/vehicle-validation/colombia/simit-comparendo-details/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/comparendo`

The SIMIT Subpoena Details service returns detailed information for one traffic citation (*comparendo*) when you provide the document, subpoena number, and transit authority ID. It complements the list endpoint SIMIT - Fines (GET /v2/co/simit/comparendos), which returns all citations for a person.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Document type. Valid values: CC, CE, PA, PPT, NIT, RC, TI. |
| `documentNumber` | `string` | Yes | — | Document number to consult, without spaces or points. Example: `10000001`. |
| `numeroComparendo` | `string` | Yes | — | SIMIT subpoena / comparendo number. Example: `2561200100010000000001`. |
| `idOrganismoTransito` | `string` | Yes | — | Transit authority identifier from SIMIT. Example: `25612100`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001",
  "numeroComparendo": "2561200100010000000001",
  "idOrganismoTransito": "25612100"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "numeroComparendo": "2561200100010000000001",
    "idOrganismoTransito": "25612100",
    "documentType": "CC",
    "documentNumber": "10000001",
    "direccionComparendo": "CARRERA 43A CON CALLE 10 EL POBLADO",
    "infractorComparendo": "ANDRES ACOSTA",
    "tipoVehiculo": "AUTOMOVIL",
    "servicioVehiculo": "Particular"
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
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
  "message": "\"numeroComparendo\" is required"
}
```

### Notes

- To **list** all citations for a document, use **`GET /v2/co/simit/comparendos`** ([SIMIT - Fines](/vehicle-validation/colombia/simit-fines)).
- **Sandbox mode:** `documentNumber` **`10000001`**–**`10000010`** with matching comparendo/authority IDs return fixtures; **`90040401`** returns **404**.
- SIMIT portal **availability** and **captcha** handling are environment-dependent.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/comparendo
```

- Query params: `documentType`, `documentNumber`, `numeroComparendo`, `idOrganismoTransito`
