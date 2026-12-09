# Guernsey FSC Prohibitions and Disqualified Directors

> Screen a person or organization against the Guernsey FSC Prohibitions and Disqualified Directors published by the Guernsey Financial Services Commission.
> Canonical docs: https://docs.verifik.co/background-check/international/guernsey-gfsc-prohibitions/

Screen a person or organization against the **Guernsey FSC Prohibitions and Disqualified Directors**. The Guernsey Financial Services Commission publishes this list for Guernsey.

The Guernsey Financial Services Commission publishes prohibition orders and directors who are disqualified from acting in regulated roles.

Send `fullName`, `documentNumber`, or both. At least one of the two is required. The response sets `foundInGuernseyGfscProhibitions` to `true` when the query matches a published record and to `false` when it does not. On a match, `details` includes the person name, the authority, the disqualification status, and the relevant dates. Use the result in KYC, AML/CFT, vendor onboarding, and payment screening. Review every match before you rely on it. This call does not replace the official list and it is not a legal determination.

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/guernsey-gfsc-prohibitions
```

A successful response returns `data.fullName`, `data.firstName` and `data.lastName` when the source record splits the name, `data.documentNumber` when you sent one, `data.foundInGuernseyGfscProhibitions`, and `data.details`. On a match, `details` includes the person name, the authority, the disqualification status, and the relevant dates. The `signature` object includes `dateTime` and the message `Certified by Verifik.co`. When `foundInGuernseyGfscProhibitions` is `false`, `details` is an empty object.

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

- **Director screening:** Check a director or officer against this disqualification register.
- **Corporate onboarding:** Use the result before a board appointment or company formation.
- **Records:** Retain the certified response in the corporate file.

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/guernsey-gfsc-prohibitions",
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

url = "https://api.verifik.co/v2/guernsey-gfsc-prohibitions"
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
curl -X GET "https://api.verifik.co/v2/guernsey-gfsc-prohibitions?fullName=SAMPLE%20DESIGNATED%20NAME" \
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
    "foundInGuernseyGfscProhibitions": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Guernsey FSC Prohibitions and Disqualified Directors",
      "sourceList": "guernsey-gfsc-prohibitions",
      "authority": "the Guernsey Financial Services Commission",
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
    "foundInGuernseyGfscProhibitions": false,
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
- `foundInGuernseyGfscProhibitions` is `true` when the query matches a record on this list and `false` when it does not. `details` is an empty object when there is no match.
- The match example shows the response shape. A live match returns the attributes published for that record on this list.
- A match is a screening result for compliance review. It is not a legal determination and it does not replace the official source.
- Authenticate with a Bearer JWT in the `Authorization` header. Create or renew the JWT with the [authentication API](/authentication/renew-your-token-jwt).
- The result reflects the list at the time of the call. Run a new request when you need a later result.
