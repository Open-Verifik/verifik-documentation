# US Office of Antiboycott Compliance Requester List

> Screen a person or organization against the US Office of Antiboycott Compliance Requester List published by the Bureau of Industry and Security.
> Canonical docs: https://docs.verifik.co/background-check/international/bis-antiboycott-requesters/

### Endpoint

**GET** `https://api.verifik.co/v2/bis-antiboycott-requesters`

A successful response returns data.fullName, data.firstName and data.lastName when the source record splits the name, data.documentNumber when you sent one, data.foundInBisAntiboycottRequesters, and data.details. On a match, details includes the party name, the regulator, the action type, the action date, and a short summary. The signa…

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
    "foundInBisAntiboycottRequesters": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "US Office of Antiboycott Compliance Requester List",
      "sourceList": "bis-antiboycott-requesters",
      "regulator": "the Bureau of Industry and Security",
      "actionType": "Enforcement action",
      "actionDate": "2024-06-15",
      "summary": "Sample match payload for this regulatory list."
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
    "foundInBisAntiboycottRequesters": false,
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

Screen a person or organization against the **US Office of Antiboycott Compliance Requester List**. The Bureau of Industry and Security publishes this list for the United States.

The requester list names parties reported for asking a U.S. person to support an unsanctioned foreign boycott. U.S. antiboycott rules require those requests to be reported and not obeyed.

Send `fullName`, `documentNumber`, or both. At least one of the two is required. The response sets `foundInBisAntiboycottRequesters` to `true` when the query matches a published record and to `false` when it does not. On a match, `details` includes the party name, the regulator, the action type, the action date, and a short summary. Use the result in KYC, AML/CFT, vendor onboarding, and payment screening. Review every match before you rely on it. This call does not replace the official list and it is not a legal determination.

## API Reference

### Use Cases

- **Supervisory screening:** Check firms, directors, and counterparties against this regulator's published actions.
- **Financial-sector due diligence:** Use the result when onboarding a correspondent, broker, or vendor.
- **Policy evidence:** Retain the certified response when your procedure names this source.

### Notes

- Send `fullName` or `documentNumber`. At least one is required. If both are missing, the API returns HTTP 409 with code `MissingParameter` and the message `Either fullName or documentNumber must be provided`.
- `foundInBisAntiboycottRequesters` is `true` when the query matches a record on this list and `false` when it does not. `details` is an empty object when there is no match.
- The match example shows the response shape. A live match returns the attributes published for that record on this list.
- A match is a screening result for compliance review. It is not a legal determination and it does not replace the official source.
- Authenticate with a Bearer JWT in the `Authorization` header. Create or renew the JWT with the [authentication API](/authentication/renew-your-token-jwt).
- The result reflects the list at the time of the call. Run a new request when you need a later result.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/bis-antiboycott-requesters
```

- Query params: `fullName`, `documentNumber`
