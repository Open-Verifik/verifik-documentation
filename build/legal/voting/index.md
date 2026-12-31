# Voting

> Retrieve voting information for Colombian citizens
> Canonical docs: https://docs.verifik.co/legal/voting/

### Endpoint

**GET** `https://api.verifik.co/v2/co/registraduria/votacion`

Retrieve voting details from the Registraduría Nacional del Estado Civil for a Colombian citizen by document number: address, department, municipality, polling table and voting station.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `String` | Yes | — | Document number of the person to consult, without spaces or points. Example: `123456789`. |

### Example Query

```json
{
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "documentNumber": "123456789",
    "firstName": "María",
    "lastName": "González",
    "fullName": "María González",
    "address": "Calle 123 #45-67",
    "department": "Cundinamarca",
    "municipality": "Bogotá D.C.",
    "pollingTable": "123",
    "votingStation": "Colegio San José",
    "votingStationAddress": "Carrera 7 #32-16",
    "status": "active"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Voter not found",
  "code": "VOTER_NOT_FOUND"
}
```

## Retrieve Voting Information for Colombian Citizens

## Use Cases

- **Voter Registration Verification**: Confirm voter registration status
- **Election Day Support**: Help voters find their polling locations
- **Demographic Analysis**: Analyze voter distribution and demographics
- **Election Monitoring**: Track voter participation and registration
- **Civic Engagement**: Support democratic processes and voter education

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/votacion
```

- Query params: `documentNumber`
