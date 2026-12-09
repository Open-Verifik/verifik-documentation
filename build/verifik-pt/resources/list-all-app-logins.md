# List All App Logins

> Retrieve a list of all app login attempts with detailed validation information
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-app-logins/

### Endpoint

**GET** `https://api.verifik.co/v2/app-logins`

Retrieve a list of all app login attempts with detailed validation information

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | Specifies the page of the results to retrieve. Default is 1 |
| `populates[]` | `array` | No | — | An array specifying which validations to include (e.g., emailValidation, phoneValidation, biometricValidation) |
| `sort` | `string` | No | `by` | Field by which to sort the results. Default is by creation date (-createdAt) |
| `where-existsemailValidation` | `number` | No | — | Filter results where email validation exists (1 to include) |
| `where-existsphoneValidation` | `number` | No | — | Filter results where phone validation exists (1 to include) |
| `where-existsbiometricValidation` | `number` | No | — | Filter results where biometric validation exists (1 to include) |
| `likename` | `string` | No | — | Search results by name (supports partial matching) |

### Example Query

```json
{
  "page": 1,
  "populates[]": [
    "emailValidation",
    "phoneValidation",
    "biometricValidation"
  ],
  "sort": "-createdAt"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "66e49e46dbfa9731ceb9d477",
      "client": "613375a1eab2fe08527f81e2",
      "name": "Verifik Main Account",
      "status": "validated",
      "project": "6266193db77ccc8111730c90",
      "projectFlow": "658ed28b0990f300134d7b78",
      "type": "email",
      "emailValidation": {
        "_id": "66e49e45dbfa9731ceb9d475",
        "client": "613375a1eab2fe08527f81e2",
        "project": "6266193db77ccc8111730c90",
        "projectFlow": "658ed28b0990f300134d7b78",
        "status": "validated",
        "validationMethod": "verificationCode",
        "email": "miguel.trevinom@gmail.com",
        "emailData": {
          "firstName": "Verifik Main Account",
          "title": "Verifik Client App",
          "projectName": "Verifik Client App",
          "contactEmail": "miguel@verifik.co",
          "logo": "https://cdn.verifik.co/projects/VerifikClientApp_1726146056389-image.png",
          "authLink": "http://localhost:4400/sign-in/6266193db77ccc8111730c90?email=miguel.trevinom@gmail.com&otp=",
          "buttonColor": "#14AE5C",
          "buttonTxtColor": "#FFF"
        },
        "otp": "$2a$10$mMYT2vE6sx3J898UOPDeFeADuXYE3Gktkx9DwVUmDr0uiAu1qdp.y",
        "expiresAt": "2024-09-13T20:29:17.000Z",
        "extraParams": [],
        "type": "login",
        "redirectUrl": "https://verifik.app",
        "requires2FA": false,
        "ipAddress": "::ffff:172.17.0.1",
        "updatedAt": "2024-09-13T20:19:47.927Z",
        "createdAt": "2024-09-13T20:19:18.660Z",
        "__v": 0
      }
    }
  ]
}
```

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/app-logins
```

- Query params: `page`, `populates[]`, `sort`, `where-existsemailValidation`, `where-existsphoneValidation`, `where-existsbiometricValidation`, `likename`
