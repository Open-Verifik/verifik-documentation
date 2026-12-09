# Colombia — Citizen lookup by name (SCCRC)

> Reverse-lookup Colombian birth civil registry records by names, sex, and date of birth via GET /v2/co/cedula/by-name (Registraduría SCCRC).
> Canonical docs: https://docs.verifik.co/identity-validation/colombia/colombian-citizen-by-name/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/by-name`

Use this endpoint when you need to find birth registry candidates by name. The same integration is available as POST with a JSON body. GET uses query parameters as shown below.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `primerNombre` | `string` | Yes | — | First given name Example: `MARIA`. |
| `primerApellido` | `string` | Yes | — | First surname Example: `LOPEZ`. |
| `sexo` | `string` | Yes | — | Sex as registered. Allowed: MASCULINO, FEMENINO (also M / F) Values: `MASCULINO`, `FEMENINO`, `M`, `F`. |
| `fecha` | `string` | Yes | — | Date of birth in DD/MM/YYYY Example: `15/03/1990`. |
| `segundoNombre` | `string` | No | — | Second given name Example: `ELENA`. |
| `segundoApellido` | `string` | No | — | Second surname Example: `GARCIA`. |

### Example Query

```json
{
  "primerNombre": "MARIA",
  "primerApellido": "LOPEZ",
  "sexo": "FEMENINO",
  "fecha": "15/03/1990",
  "segundoNombre": "ELENA",
  "segundoApellido": "GARCIA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "matches": [
      {
        "documentType": "CC",
        "documentNumber": "10000001",
        "firstName": "MARIA ELENA",
        "lastName": "LOPEZ GARCIA",
        "fullName": "MARIA ELENA LOPEZ GARCIA",
        "arrayName": [
          "MARIA",
          "ELENA",
          "LOPEZ",
          "GARCIA"
        ],
        "sexo": "FEMENINO",
        "serial": "0031010001",
        "oficina": "NOTARIA UNICA - BOGOTA D.C.",
        "expeditionPlace": "NOTARIA UNICA - BOGOTA D.C.",
        "fecha": "15/03/1990",
        "dateOfBirth": "15/03/1990",
        "recordType": "REGISTRO CIVIL DE NACIMIENTO"
      }
    ],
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
  "message": "missing primerNombre"
}
```

Search the **Registraduría Nacional del Estado Civil** birth civil registry (**SCCRC**) using **names**, **sex**, and **date of birth**. Unlike [Colombian citizen by document](/identity-validation/colombia/colombian-citizen), this endpoint is a **reverse lookup** and may return **multiple matches**.

Use this when you know personal identity attributes but not the NUIP/CC, or when you need to confirm possible registry hits before a document-based check.

## What this API returns

- **`matches`** — array of civil-registry hits (zero or more)
- **`documentNumber`**, **`documentType`** — NUIP/CC when present on the record
- **`firstName`**, **`lastName`**, **`fullName`**, **`arrayName`** — name parts
- **`sexo`**, **`serial`** — sex and civil-registry serial
- **`oficina`** / **`expeditionPlace`**, **`fecha`** / **`dateOfBirth`** — when Detalle enrichment is available
- **`recordType`** — `REGISTRO CIVIL DE NACIMIENTO`
- A **signed** Verifik response wrapper

## Features

- **Reverse lookup** against Registraduría **SCCRC** birth registry
- Response is always shaped as **`{ matches: [...] }`** (review every hit)
- Optional second name / surname improve precision
- **GET** and **POST** share the same handler

## Use cases

- Recover possible **NUIP/CC** candidates from known name + DOB
- Pre-screen applicants when only biographic data is available
- Cross-check name spelling against civil registry hits

### Notes

- Always inspect **`matches`**; name queries can return more than one person.
- **`fecha`** must be **`DD/MM/YYYY`** (date of birth).
- **Sandbox:** name queries map to fixed profiles with document numbers **`10000001`–`10000010`**. Example defaults: `MARIA` / `LOPEZ` / `FEMENINO` / `15/03/1990`.
- Temporary source availability issues may surface as **409** (`Endpoint_out_of_service`).
- Related: [Colombian citizen by document](/identity-validation/colombia/colombian-citizen), [Civil registry by serial](/identity/colombia-registraduria-serial), [Marriage civil registry](/identity/colombia-registraduria-matrimonio).

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/by-name
```

- Query params: `primerNombre`, `primerApellido`, `sexo`, `fecha`, `segundoNombre`, `segundoApellido`
