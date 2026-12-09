# Malaysia Financial Consumer Alert List

> Screen a person or organization against the Malaysia Financial Consumer Alert List published by Bank Negara Malaysia.
> Canonical docs: https://docs.verifik.co/background-check/international/malaysia-bnm-fca/

### Endpoint

**GET** `https://api.verifik.co/v2/malaysia-bnm-fca`

A successful response returns data.fullName, data.firstName and data.lastName when the source record splits the name, data.documentNumber when you sent one, data.foundInMalaysiaBnmFca, and data.details. On a match, details includes the named party, the authority that issued the warning, the warning date, and the activity described. The…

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
    "foundInMalaysiaBnmFca": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Malaysia Financial Consumer Alert List",
      "sourceList": "malaysia-bnm-fca",
      "authority": "Bank Negara Malaysia",
      "warningDate": "2024-06-15",
      "activity": "Unauthorized activity",
      "summary": "Sample match payload for this public warning list."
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
    "foundInMalaysiaBnmFca": false,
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

Screen a person or organization against the **Malaysia Financial Consumer Alert List**. Bank Negara Malaysia publishes this list for Malaysia.

Bank Negara Malaysia's Financial Consumer Alert list names entities that are not authorized to accept deposits or to provide regulated financial services in Malaysia.

Send `fullName`, `documentNumber`, or both. At least one of the two is required. The response sets `foundInMalaysiaBnmFca` to `true` when the query matches a published record and to `false` when it does not. On a match, `details` includes the named party, the authority that issued the warning, the warning date, and the activity described. Use the result in KYC, AML/CFT, vendor onboarding, and payment screening. Review every match before you rely on it. This call does not replace the official list and it is not a legal determination.

## API Reference

### Use Cases

- **Consumer-protection screening:** Check whether a firm is named on this public warning list before a customer sends funds.
- **Fraud prevention:** Review unauthorized-activity warnings during onboarding of a financial intermediary.
- **Records:** Keep the certified response with the onboarding file.

### Notes

- Send `fullName` or `documentNumber`. At least one is required. If both are missing, the API returns HTTP 409 with code `MissingParameter` and the message `Either fullName or documentNumber must be provided`.
- `foundInMalaysiaBnmFca` is `true` when the query matches a record on this list and `false` when it does not. `details` is an empty object when there is no match.
- The match example shows the response shape. A live match returns the attributes published for that record on this list.
- A match is a screening result for compliance review. It is not a legal determination and it does not replace the official source.
- Authenticate with a Bearer JWT in the `Authorization` header. Create or renew the JWT with the [authentication API](/authentication/renew-your-token-jwt).
- The result reflects the list at the time of the call. Run a new request when you need a later result.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/malaysia-bnm-fca
```

- Query params: `fullName`, `documentNumber`
