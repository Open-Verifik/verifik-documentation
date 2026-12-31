# Listar todos os logins de aplicativo

> Obtenha uma lista de todas as tentativas de login de aplicativo com informações detalhadas de validação
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-app-logins/

### Endpoint

**GET** `https://api.verifik.co/v2/app-logins`

Obtenha uma lista de todas as tentativas de login de aplicativo com informações detalhadas de validação

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | Especifica a página de resultados a ser obtida. O padrão é 1 |
| `populates[]` | `array` | No | — | Array que especifica quais validações incluir (por exemplo, emailValidation, phoneValidation, biometricValidation) |
| `sort` | `string` | No | `by` | Campo pelo qual ordenar os resultados. O padrão é a data de criação (-createdAt) |
| `where-existsemailValidation` | `number` | No | — | Filtra resultados em que existe validação de e-mail (1 para incluir) |
| `where-existsphoneValidation` | `number` | No | — | Filtra resultados em que existe validação de telefone (1 para incluir) |
| `where-existsbiometricValidation` | `number` | No | — | Filtra resultados em que existe validação biométrica (1 para incluir) |
| `likename` | `string` | No | — | Busca resultados por nome (aceita correspondência parcial) |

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
        "email": "alex.rivera@example.com",
        "emailData": {
          "firstName": "Alex Rivera",
          "title": "Acme Client App",
          "projectName": "Acme Client App",
          "contactEmail": "support@example.com",
          "logo": "https://cdn.verifik.co/projects/example-logo.png",
          "authLink": "https://access.verifik.co/sign-in/6266193db77ccc8111730c90?email=alex.rivera@example.com&otp=",
          "buttonColor": "#14AE5C",
          "buttonTxtColor": "#FFF"
        },
        "otp": "<bcrypt_hashed_otp>",
        "expiresAt": "2024-09-13T20:29:17.000Z",
        "extraParams": [],
        "type": "login",
        "redirectUrl": "https://example.com/dashboard",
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

- Parâmetros de consulta: `page`, `populates[]`, `sort`, `where-existsemailValidation`, `where-existsphoneValidation`, `where-existsbiometricValidation`, `likename`
