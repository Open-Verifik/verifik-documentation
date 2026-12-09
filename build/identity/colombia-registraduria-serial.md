# Colombia — Civil registry lookup by serial (SCCRC)

> Locate a Colombian birth civil registry record by serial number via GET /v2/co/registraduria/serial (Registraduría SCCRC).
> Canonical docs: https://docs.verifik.co/identity/colombia-registraduria-serial/

### Endpoint

**GET** `https://api.verifik.co/v2/co/registraduria/serial`

Use this endpoint when you have the civil registry serial and need the linked identity fields. The same integration is available as POST with a JSON body. GET uses query parameters as shown below.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `serial` | `string` | Yes | — | Civil registry serial (up to 10 digits; leading zeros allowed) Example: `0031058170`. |

### Example Query

```json
{
  "serial": "0031058170"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "10000001",
    "firstName": "ALIXON DAYANA",
    "lastName": "TORRES MORA",
    "fullName": "ALIXON DAYANA TORRES MORA",
    "arrayName": [
      "ALIXON",
      "DAYANA",
      "TORRES",
      "MORA"
    ],
    "sexo": "FEMENINO",
    "serial": "0031058170",
    "oficina": "NOTARIA UNICA - BOGOTA D.C.",
    "expeditionPlace": "NOTARIA UNICA - BOGOTA D.C.",
    "fecha": "15/03/1990",
    "dateOfBirth": "15/03/1990",
    "recordType": "REGISTRO CIVIL DE NACIMIENTO"
  },
  "signature": {
    "dateTime": "July 20, 2026 12:00 PM",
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
  "message": "missing serial"
}
```

Locate a **birth civil registry** record (*registro civil de nacimiento*) from **Registraduría Nacional del Estado Civil** (**SCCRC**) using the **serial** printed on the registry document.

This complements [citizen by document](/identity-validation/colombia/colombian-citizen) and [lookup by name](/identity-validation/colombia/colombian-citizen-by-name) when you already have the civil-registry serial.

## What this API returns

- **`documentNumber`**, **`documentType`** — NUIP/CC when present
- **`firstName`**, **`lastName`**, **`fullName`**, **`arrayName`**
- **`sexo`**, **`serial`**
- **`oficina`** / **`expeditionPlace`**, **`fecha`** / **`dateOfBirth`** when available
- **`recordType`** — `REGISTRO CIVIL DE NACIMIENTO`
- A **signed** Verifik response wrapper

## Features

- Lookup by **serial** printed on the *registro civil de nacimiento*
- Single-record response (not a `matches` array)
- **GET** and **POST** share the same handler

## Use cases

- Digitize or validate data from a physical **registro civil**
- Resolve NUIP/CC from a known civil-registry serial
- Audit trails that store serials instead of document numbers

### Notes

- **`serial`** is digits only (padding with leading zeros is accepted).
- **Sandbox example serial:** `0031058170` (maps to sandbox document numbers in the **`10000001`–`10000010`** range).
- Temporary source availability issues may surface as **409** (`Endpoint_out_of_service`).
- Related: [Registraduría certificate](/identity/colombia-registraduria-certificate), [Citizen by name](/identity-validation/colombia/colombian-citizen-by-name), [Marriage registry](/identity/colombia-registraduria-matrimonio).

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/serial
```

- Query params: `serial`
