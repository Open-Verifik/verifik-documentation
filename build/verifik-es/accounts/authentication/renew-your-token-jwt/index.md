# Renew Your Token (JWT)

> Renew your access token to extend its validity period. This method renews the access token generated with other login endpoints, with a validity period of 30 days.
> Canonical docs: https://docs.verifik.co/verifik-es/accounts/authentication/renew-your-token-jwt/

### Endpoint

**GET** `https://api.verifik.co/v2/auth/session`

This method renews the access token generated with other login endpoints, with a validity period of 30 days. After this period, it is necessary to generate a new Access Token. The only parameter required for renewal is the previous token, as long as it has not expired. This service only renews tokens that are still valid.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Authorization` | `<token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `origin` | `string` | No | — | Defines the action to perform with the token. In this case, the action will be "refresh". |
| `expiresIn` | `number` | No | — | Integer representing months: 1 = 1 month, 2 = 2 months, etc. Example: `120`. |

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

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/auth/session
```

- Query params: `origin`, `expiresIn`
