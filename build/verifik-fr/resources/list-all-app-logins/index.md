# Lister toutes les connexions à l'application

> Récupérez la liste de toutes les tentatives de connexion à l'application avec le détail des validations
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/list-all-app-logins/

### Endpoint

**GET** `https://api.verifik.co/v2/app-logins`

Récupérez la liste de toutes les tentatives de connexion à l'application avec le détail des validations

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | Indique la page de résultats à récupérer. Par défaut : 1 |
| `populates[]` | `array` | No | — | Tableau indiquant les validations à inclure (par exemple, emailValidation, phoneValidation, biometricValidation) |
| `sort` | `string` | No | `by` | Champ de tri des résultats. Par défaut : date de création (-createdAt) |
| `where-existsemailValidation` | `number` | No | — | Filtre les résultats comportant une validation d'e-mail (1 pour inclure) |
| `where-existsphoneValidation` | `number` | No | — | Filtre les résultats comportant une validation de téléphone (1 pour inclure) |
| `where-existsbiometricValidation` | `number` | No | — | Filtre les résultats comportant une validation biométrique (1 pour inclure) |
| `likename` | `string` | No | — | Recherche les résultats par nom (correspondance partielle acceptée) |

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

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/app-logins
```

- Paramètres de requête : `page`, `populates[]`, `sort`, `where-existsemailValidation`, `where-existsphoneValidation`, `where-existsbiometricValidation`, `likename`
