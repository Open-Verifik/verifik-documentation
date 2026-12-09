# Colombia — National ID with extra data (CC)

> Verify Colombian Cédula de Ciudadanía with extended official fields via GET /v2/co/cedula/extra.
> Canonical docs: https://docs.verifik.co/identity/colombia-full-id/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/extra`

The same integration is available as POST with a JSON body containing the same fields. GET uses query parameters as shown below.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Must be CC. |
| `documentNumber` | `string` | Yes | — | CC number without spaces or punctuation. Example: `123456789`. |
| `date` | `string` | Yes | — | Issue date of the document in DD/MM/YYYY. Example: `10/10/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "10/10/2020"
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
    "expeditionDate": "2022-05-10T00:00:00.000Z",
    "expeditionPlace": {
      "municipio": "BOGOTA D.C.",
      "departamento": "BOGOTA"
    },
    "dateOfBirth": "1999-05-07T00:00:00.000Z",
    "gender": "HOMBRE",
    "isAlive": true
  },
  "signature": {
    "dateTime": "August 23, 2022 11:42 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Out of Service / Missing Param)

```json
{
  "code": "Conflict",
  "message": "Endpoint_out_of_service"
}
```

#### 409 (Out of Service / Missing Param) (2)

```json
{
  "code": "MissingParameter",
  "message": "date format required: DD/MM/YYYY\n"
}
```

See the product page: [Colombia KYC API](https://verifik.co/en/colombia-kyc-api/).

Verifik returns **extended Colombian national ID** data for **Cédula de Ciudadanía (CC)** holders by matching **document number** and **issue date** against official sources. Typical fields include **full name**, **expedition** place and date, **date of birth**, **gender**, and **living status** when returned by the source.

This dataset is **more sensitive** than the basic cédula lookup; use it only where your policy and law allow.

If you need the **same style of enriched record** but **without** supplying the **issue date** up front, use **[National ID premium (CC)](/identity-validation/colombia/colombian-cedula-premium)** (`GET`/`POST /v2/co/cedula/premium` — expedition date resolved automatically; **CC only**, premium pricing).

## What this API returns

- **Identity** fields (name parts, document type/number)
- **Expedition** metadata (date, place) aligned to the query
- **Extended personal fields** such as **date of birth**, **gender**, and **isAlive** when available
- **Signed** responses; repeat lookups may be **cached**

## Features

- **CC-only** validation at the API layer
- **Issue date** (`date`) must match **`DD/MM/YYYY`**

## Use cases

- **High-assurance KYC** with demographic confirmation
- **Fraud and impersonation** risk reduction when issue date is known

### Notes

- **`date`** is the **document issue date**, not the date of birth.
- **404 vs 409 semantics**: The **404** status is strictly reserved for confirmed registry non-existence or date mismatch (verified by 2 consecutive checks). Upstream government registry downtime or timeouts return **409 `Endpoint_out_of_service`** without credit deduction.
- Wrong **`DD/MM/YYYY`** format returns **409 `MissingParameter`**.
- **`GET`** and **`POST`** share the same handler; use **`POST`** if you prefer a JSON body.
- Returned fields may include **special-category personal data**; comply with Colombian privacy rules and your contracts.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/extra
```

- Query params: `documentType`, `documentNumber`, `date`
