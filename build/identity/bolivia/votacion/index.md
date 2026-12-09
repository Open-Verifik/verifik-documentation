# Bolivia - Voting Location

> Query official Bolivian electoral registry (OEP Yo Participo) by CI and date of birth. Returns polling place, table, voting eligibility, and residence details.
> Canonical docs: https://docs.verifik.co/identity/bolivia/votacion/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/votacion`

Query official Bolivian electoral registry (OEP Yo Participo) by CI and date of birth. Returns polling place, table, voting eligibility, and residence details.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer \<token\>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `String` | Yes | — | Document type. Allowed value: CI. Values: `CI`. |
| `documentNumber` | `String` | Yes | — | Bolivian CI number without expedition code (5–13 characters). Example: `4511200`. |
| `dateOfBirth` | `String` | Yes | — | Date of birth in DD/MM/YYYY format. Example: `27/03/1978`. |
| `force` | `String` | No | — | Set to true to bypass cache and fetch fresh data. |

### Example Query

```json
{
  "documentType": "CI",
  "documentNumber": "4511200",
  "dateOfBirth": "27/03/1978"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CI",
    "documentNumber": "4511200",
    "fullName": "LIDIA IRIARTE TORREZ",
    "votingStatus": "USTED ESTA HABILITADO/A PARA VOTAR",
    "country": "BOLIVIA",
    "department": "Cochabamba",
    "locality": "Cercado, Cochabamba",
    "election": "Elecciones Generales 2026",
    "pollingPlace": "Unidad Educativa Santa Maria Micaela",
    "pollingTable": "18"
  },
  "signature": {
    "dateTime": "July 2, 2026 3:00 PM",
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
  "message": "missing dateOfBirth\n"
}
```

Verifik queries **Yo Participo (OEP)** using **CI** and **date of birth**. Use this endpoint for **electoral verification**, **voter onboarding**, and **compliance** workflows where OEP data is permitted.

Returns electoral location details when the source provides them:

- **`documentType`** — allowed value: **CI**
- **`documentNumber`** — Bolivian identity document number (**5–13** characters)
- **`dateOfBirth`** — date of birth in **DD/MM/YYYY** format (must match OEP records)
- **`fullName`** — citizen full name from the electoral registry
- **`votingStatus`** — whether the citizen is enabled to vote
- **`department`**, **`locality`**, **`pollingPlace`**, **`pollingTable`** — electoral location fields
- **`election`** — election label or registry update note when provided
- **Optional fields** — `isJury`, `jurySortDate`, `politicalMembership`, `latitude`, `longitude` when included by the source
- **Signed** Verifik response

### Notes

- **`documentType`** must be **`CI`**; **`dateOfBirth`** is required and must match OEP records.
- Optional jury, militancy, and coordinate fields appear only when the source HTML/JSON includes them.
- Use **`force=true`** when you need to bypass cached MongoDB records.
- Treat responses as **sensitive personal data**; comply with applicable privacy laws.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/bo/votacion
```

- Query params: `documentType`, `documentNumber`, `dateOfBirth`, `force`
