# Colombia — Citizen lookup via Registraduría (SCCRC)

> Look up a Colombian birth civil registry record by document number via GET /v2/co/cedula/registraduria (Registraduría SCCRC only).
> Canonical docs: https://docs.verifik.co/identity/colombia-cedula-registraduria/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/registraduria`

Use this endpoint when you need a document-only SCCRC lookup. The same integration is available as POST with a JSON body. GET uses query parameters as shown below.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Must be CC |
| `documentNumber` | `string` | Yes | — | Colombian cédula number Example: `1032386359`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1032386359"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1032386359",
    "firstName": "LILIA MANUELA",
    "lastName": "LESPORT FERNANDEZ",
    "fullName": "LILIA MANUELA LESPORT FERNANDEZ",
    "arrayName": [
      "LILIA",
      "MANUELA",
      "LESPORT",
      "FERNANDEZ"
    ],
    "sexo": "FEMENINO",
    "serial": "0043721066",
    "oficina": "NOTARIA 1 VILLANUEVA - LA GUAJIRA",
    "expeditionPlace": "NOTARIA 1 VILLANUEVA - LA GUAJIRA",
    "fecha": "29 DE DICIEMBRE DE 2009",
    "dateOfBirth": "29 DE DICIEMBRE DE 2009",
    "recordType": "REGISTRO CIVIL DE NACIMIENTO"
  },
  "signature": {
    "dateTime": "July 22, 2026 12:00 PM",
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
  "message": "missing documentNumber"
}
```

Look up a **birth civil registry** record (*registro civil de nacimiento*) from **Registraduría Nacional del Estado Civil** (**SCCRC**) using a Colombian **cédula (CC)** document number.

Unlike [citizen by document](/identity-validation/colombia/colombian-citizen) (`/v2/co/cedula`), this endpoint hits **Registraduría only** — it does **not** try Procuraduría or DIAN. Use it to isolate SCCRC document-mode behavior.

## What this API returns

- **`documentNumber`**, **`documentType`**
- **`firstName`**, **`lastName`**, **`fullName`**, **`arrayName`**
- **`sexo`**, **`serial`**
- **`oficina`** / **`expeditionPlace`**, **`fecha`** / **`dateOfBirth`** when available
- **`recordType`** — `REGISTRO CIVIL DE NACIMIENTO`
- A **signed** Verifik response wrapper

## Features

- Direct **SCCRC document-mode** lookup (CC only)
- Skips Procuraduría and DIAN
- Single-record response (not a `matches` array)
- **GET** and **POST** share the same handler

## Use cases

- Test or debug Registraduría document search in isolation
- Prefer SCCRC document mode when other `/cedula` sources are not needed
- Compare document-mode vs [lookup by name](/identity-validation/colombia/colombian-citizen-by-name)

### Notes

- **`documentType`** must be **`CC`**.
- SCCRC document search may return **404** even when [by-name](/identity-validation/colombia/colombian-citizen-by-name) finds the same person — upstream recall differs by search mode.
- Temporary source availability issues may surface as **409** (`Endpoint_out_of_service`).
- Related: [Citizen by document](/identity-validation/colombia/colombian-citizen), [Citizen by name](/identity-validation/colombia/colombian-citizen-by-name), [Civil registry by serial](/identity/colombia-registraduria-serial).

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/registraduria
```

- Query params: `documentType`, `documentNumber`
