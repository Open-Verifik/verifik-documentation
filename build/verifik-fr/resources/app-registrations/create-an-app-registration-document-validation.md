# Créer une validation de document pour une inscription d'application

> Créez une validation de document pour une inscription d'application afin de vérifier des pièces d'identité
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/app-registrations/create-an-app-registration-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations/app-registration`

Une validation de document est une instance du système Verifik qui permet de traiter et de valider des pièces d'identité pendant l'inscription d'application. Ce processus garantit l'authenticité des documents des utilisateurs et assure une vérification sécurisée grâce à différentes méthodes d'analyse.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | No | — | L'image du document encodée en base64, qui sera numérisée et analysée. image ou backImage est requis Example: `base64_encoded_document_image`. |
| `backImage` | `string` | No | — | L'image du verso du document encodée en base64, qui sera numérisée et analysée. image ou backImage est requis Example: `base64_encoded_back_image`. |
| `force` | `boolean` | No | `s` | Utilisez force pour remplacer les valeurs des tentatives précédentes. Avec true, une nouvelle validation de document peut être créée même s'il en existe déjà une pour l'inscription d'application. Par défaut : false |

### Example Request Body

```json
{
  "image": "base64_encoded_document_image",
  "backImage": "base64_encoded_back_image",
  "force": true
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentValidation": {
      "_id": "507f1f77bcf86cd799439011",
      "appRegistration": "507f1f77bcf86cd799439012",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439014",
      "projectFlow": "507f1f77bcf86cd799439015",
      "documentType": "Passport",
      "documentCategory": "ID",
      "status": "ASSESSING",
      "validationMethod": "OCR",
      "inputMethod": "FILE_UPLOAD",
      "imageValidated": false,
      "namesMatch": false,
      "fullNameMatchPercentage": 0,
      "firstNameMatchPercentage": 0,
      "lastNameMatchPercentage": 0,
      "type": "validation",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  }
}
```

#### 422

```json
{
  "code": "MissingParameter",
  "message": "missing image"
}
```

#### 422 (Missing Image or BackImage)

```json
{
  "code": "MissingParameter",
  "message": "Either image or backImage must be provided"
}
```

#### 409 (Already Exists)

```json
{
  "code": "already_exists",
  "message": "409:already_exists"
}
```

#### 409 (Document Liveness Failed)

```json
{
  "code": "document_liveness_failed",
  "message": "409:document_liveness_failed",
  "data": {
    "documentLiveness": {
      "_id": "69001b0d3440483cbaae2d68",
      "isLive": false,
      "aggregatedScore": 0.142,
      "screenReplayScore": 0.142
    }
  }
}
```

> **WARNING**
Le jeton JWT à utiliser pour créer des `App Registration Document Validations` est fourni par l'`App Registration` lors de sa création. Vous devez authentifier cette requête avec le jeton renvoyé lors de la création d'une [inscription d'application](/verifik-fr/resources/app-registrations/create-an-app-registration).

### Remarques

- **Inscription d'application requise** : cet endpoint exige une session d'inscription d'application active. Vous devez utiliser le jeton renvoyé lors de la création de l'inscription d'application.
- **Au moins une image requise** : la requête doit contenir `image` ou `backImage` (ou les deux).
- **Traitement du document** : les documents sont traités par OCR (reconnaissance optique de caractères) pour extraire et valider les informations.
- **Valeurs de statut** : le statut de la validation de document peut être `ASSESSING`, `VALIDATED`, `FAILED` ou une autre valeur selon le processus de validation.
- **Débit de crédits** : cet endpoint débite automatiquement les crédits de votre plan SmartEnroll.
- **Vivacité des documents à l'étape 2 de SmartEnroll** : lorsque `projectFlow.documents.documentLiveness.enabled` vaut `true`, Verifik exécute automatiquement la Vivacité des documents sur l'image de la pièce d'identité envoyée, avant l'OCR et la recherche dans les registres.
  - En cas de détection d'usurpation (`isLive: false`), Verifik envoie le webhook **`onboarding_document_liveness_failed`** (avec le résumé d'analyse forensique) **avant** de renvoyer HTTP `409 document_liveness_failed`.
  - En cas de succès (`isLive: true`), le résumé **`documentLiveness`** renseigné est joint à l'enregistrement `DocumentValidation` et inclus dans le webhook `onboarding_document_validation_created`.
- **Indicateur force** : utilisez le paramètre `force` pour remplacer les validations de documents existantes si nécessaire.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/document-validations/app-registration
```

- Paramètres du corps : `image`, `backImage`, `force`
