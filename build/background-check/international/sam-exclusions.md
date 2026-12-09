# US SAM Procurement Exclusions

> Screen a person or organization against the US SAM Procurement Exclusions published by the System for Award Management.
> Canonical docs: https://docs.verifik.co/background-check/international/sam-exclusions/

### Endpoint

**GET** `https://api.verifik.co/v2/sam-exclusions`

A successful response returns data.fullName, data.firstName and data.lastName when the source record splits the name, data.documentNumber when you sent one, data.foundInSamExclusions, and data.details. On a match, details includes the excluded party, the exclusion type, the agency, and the active dates. The signature object includes da…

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
    "foundInSamExclusions": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "US SAM Procurement Exclusions",
      "sourceList": "sam-exclusions",
      "exclusionType": "Ineligible",
      "agency": "the System for Award Management",
      "activeDate": "2024-01-01",
      "terminationDate": "2027-01-01"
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
    "foundInSamExclusions": false,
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

Screen a person or organization against the **US SAM Procurement Exclusions**. The System for Award Management publishes this list for the United States.

SAM exclusions identify parties that are suspended, debarred, or otherwise ineligible for federal contracts, grants, and other federal awards.

Send `fullName`, `documentNumber`, or both. At least one of the two is required. The response sets `foundInSamExclusions` to `true` when the query matches a published record and to `false` when it does not. On a match, `details` includes the excluded party, the exclusion type, the agency, and the active dates. Use the result in KYC, AML/CFT, vendor onboarding, and payment screening. Review every match before you rely on it. This call does not replace the official list and it is not a legal determination.

## API Reference

### Use Cases

- **Award screening:** Check a bidder or recipient before a federal award or payment.
- **Exclusion status:** Read the exclusion type and dates returned for the queried party.
- **Records:** Keep the certified response with the award file.

### Notes

- Send `fullName` or `documentNumber`. At least one is required. If both are missing, the API returns HTTP 409 with code `MissingParameter` and the message `Either fullName or documentNumber must be provided`.
- `foundInSamExclusions` is `true` when the query matches a record on this list and `false` when it does not. `details` is an empty object when there is no match.
- The match example shows the response shape. A live match returns the attributes published for that record on this list.
- A match is a screening result for compliance review. It is not a legal determination and it does not replace the official source.
- Authenticate with a Bearer JWT in the `Authorization` header. Create or renew the JWT with the [authentication API](/authentication/renew-your-token-jwt).
- The result reflects the list at the time of the call. Run a new request when you need a later result.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/sam-exclusions
```

- Query params: `fullName`, `documentNumber`
