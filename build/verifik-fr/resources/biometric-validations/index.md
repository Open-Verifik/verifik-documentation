# Validations biométriques

> Système de vérification central qui traite et valide les données biométriques des utilisateurs

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/biometric-validations/
### Présentation

Les validations biométriques constituent le système de vérification central de Verifik : elles traitent et valident les données biométriques des utilisateurs lors de l'authentification et de l'inscription. Voyez-les comme le point de contrôle qui garantit que les utilisateurs sont bien ceux qu'ils prétendent être, grâce à la reconnaissance faciale et à la détection de vivacité.

### Fonctionnement des validations biométriques

Chaque validation biométrique représente une session unique de vérification qui traite les données biométriques soumises par l'utilisateur. Lorsqu'une personne prend un selfie ou fournit des données biométriques à l'inscription, à la connexion ou lors de la vérification de son compte, Verifik crée une validation biométrique pour analyser ces données et confirmer son identité.

Les validations biométriques prennent actuellement en charge les types suivants :

* **validation** - Processus de vérification biométrique standard
* **login** - Vérification biométrique pour l'authentification des utilisateurs
* **onboarding** - Vérification biométrique pour l'inscription de nouveaux utilisateurs
* **liveness** - Détection de vivacité et anti-usurpation

### Ce que suivent les validations biométriques

Les validations biométriques sont des systèmes complets qui traitent tous les aspects de la vérification biométrique :

#### Informations biométriques :
* Reconnaissance faciale et correspondance d'identité
* Détection de vivacité et anti-usurpation
* Évaluation de la qualité et analyse d'image
* Vérification de l'identité de l'utilisateur

#### Processus de vérification :
* Capture et traitement de l'image
* Génération de gabarits biométriques
* Correspondance et comparaison d'identité
* Détection et validation de la vivacité

#### Fonctions de sécurité :
* Anti-usurpation et détection de la fraude
* Évaluation et validation de la qualité
* Correspondance et comparaison de gabarits
* Évaluation et notation du risque

### Endpoints de l'API

#### Créer une validation biométrique
```http
POST https://api.verifik.co/v2/biometric-validations
```

#### Lister toutes les validations biométriques
```http
GET https://api.verifik.co/v2/biometric-validations
```

#### Récupérer une validation biométrique
```http
GET https://api.verifik.co/v2/biometric-validations/{validationId}
```

### Structure de l'objet de validation biométrique

```json
{
  "id": "biometric_validation_123456789",
  "userId": "user_123456789",
  "status": "completed",
  "type": "validation",
  "biometricData": {
    "faceImage": "base64_encoded_image",
    "template": "biometric_template_data",
    "quality": "good"
  },
  "verificationResults": {
    "livenessDetection": "passed",
    "identityMatch": "passed",
    "qualityScore": 0.95,
    "antiSpoofing": "passed"
  },
  "riskScore": 0.05,
  "createdAt": "2024-01-15T10:30:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```

### Cas d'usage

- **Authentification des utilisateurs** : vérifiez l'identité par la vérification biométrique
- **Inscription de compte** : confirmez l'identité de l'utilisateur lors de l'inscription
- **Prévention de la fraude** : détectez et empêchez les attaques par usurpation biométrique
- **Sécurité** : renforcez la sécurité des comptes grâce à la vérification biométrique
