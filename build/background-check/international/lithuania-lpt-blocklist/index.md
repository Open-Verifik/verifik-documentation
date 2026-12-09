# Lithuania Illegal Gambling Operators

> Screen a person or organization against the Lithuania Illegal Gambling Operators published by the Gambling Supervision Authority of Lithuania.
> Canonical docs: https://docs.verifik.co/background-check/international/lithuania-lpt-blocklist/

Screen a person or organization against the **Lithuania Illegal Gambling Operators**. The Gambling Supervision Authority of Lithuania publishes this list for Lithuania.

Lithuania's gambling supervisor publishes remote-gambling operators that offer gambling in Lithuania without a licence.

Send `fullName`, `documentNumber`, or both. At least one of the two is required. The response sets `foundInLithuaniaLptBlocklist` to `true` when the query matches a published record and to `false` when it does not. On a match, `details` includes the named party, the authority that issued the warning, the warning date, and the activity described. Use the result in KYC, AML/CFT, vendor onboarding, and payment screening. Review every match before you rely on it. This call does not replace the official list and it is not a legal determination.

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/lithuania-lpt-blocklist
```

A successful response returns `data.fullName`, `data.firstName` and `data.lastName` when the source record splits the name, `data.documentNumber` when you sent one, `data.foundInLithuaniaLptBlocklist`, and `data.details`. On a match, `details` includes the named party, the authority that issued the warning, the warning date, and the activity described. The `signature` object includes `dateTime` and the message `Certified by Verifik.co`. When `foundInLithuaniaLptBlocklist` is `false`, `details` is an empty object.

### Headers

| Name          | Value              | Description     |
| ------------- | ------------------ | --------------- |
| Content-Type  | `application/json` | Request format  |
| Accept        | `application/json` | Response format |
| Authorization | `Bearer <token>`   | Verifik JWT     |

### Parameters

| Parameter        | Type   | Required    | Example                  | Description                                                                                                            |
| ---------------- | ------ | ----------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `fullName`       | string | Conditional | `SAMPLE DESIGNATED NAME` | Full legal name of the person, or the registered name of the organization. Required when `documentNumber` is not sent. |
| `documentNumber` | string | Conditional | `A1234567`               | Identification number or corporate registration number, without spaces. Required when `fullName` is not sent.          |

### Use Cases

- **Consumer-protection screening:** Check whether a firm is named on this public warning list before a customer sends funds.
- **Fraud prevention:** Review unauthorized-activity warnings during onboarding of a financial intermediary.
- **Records:** Keep the certified response with the onboarding file.

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/lithuania-lpt-blocklist",
  params: {
    fullName: "SAMPLE DESIGNATED NAME",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/lithuania-lpt-blocklist"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "fullName": "SAMPLE DESIGNATED NAME",
}

response = requests.get(url, headers=headers, params=params)
response.raise_for_status()
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/lithuania-lpt-blocklist?fullName=SAMPLE%20DESIGNATED%20NAME" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

### Response

#### 200 (Match)

```json
{
  "data": {
    "fullName": "SAMPLE DESIGNATED NAME",
    "firstName": "SAMPLE",
    "lastName": "DESIGNATED NAME",
    "foundInLithuaniaLptBlocklist": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Lithuania Illegal Gambling Operators",
      "sourceList": "lithuania-lpt-blocklist",
      "authority": "the Gambling Supervision Authority of Lithuania",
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
    "foundInLithuaniaLptBlocklist": false,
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

### Notes

- Send `fullName` or `documentNumber`. At least one is required. If both are missing, the API returns HTTP 409 with code `MissingParameter` and the message `Either fullName or documentNumber must be provided`.
- `foundInLithuaniaLptBlocklist` is `true` when the query matches a record on this list and `false` when it does not. `details` is an empty object when there is no match.
- The match example shows the response shape. A live match returns the attributes published for that record on this list.
- A match is a screening result for compliance review. It is not a legal determination and it does not replace the official source.
- Authenticate with a Bearer JWT in the `Authorization` header. Create or renew the JWT with the [authentication API](/authentication/renew-your-token-jwt).
- The result reflects the list at the time of the call. Run a new request when you need a later result.
