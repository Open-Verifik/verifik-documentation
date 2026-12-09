# Renew your token (JWT)

> Renew your access token to extend its validity period. This method is responsible for renewing the access token generated using other login endpoints, which has a validity period of 30 days.
> Canonical docs: https://docs.verifik.co/verifik-pt/authentication/renew-your-token-jwt/

### Endpoint

**GET** `https://api.verifik.co/v2/auth/session`

This method is responsible for renewing the access token generated using other login endpoints, which has a validity period of 30 days. After this period, it is necessary to generate a new Access Token. The only parameter required for renewal is the previous access token, as long as it has not expired. This service only renews tokens t…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Authorization` | `<token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `origin` | `string` | No | — | Define what we are going to do with the token. In this case, the action will be "refresh". |
| `expiresIn` | `number` | No | — | Number that can range from 1 to any number you wish. Each multiple represents a month, meaning 1: 1 month, 2: two months, 100: 100 months. Example: `120`. |

### Example Query

```json
{
  "origin": "refresh",
  "expiresIn": 120
}
```

### Sample Responses

#### 200

```json
{
  "accessToken": "eyJhbGcpXVCJ9.eyJjbGllbnR...JZCIYiUzNjEaIWxYShWeBaRs",
  "tokenType": "bearer"
}
```

#### 401

```json
{
  "code": "Unauthorized",
  "message": "Invalid or expired token.",
  "signature": {
    "dateTime": "August 31, 2022 3:24 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing Authorization header"
}
```

### Features

-   **Token Renewal**: Renew access tokens to extend their validity period
-   **30-Day Validity**: Extended tokens remain valid for 30 days
-   **Simple Process**: Only requires the existing valid token
-   **Structured Response**: Organized data format for easy integration
-   **Multiple Programming Languages**: Support for JavaScript, Python, PHP, and Swift
-   **Error Handling**: Comprehensive error responses for various scenarios

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/auth/session
```

- Query params: `origin`, `expiresIn`
