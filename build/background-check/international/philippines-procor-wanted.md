# Philippines Most Wanted – Cordillera Region

> Screen a person or organization against the Philippines Most Wanted – Cordillera Region published by the Philippine National Police, Cordillera region.
> Canonical docs: https://docs.verifik.co/background-check/international/philippines-procor-wanted/

### Endpoint

**GET** `https://api.verifik.co/v2/philippines-procor-wanted`

A successful response returns data.fullName, data.firstName and data.lastName when the source record splits the name, data.documentNumber when you sent one, data.foundInPhilippinesProcorWanted, and data.details. On a match, details includes the listed name, the publishing agency, the notice type, and remarks. The signature object inclu…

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
    "foundInPhilippinesProcorWanted": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Philippines Most Wanted – Cordillera Region",
      "sourceList": "philippines-procor-wanted",
      "agency": "the Philippine National Police, Cordillera region",
      "noticeType": "Wanted notice",
      "remarks": "Sample match payload for this wanted list."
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
    "foundInPhilippinesProcorWanted": false,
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

Screen a person or organization against the **Philippines Most Wanted – Cordillera Region**. The Philippine National Police, Cordillera region publishes this list for the Philippines.

The Cordillera regional police publish a most-wanted list for that region. A match means the queried name appears on that public wanted list.

Send `fullName`, `documentNumber`, or both. At least one of the two is required. The response sets `foundInPhilippinesProcorWanted` to `true` when the query matches a published record and to `false` when it does not. On a match, `details` includes the listed name, the publishing agency, the notice type, and remarks. Use the result in KYC, AML/CFT, vendor onboarding, and payment screening. Review every match before you rely on it. This call does not replace the official list and it is not a legal determination.

## API Reference

### Use Cases

- **Law-enforcement screening:** Check whether a subject is published as wanted by this authority.
- **Enhanced due diligence:** Review a name that matches a public wanted notice before you proceed.
- **Case records:** Store the certified response with the screening file.

### Notes

- Send `fullName` or `documentNumber`. At least one is required. If both are missing, the API returns HTTP 409 with code `MissingParameter` and the message `Either fullName or documentNumber must be provided`.
- `foundInPhilippinesProcorWanted` is `true` when the query matches a record on this list and `false` when it does not. `details` is an empty object when there is no match.
- The match example shows the response shape. A live match returns the attributes published for that record on this list.
- A match is a screening result for compliance review. It is not a legal determination and it does not replace the official source.
- Authenticate with a Bearer JWT in the `Authorization` header. Create or renew the JWT with the [authentication API](/authentication/renew-your-token-jwt).
- The result reflects the list at the time of the call. Run a new request when you need a later result.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/philippines-procor-wanted
```

- Query params: `fullName`, `documentNumber`
