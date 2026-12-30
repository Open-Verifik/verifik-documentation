# Créer une collection

> Créez une collection pour stocker les visages générés par les services de détection de vivacité de Verifik. Une collection est requise pour la plupart des services biométriques.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/create-a-collection/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/collections`

Créez une collection de reconnaissance faciale pour organiser les personnes enrôlées en vue des recherches biométriques 1:N, de la déduplication et des processus de détection de vivacité.

- Espace de noms de reconnaissance faciale
- Limité au client

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nom d'affichage de la collection. Example: `Test Example`. |
| `description` | `string` | No | — | Description lisible facultative. Example: `Example on how to create a collection`. |

### Example Request Body

```json
{
  "name": "Test Example",
  "description": "Exemple de création d'une collection"
}
```

### Sample Responses

#### 200 OK

Collection de reconnaissance faciale nouvellement créée.

```json
{
  "data": {
    "__v": 0,
    "_id": "65175da13e81e4fabc12345",
    "code": "dac2c81b-96a6-4f19-ab54-d1a72d55b64b",
    "name": "Test Example",
    "client": "65175da13e81e4fabc12345",
    "deleted": false,
    "createdAt": "2023-09-29T23:28:33.894Z",
    "updatedAt": "2023-09-29T23:28:33.894Z",
    "description": "Example on how to create a collection"
  }
}
```

#### 401 / 403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 409 MissingParameter

```json
{
  "message": "Validation message from server",
  "code": "MissingParameter"
}
```

#### 400 Bad Request

```json
{
  "error": "Invalid request"
}
```

## Remarques

- **Authentification** : envoyez un jeton Bearer valide ; la nouvelle collection est associée à votre client.
- **Nom** : `name` est requis ; `description` est facultatif, mais recommandé pour l'organisation.
- **Erreurs** : `409` / `MissingParameter` indique généralement des champs du corps manquants ou non valides selon la validation de l'API.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/collections
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Body: `name` (required), `description` (optional).
