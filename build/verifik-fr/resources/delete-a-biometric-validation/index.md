# Supprimer une Biometric Validation

> Supprimez définitivement un enregistrement Biometric Validation et déliez son App Registration et sa Person associés via DELETE /v2/biometric-validations/{id}.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/delete-a-biometric-validation/

### Endpoint

**DELETE** `https://api.verifik.co/v2/biometric-validations/{id}`

Supprime définitivement la Biometric Validation associée à une App Registration et délie proprement les références biometricValidation et person afin que l'utilisateur puisse se ré-enrôler ou être purgé.

- Suppression définitive irréversible
- Délie AppRegistration et Person

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId hexadécimal sur 24 caractères de l'App Registration / Biometric Validation à supprimer. Example: `674de8df21c72be3cc42b8a7`. |

### Example Path Parameters

```json
{
  "id": "674de8df21c72be3cc42b8a7"
}
```

### Sample Responses

#### 200 OK

Biometric Validation supprimée et déliée de l'App Registration.

```json
{
  "data": {
    "deleted": true,
    "_id": "674de8df21c72be3cc42b8a7"
  }
}
```

#### 403 Forbidden

Le jeton ne possède pas le claim appRegistrationId ou la permission de suppression.

```json
{
  "code": "Forbidden",
  "message": "access_denied"
}
```

#### 404 Not Found

App Registration ou Biometric Validation introuvable.

```json
{
  "code": "NotFound",
  "message": "appRegistration_not_found"
}
```

> **WARNING: Action permanente**
La suppression d'une Biometric Validation efface définitivement l'enregistrement biométrique et retire le lien `biometricValidation` sur l'`AppRegistration` associée.

Référence Markdown en texte brut

### Endpoint

```
DELETE https://api.verifik.co/v2/biometric-validations/{id}
```

- En-têtes : `Accept: application/json`, `Authorization: Bearer <token>`
- Paramètres de chemin : `id` (requis).
