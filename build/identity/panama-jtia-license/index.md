# Panama — Engineering and architecture license (JTIA)

> Verify a Panamanian engineering, architecture, or technician license at the JTIA by cédula, license, or name.
> Canonical docs: https://docs.verifik.co/identity/panama-jtia-license/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/professional/jtia`

A hit includes the normalized cédula, name, license, and status.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <yourtoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | Panamanian cédula, also accepted as cedula. The API normalizes it (for example 8-224-2444). |
| `licenseNumber` | `string` | Conditional | — | Idoneidad or license. Alias: idoneidad. Example: `JTIA-100`. |
| `fullName` | `string` | Conditional | — | Name, 3 to 160 characters. Enough on its own. Example: `ANA RUIZ`. |

### Example Query

```json
{
  "documentNumber": "8-224-2444",
  "licenseNumber": "JTIA-100",
  "fullName": "ANA RUIZ"
}
```

### Sample Responses

#### 200 (Record found)

```json
{
  "data": {
    "documentNumber": "8-0224-02444",
    "fullName": "ANA RUIZ",
    "licenseNumber": "JTIA-100",
    "status": "IDONEO"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing parameter)

```json
{
  "code": "MissingParameter",
  "message": "One of cedula/documentNumber, idoneidad/licenseNumber, or fullName must be provided."
}
```

#### 404 (Not found)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (Unauthorized)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Source unavailable)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

The **JTIA license** lookup reads idoneidad for engineers, architects, and technicians. Send one of `documentNumber` (or `cedula`), `licenseNumber` (or `idoneidad`), or `fullName`. A cédula that cannot be normalized returns 409. A missing board row is 404 `NotFound`.

## What the call returns

- Normalized cédula
- `licenseNumber` and `fullName`
- `status`

## Use cases

- Verify an engineer before a building permit.
- Search by cédula when the license number is unknown.
- Search by name when you only have the contract.

---

## API Reference

### Notes

- Send a cédula, a license, or a name.
- An invalid cédula shape is 409.
- No JTIA row is 404 `NotFound`.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `documentNumber: "8-224-2444"` | 200 with the normalized cédula and license. |
| Missing required value | Omit cédula, license, and name | 409 MissingParameter. |
| Unknown value | `documentNumber: "1-1-1"` | 409 when the cédula cannot be normalized, or 404 when JTIA has no row. |

401 when the bearer token is missing or rejected.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/pa/professional/jtia
```

- Query params: `documentNumber`, `licenseNumber`, `fullName`
