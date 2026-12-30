# Récupérer une connexion à l'application

> Récupérez un enregistrement de connexion à l'application par son ID, avec des champs complétés en option
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/retrieve-an-app-login/

### Endpoint

**GET** `https://api.verifik.co/v2/app-logins/{id}`

Récupérez un enregistrement de connexion à l'application par son ID, avec des champs complétés en option

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | L'ID unique de l'enregistrement de connexion à l'application à récupérer |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `array` | No | — | Tableau indiquant les champs de validation à compléter (par exemple, biometricValidation) |

### Example Path Parameters

```json
{
  "id": "66e464acbad79f3a380d408f"
}
```

### Example Query

```json
{
  "populates[]": [
    "biometricValidation"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "66e464acbad79f3a380d408f",
    "client": "613375a1eab2fe08527f81e2",
    "name": "",
    "status": "pending",
    "project": "6266193db77ccc8111730c90",
    "projectFlow": "658ed28b0990f300134d7b78",
    "type": "faceliveness",
    "biometricValidation": "66e464acbad79f3a380d408d",
    "accessControlLog": "66e464acbad79f3a380d4090",
    "updatedAt": "2024-09-13T16:13:32.942Z",
    "createdAt": "2024-09-13T16:13:32.942Z",
    "__v": 0
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/app-logins/{id}
```

- Paramètres de chemin : `id`
- Paramètres de requête : `populates[]`
