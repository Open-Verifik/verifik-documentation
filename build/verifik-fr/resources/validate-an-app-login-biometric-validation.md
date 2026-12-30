# Valider une validation biométrique de connexion

> Traitez les données biométriques envoyées par les utilisateurs pour vérifier leur identité et terminer la validation
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/validate-an-app-login-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/validate`

Traitez les données biométriques envoyées par les utilisateurs pour vérifier leur identité et terminer la validation

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Image du visage de l'utilisateur encodée en Base64 pour la validation biométrique. Example: `base64_encoded_image_data`. |

### Example Request Body

```json
{
  "image": "base64_encoded_image_data"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "biometric_validation_123456789",
    "status": "completed",
    "verificationResults": {
      "livenessDetection": "passed",
      "identityMatch": "passed",
      "qualityScore": 0.95,
      "antiSpoofing": "passed"
    },
    "biometricData": {
      "faceImage": "base64_encoded_image",
      "template": "biometric_template_data",
      "quality": "good",
      "livenessScore": 0.95
    },
    "riskScore": 0.05,
    "completedAt": "2024-01-15T10:32:00Z",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 400

```json
{
  "error": "Invalid biometric data",
  "message": "INVALID_BIOMETRIC_DATA"
}
```

#### 400 (Liveness Failed)

```json
{
  "error": "Liveness detection failed",
  "message": "LIVENESS_DETECTION_FAILED"
}
```

#### 400 (Identity Failed)

```json
{
  "error": "Identity verification failed",
  "message": "IDENTITY_VERIFICATION_FAILED"
}
```

### Présentation

Une validation biométrique est une instance du système Verifik qui permet de traiter et de valider l'identité des utilisateurs par reconnaissance faciale et détection de vivacité. Cet endpoint traite les données biométriques envoyées par les utilisateurs pour vérifier leur identité et terminer la validation. Il s'utilise généralement une fois que l'utilisateur a terminé sa session de détection de vivacité.

### Fonctionnalités

- **Vérification biométrique** : traitement de la reconnaissance faciale et de la détection de vivacité
- **Évaluation de la qualité** : analyse de la qualité de l'image et du modèle biométrique
- **Protection contre l'usurpation** : sécurité avancée contre les fausses tentatives biométriques
- **Score de risque** : calcul de scores de risque pour les décisions d'authentification
- **Jeton d'authentification** : génération de jetons sécurisés pour accéder à l'application
- **Plusieurs langages de programmation** : prise en charge de JavaScript, Python, PHP et Swift
- **Résultats complets** : résultats de vérification détaillés et données biométriques
- **Fonctions de sécurité** : validation de la session de vivacité et génération sécurisée de jetons

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/biometric-validations/validate
```

- Paramètres du corps : `image`
