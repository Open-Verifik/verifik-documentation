# EU Consolidated Travel Bans

> Screen a person or organization against the EU Consolidated Travel Bans published by the Council of the European Union.
> Canonical docs: https://docs.verifik.co/background-check/international/eu-travel-bans/

### Endpoint

**GET** `https://api.verifik.co/v2/eu-travel-bans`

A successful response returns data.fullName, data.firstName and data.lastName when the source record splits the name, data.documentNumber when you sent one, data.foundInEuTravelBans, and data.details. On a match, details includes the listed name, the restriction program, the issuing authority, and remarks. The signature object includes…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Full legal name of the person, or the registered name of the organization. Required when documentNumber is not sent. Example: `SAMPLE DESIGNATED NAME`. |
| `documentNumber` | `string` | Conditional | — | Identification number or corporate registration number, without spaces. Required when fullName is not sent. Example: `A1234567`. |

### Example Query

```json
{
  "fullName": "SAMPLE DESIGNATED NAME",
  "documentNumber": "A1234567"
}
```

### Sample Responses

#### 200 (Match)

```json
{
  "data": {
    "fullName": "SAMPLE DESIGNATED NAME",
    "firstName": "SAMPLE",
    "lastName": "DESIGNATED NAME",
    "foundInEuTravelBans": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "EU Consolidated Travel Bans",
      "sourceList": "eu-travel-bans",
      "program": "EU Consolidated Travel Bans",
      "authority": "the Council of the European Union",
      "restriction": "Visa restriction",
      "remarks": "Sample visa-restriction payload."
    }
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (No match)

```json
{
  "data": {
    "fullName": "CLEAN SAMPLE NAME",
    "firstName": "CLEAN",
    "lastName": "SAMPLE NAME",
    "foundInEuTravelBans": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

Screen a person or organization against the **EU Consolidated Travel Bans**. The Council of the European Union publishes this list for the European Union.

The consolidated travel-ban list names persons who are prohibited from entering or transiting the European Union under Council decisions.

Send `fullName`, `documentNumber`, or both. At least one of the two is required. The response sets `foundInEuTravelBans` to `true` when the query matches a published record and to `false` when it does not. On a match, `details` includes the listed name, the restriction program, the issuing authority, and remarks. Use the result in KYC, AML/CFT, vendor onboarding, and payment screening. Review every match before you rely on it. This call does not replace the official list and it is not a legal determination.

## API Reference

### Use Cases

- **Travel and visa screening:** Check a person against this published visa-restriction list.
- **Sanctions programs:** Use the result where a compliance program references visa bans.
- **Records:** Store the certified response with the other screening results.

### Notes

- Send `fullName` or `documentNumber`. At least one is required. If both are missing, the API returns HTTP 409 with code `MissingParameter` and the message `Either fullName or documentNumber must be provided`.
- `foundInEuTravelBans` is `true` when the query matches a record on this list and `false` when it does not. `details` is an empty object when there is no match.
- The match example shows the response shape. A live match returns the attributes published for that record on this list.
- A match is a screening result for compliance review. It is not a legal determination and it does not replace the official source.
- Authenticate with a Bearer JWT in the `Authorization` header. Create or renew the JWT with the [authentication API](/authentication/renew-your-token-jwt).
- The result reflects the list at the time of the call. Run a new request when you need a later result.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/eu-travel-bans
```

- Query params: `fullName`, `documentNumber`
