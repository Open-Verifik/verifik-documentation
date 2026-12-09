# Colombia — Military service status

> Query Colombian military service (situación militar) using a Cédula de Ciudadanía (CC). Returns status and related details from official sources.
> Canonical docs: https://docs.verifik.co/identity/colombia-situacion-militar/

### Endpoint

**GET** `https://api.verifik.co/v2/co/situacion-militar`

Send documentType and documentNumber as query parameters. documentType must be CC (Cédula de Ciudadanía). documentNumber is the citizen’s ID number without spaces or separators, as registered.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Must be CC. The API does not accept CE, PPT, or other document types here. |
| `documentNumber` | `string` | Yes | — | Number of the Cédula de Ciudadanía to query. Example: `1121329661`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1121329661"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "adress": "Example address or guidance text from the source",
    "documentNumber": "1121329661",
    "documentType": "CC",
    "fullName": "LASTNAME FIRSTNAME",
    "place": "Place text from the military record",
    "remissSince": "Date or status text when applicable",
    "state": "Military situation or classification text"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 20, 2026 10:00 AM"
  },
  "id": "ABC12"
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
  "message": "Validation error (e.g. missing query parameter or documentType not CC)."
}
```

Verifik’s **Military service status** endpoint retrieves a person’s **situación militar** (military situation) for Colombian citizens identified by **Cédula de Ciudadanía (CC)**. Use it for onboarding, workforce eligibility, or compliance checks where military obligation status is required.

The integration queries official Colombian military sources. Only **`documentType=CC`** is supported; other ID types are rejected at validation.

## API Reference

### Notes

- Only **`CC`** is valid for **`documentType`**. If a client or Explorer UI lists other document types, sending anything other than **`CC`** still results in validation failure (**409**).
- Responses are derived from live consultation of official systems; availability and field population may vary by record.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/situacion-militar
```

- Query params: `documentType`, `documentNumber`
