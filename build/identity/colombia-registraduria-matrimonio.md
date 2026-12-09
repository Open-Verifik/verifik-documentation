# Colombia — Marriage civil registry (SCCRC)

> Search Colombian marriage civil registry records by document, name, or serial via GET /v2/co/registraduria/matrimonio (Registraduría SCCRC).
> Canonical docs: https://docs.verifik.co/identity/colombia-registraduria-matrimonio/

### Endpoint

**GET** `https://api.verifik.co/v2/co/registraduria/matrimonio`

Use this endpoint for marriage registry lookups. The same integration is available as POST with a JSON body. GET uses query parameters as shown below.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | NUIP/CC; requires sexo Example: `10000001`. |
| `sexo` | `string` | Conditional | — | Required for document or name search (MASCULINO / FEMENINO) |
| `serial` | `string` | Conditional | — | Marriage registry serial Example: `0042012345`. |
| `primerNombre` | `string` | Conditional | — | First given name (name mode) Example: `JUAN`. |
| `primerApellido` | `string` | Conditional | — | First surname (name mode) Example: `PEREZ`. |
| `fecha` | `string` | Conditional | — | Marriage date DD/MM/YYYY (name mode) Example: `20/06/2015`. |
| `segundoNombre` | `string` | No | — | Second given name Example: `CARLOS`. |
| `segundoApellido` | `string` | No | — | Second surname Example: `GOMEZ`. |

### Example Query

```json
{
  "documentNumber": "10000001",
  "sexo": "MASCULINO",
  "serial": "0042012345",
  "primerNombre": "JUAN",
  "primerApellido": "PEREZ",
  "fecha": "20/06/2015",
  "segundoNombre": "CARLOS",
  "segundoApellido": "GOMEZ"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "10000001",
    "firstName": "JUAN CARLOS",
    "lastName": "PEREZ GOMEZ",
    "fullName": "JUAN CARLOS PEREZ GOMEZ",
    "arrayName": [
      "JUAN",
      "CARLOS",
      "PEREZ",
      "GOMEZ"
    ],
    "sexo": "MASCULINO",
    "serial": "0042012345",
    "oficina": "NOTARIA UNICA - BOGOTA D.C.",
    "fecha": "20/06/2015",
    "recordType": "REGISTRO CIVIL DE MATRIMONIO"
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
  "message": "Provide serial, or documentNumber+sexo, or name fields with sexo and fecha"
}
```

Query the **marriage civil registry** (*registro civil de matrimonio*) from **Registraduría Nacional del Estado Civil** (**SCCRC**).

Provide **one** search mode:

1. **`documentNumber` + `sexo`** — document search (single record)
2. **`primerNombre` + `primerApellido` + `sexo` + `fecha`** — name search (may return **`matches`**)
3. **`serial`** — serial search (single record)

## What this API returns

- Single record **or** a **`matches`** array (name mode)
- **`documentNumber`**, **`documentType`**, names, **`sexo`**, **`serial`**
- **`oficina`** / **`expeditionPlace`**, **`fecha`** when available
- **`recordType`** — `REGISTRO CIVIL DE MATRIMONIO`
- A **signed** Verifik response wrapper

## Features

- Three search modes: **document**, **name**, or **serial**
- Name mode may return **`matches`**; document/serial return a single object
- **GET** and **POST** share the same handler

## Use cases

- Confirm a **marriage registry** hit for KYC / compliance
- Resolve marriage serials linked to a known document
- Name-based screening when only biographic data is available

### Notes

- Supply **exactly one** search mode (do not mix serial with document/name fields).
- **Sandbox:** document numbers **`10000001`–`10000010`**; name mode follows the same sandbox profiles as [by-name](/identity-validation/colombia/colombian-citizen-by-name).
- Temporary source availability issues may surface as **409** (`Endpoint_out_of_service`).
- Related: [Citizen by document](/identity-validation/colombia/colombian-citizen), [Citizen by name](/identity-validation/colombia/colombian-citizen-by-name), [Civil registry by serial](/identity/colombia-registraduria-serial), [Registraduría certificate](/identity/colombia-registraduria-certificate).

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/matrimonio
```

- Query params: `documentNumber`, `sexo`, `serial`, `primerNombre`, `primerApellido`, `fecha`, `segundoNombre`, `segundoApellido`
