# Isle of Man FSA Disqualified Directors

> Screen a person or organization against the Isle of Man FSA Disqualified Directors published by the Isle of Man Financial Services Authority.
> Canonical docs: https://docs.verifik.co/background-check/international/isle-of-man-disqualified/

### Endpoint

**GET** `https://api.verifik.co/v2/isle-of-man-disqualified`

A successful response returns data.fullName, data.firstName and data.lastName when the source record splits the name, data.documentNumber when you sent one, data.foundInIsleOfManDisqualified, and data.details. On a match, details includes the person name, the authority, the disqualification status, and the relevant dates. The signature…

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
    "foundInIsleOfManDisqualified": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Isle of Man FSA Disqualified Directors",
      "sourceList": "isle-of-man-disqualified",
      "authority": "the Isle of Man Financial Services Authority",
      "status": "Disqualified",
      "fromDate": "2024-01-01",
      "toDate": "2029-01-01"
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
    "foundInIsleOfManDisqualified": false,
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

Screen a person or organization against the **Isle of Man FSA Disqualified Directors**. The Isle of Man Financial Services Authority publishes this list for the Isle of Man.

The Isle of Man Financial Services Authority publishes directors who are disqualified from acting as a director or from holding a regulated role.

Send `fullName`, `documentNumber`, or both. At least one of the two is required. The response sets `foundInIsleOfManDisqualified` to `true` when the query matches a published record and to `false` when it does not. On a match, `details` includes the person name, the authority, the disqualification status, and the relevant dates. Use the result in KYC, AML/CFT, vendor onboarding, and payment screening. Review every match before you rely on it. This call does not replace the official list and it is not a legal determination.

## API Reference

### Use Cases

- **Director screening:** Check a director or officer against this disqualification register.
- **Corporate onboarding:** Use the result before a board appointment or company formation.
- **Records:** Retain the certified response in the corporate file.

### Notes

- Send `fullName` or `documentNumber`. At least one is required. If both are missing, the API returns HTTP 409 with code `MissingParameter` and the message `Either fullName or documentNumber must be provided`.
- `foundInIsleOfManDisqualified` is `true` when the query matches a record on this list and `false` when it does not. `details` is an empty object when there is no match.
- The match example shows the response shape. A live match returns the attributes published for that record on this list.
- A match is a screening result for compliance review. It is not a legal determination and it does not replace the official source.
- Authenticate with a Bearer JWT in the `Authorization` header. Create or renew the JWT with the [authentication API](/authentication/renew-your-token-jwt).
- The result reflects the list at the time of the call. Run a new request when you need a later result.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/isle-of-man-disqualified
```

- Query params: `fullName`, `documentNumber`
