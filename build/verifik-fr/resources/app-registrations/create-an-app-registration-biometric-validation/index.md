# Créer une validation biométrique d'inscription d'application

> Créez une validation biométrique pour une inscription d'application par reconnaissance faciale et détection de vivacité
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/app-registrations/create-an-app-registration-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/app-registration`

Une validation biométrique est une instance du système Verifik qui permet de traiter et de valider l'identité des utilisateurs par reconnaissance faciale et détection de vivacité pendant l'onboarding. Ce processus garantit l'authenticité des utilisateurs en vérifiant leurs caractéristiques biométriques uniques grâce à une technologie de sécurité avancée…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Image du visage encodée en Base64, utilisée pour la validation biométrique et la détection de vivacité. L'image doit être au format URI de données (par exemple, data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...) |
| `os` | `string` | Yes | — | Système d'exploitation de l'appareil. Valeurs valides : DESKTOP, IOS, ANDROID |
| `force` | `boolean` | No | `s` | Indicateur facultatif pour forcer la création même si une personne existe déjà. Par défaut : false. Avec true, les enregistrements de personne existants seront remplacés si nécessaire |

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "os": "DESKTOP"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "507f1f77bcf86cd799439013",
    "project": "507f1f77bcf86cd799439011",
    "projectFlow": "507f1f77bcf86cd799439015",
    "status": "STARTED",
    "email": "user@example.com",
    "countryCode": "+1",
    "phone": "5551234567",
    "biometricValidation": "674de8df21c72be3cc42b8a8",
    "person": "674de8df21c72be3cc42b8a9",
    "informationValidation": "674de8df21c72be3cc42b8a10",
    "assignedCollection": "507f1f77bcf86cd799439016",
    "createdAt": "2024-12-02T17:05:36.788Z",
    "updatedAt": "2024-12-02T17:05:36.788Z"
  }
}
```

#### 409 (Person Already Set)

```json
{
  "code": "person_already_set",
  "message": "409:person_already_set"
}
```

#### 409 (Liveness Failed)

```json
{
  "code": "Conflict",
  "message": "liveness_failed@0.45",
  "failureKind": "score",
  "failureReason": "liveness_failed",
  "livenessScore": 0.45,
  "minimumScore": 0.65,
  "scoreBand": "far_miss",
  "attemptsUsed": 1,
  "attemptLimit": 3,
  "remainingAttempts": 2
}
```

#### 409 (Capture Quality Reject)

```json
{
  "code": "Conflict",
  "message": "liveness_quality@ERR_PAYLOAD_IS_TOO_LARGE",
  "failureKind": "quality",
  "failureReason": "image_too_large",
  "minimumScore": 0.65,
  "attemptsUsed": 0,
  "attemptLimit": 3,
  "remainingAttempts": 3
}
```

#### 404

```json
{
  "code": "appRegistration_not_found",
  "message": "404:appRegistration_not_found"
}
```

> **WARNING**
Le jeton JWT à utiliser pour créer des `App Registration Biometric Validations` est fourni par l'`App Registration` lors de sa création. Vous devez authentifier cette requête avec le jeton renvoyé lors de la création d'une [inscription d'application](/verifik-fr/resources/app-registrations/create-an-app-registration).

### Remarques

- **Inscription d'application requise** : cet endpoint exige une session d'inscription d'application active avec le statut "STARTED" ou "ONGOING".
- **Détection de vivacité** : une technologie anti-usurpation avancée garantit que la personne vérifiée est physiquement présente.
- **Intégration de collection** : le projet doit être associé à une collection pour stocker les données biométriques.
- **Création de la personne** : un enregistrement de personne est automatiquement créé et lié à l'inscription d'application.
- **Débit de crédits** : cet endpoint débite automatiquement les crédits de votre plan SmartEnroll.
- **Traitement d'image** : les images du visage sont traitées à la fois pour la correspondance biométrique et la détection de vivacité.
- **Indicateur force** : utilisez l'indicateur force pour remplacer les enregistrements de personne existants si nécessaire.
- **Configuration de la vivacité** : le système utilise les paramètres de vivacité par défaut du flux de projet (score minimal : 0.6, mode de recherche : ACCURATE, score minimal de recherche : 0.9). Vous pouvez les personnaliser dans la configuration de votre flux de projet.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/biometric-validations/app-registration
```

- Paramètres du corps : `image`, `os`, `force`
