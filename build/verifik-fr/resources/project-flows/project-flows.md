# Flux de projet

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/project-flows/project-flows/
### Présentation

Les flux de projet sont les plans qui définissent comment les utilisateurs vérifient leur identité dans votre système. Voyez-les comme le mode d'emploi qui indique précisément à Verifik les étapes à suivre, les informations à collecter et le niveau d'exigence à appliquer pendant la vérification.

### Fonctionnement des flux de projet

Chaque flux de projet est un modèle de configuration qui définit l'ensemble du parcours de vérification. Lorsqu'une personne souhaite utiliser votre système, Verifik suit votre flux de projet étape par étape pour s'assurer qu'elle répond à vos exigences de sécurité et de conformité.

Les flux de projet prennent actuellement en charge les types suivants :

* **onboarding** - Pour que les nouveaux utilisateurs s'inscrivent et créent un compte
* **login** - Permet aux utilisateurs existants d'accéder à votre système

### Ce que configurent les flux de projet

Les flux de projet sont des systèmes de configuration complets qui définissent chaque aspect de votre processus de vérification :

#### Expérience utilisateur
* Quels formulaires afficher et dans quel ordre
* Quelles informations sont requises ou facultatives
* Modes d'envoi des documents par les utilisateurs
* Si des signatures sont nécessaires

#### Paramètres de sécurité
* Qui peut accéder à votre système (liste blanche ou liste noire)
* Le niveau d'exigence de la vérification d'identité
* Quels contrôles de sécurité effectuer
* Comment traiter les activités suspectes

#### Options d'intégration
* Quelles bases de données consulter
* Quels services externes utiliser
* Comment traiter les échecs de vérification
* Logique et règles métier personnalisées

### Endpoints de l'API

#### Créer un flux de projet
```
POST https://api.verifik.co/v2/project-flows
```

#### Lister tous les flux de projet
```
GET https://api.verifik.co/v2/project-flows
```

#### Récupérer un flux de projet
```
GET https://api.verifik.co/v2/project-flows/{flowId}
```

#### Mettre à jour un flux de projet
```
PUT https://api.verifik.co/v2/project-flows/{flowId}
```

### Structure de l'objet flux de projet

```json
{
  "id": "flow_123456789",
  "name": "Standard Onboarding Flow",
  "type": "onboarding",
  "projectId": "proj_123456789",
  "steps": [
    {
      "type": "form",
      "name": "personal_info",
      "required": true,
      "fields": ["firstName", "lastName", "email", "phone"]
    },
    {
      "type": "document_verification",
      "name": "id_verification",
      "required": true,
      "documentTypes": ["passport", "drivers_license"]
    },
    {
      "type": "biometric_verification",
      "name": "selfie_verification",
      "required": true,
      "livenessDetection": true
    }
  ],
  "securitySettings": {
    "whitelistEnabled": false,
    "blacklistEnabled": true,
    "strictMode": true
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### Cas d'usage

- **Onboarding personnalisé** : définissez des étapes de vérification précises pour les nouveaux utilisateurs
- **Exigences de conformité** : respectez les exigences réglementaires de vérification d'identité
- **Gestion des risques** : configurez différents niveaux de sécurité selon le type d'utilisateur
- **Souplesse d'intégration** : adaptez les flux de vérification à différents besoins métier
