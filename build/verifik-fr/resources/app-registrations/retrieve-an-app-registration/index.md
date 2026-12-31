# Obtenir une inscription d'application

> Récupérez une inscription d'application précise par son ID
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/app-registrations/retrieve-an-app-registration/

### Endpoint

**GET** `https://api.verifik.co/v2/app-registrations/{id}`

Récupérez les informations détaillées d'une inscription d'application par son ID. Vous pouvez y inclure les objets associés comme les validations, le projet et le flux de projet.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | L'identifiant unique de l'inscription d'application |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `array` | No | — | Inclut les objets associés. Disponibles : project, projectFlow, emailValidation, phoneValidation, biometricValidation, documentValidation, informationValidation, person, face, documentFace, compareFaceVerification, cryptoValidation, formSubmittion, signature, accessControlLog |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "populates[]": [
    "project",
    "projectFlow",
    "emailValidation"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "507f1f77bcf86cd799439013",
    "project": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Example Project"
    },
    "projectFlow": {
      "_id": "507f1f77bcf86cd799439015",
      "type": "onboarding",
      "target": "personal"
    },
    "status": "ONGOING",
    "email": "user@example.com",
    "phone": "1234567890",
    "countryCode": "+1",
    "currentStep": "1",
    "language": "en",
    "emailValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "email": "user@example.com",
      "status": "validated"
    },
    "phoneValidation": {
      "_id": "674de8df21c72be3cc42b8a9",
      "phone": "1234567890",
      "status": "validated"
    },
    "biometricValidation": null,
    "documentValidation": null,
    "informationValidation": {
      "_id": "674de8df21c72be3cc42b8a10",
      "fullName": "John Doe",
      "firstName": "John",
      "lastName": "Doe"
    },
    "createdAt": "2024-12-02T17:05:36.788Z",
    "updatedAt": "2024-12-02T17:05:36.788Z"
  }
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "AppRegistration_not_found",
  "code": "NotFound"
}
```

### Lire les scores de comparaison faciale (SmartEnroll)

Il n'existe **pas** d'endpoint public `GET /v2/face-verifications/:id` (ou similaire) permettant de charger une FaceVerification à partir de son seul identifiant. Après une comparaison faciale hébergée, le score se trouve dans le document `FaceVerification` lié, référencé par `compareFaceVerification` dans l'inscription d'application.

```
GET https://api.verifik.co/v2/app-registrations/{id}?populates[]=compareFaceVerification
```

L'objet inclus contient des champs tels que `result.score`, `result.passed`, `result.compare_min_score` et `comparedAt`. Les enregistrements FaceVerification ont une durée de vie (TTL) d'environ **90 jours** en production (plus courte en développement) ; après expiration, l'objet peut être vide même si l'inscription d'application subsiste.

### Remarques

- **Populates** : utilisez le paramètre de requête `populates[]` pour inclure les objets associés dans la réponse. Vous limitez ainsi les appels d'API supplémentaires.
- **Aucune URL de reprise** : cette réponse ne contient pas de `link` de reprise hébergé. Utilisez [Renvoyer un lien d'inscription d'application](/verifik-fr/resources/app-registrations/resend-an-app-registration-link) lorsque l'utilisateur doit poursuivre SmartEnroll.
- **Accès par jeton** : avec un jeton d'inscription d'application, vous pouvez accéder à votre propre inscription via l'endpoint `/me` ou en omettant l'ID.
- **Valeurs de statut** : le statut peut être `STARTED`, `ONGOING`, `COMPLETED`, `COMPLETED_WITHOUT_KYC`, `FAILED`, `NEEDS_MANUAL_VERIFICATION` ou `EXPIRED`.
- **Objets associés** : les objets développés contiennent tous leurs détails, et pas seulement leur identifiant.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/app-registrations/{id}
```

- Paramètres de chemin : `id`
- Paramètres de requête : `populates[]`
