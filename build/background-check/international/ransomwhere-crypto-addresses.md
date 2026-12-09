# Watchlist — ransomwhe.re ransomware addresses

> Screen an address against the ransomwhe.re ransomware-address list. Put the address in fullName.
> Canonical docs: https://docs.verifik.co/background-check/international/ransomwhere-crypto-addresses/

### Endpoint

**GET** `https://api.verifik.co/v2/crypto/ransomwhere`

A match sets foundInCryptoRansomwhere to true and fills details. A subject who is not on the list is HTTP 200 with foundInCryptoRansomwhere false and empty details.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <yourtoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Name or, for a wallet list, the address. Enough on its own. Example: `SAMPLE NAME`. |
| `documentType` | `string` | Conditional | — | Required with documentNumber when fullName is omitted. CPF without a name also needs dateOfBirth. |
| `documentNumber` | `string` | Conditional | — | Identifier of at least 5 characters, sent with documentType when fullName is omitted. Example: `12345678901`. |
| `dateOfBirth` | `string` | Conditional | — | Required for CPF, CI, CCPA, DUI, or CCUY when fullName is omitted. Example: `1990-01-15`. |

### Example Query

```json
{
  "fullName": "bc1qexampleaddress000000000000000000000",
  "documentType": "CPF",
  "documentNumber": "12345678901",
  "dateOfBirth": "1990-01-15"
}
```

### Sample Responses

#### 200 (Record found)

```json
{
  "data": {
    "fullName": "bc1qexampleaddress000000000000000000000",
    "foundInCryptoRansomwhere": true,
    "details": {
      "listName": "Watchlist — ransomwhe.re ransomware addresses"
    }
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing parameter)

```json
{
  "code": "MissingParameter",
  "message": "missing fullName or documentType|documentNumber"
}
```

#### 200 (No match)

```json
{
  "data": {
    "fullName": "CLEAN SAMPLE",
    "foundInCryptoRansomwhere": false,
    "details": {}
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 401 (Unauthorized)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Source unavailable)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

Screen an address against the ransomwhe.re ransomware-address list. Put the address in fullName.

## What the call returns

- `foundInCryptoRansomwhere`
- `details` on a match
- `fullName`

## Use cases

- Screen before you pay or onboard.
- Treat a false flag as a clean 200.
- Send a name, or a document type plus number.

---

## API Reference

### Notes

- Send `fullName`, or both `documentType` and `documentNumber`.
- A person or address that is not listed is HTTP 200 with `foundInCryptoRansomwhere` false.
- CPF without a name also needs `dateOfBirth`.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `fullName: "bc1qexampleaddress000000000000000000000"` | 200 with foundInCryptoRansomwhere true when the list matches. |
| Missing required value | Omit fullName and the document pair | 409 when fullName and the document pair are both absent. |
| Unknown value | `fullName: "CLEAN SAMPLE"` | 200 with foundInCryptoRansomwhere false when the subject is simply not listed. |

401 when the bearer token is missing or rejected.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/crypto/ransomwhere
```

- Query params: `fullName`, `documentType`, `documentNumber`, `dateOfBirth`
