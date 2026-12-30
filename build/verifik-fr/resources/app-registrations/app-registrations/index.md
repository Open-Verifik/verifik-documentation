# Inscriptions d'application

> Gérez les sessions d'inscription et les flux d'onboarding des utilisateurs

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/app-registrations/app-registrations/
### Présentation

Les inscriptions d'application (App Registrations) sont des sessions utilisateur individuelles du système Verifik, qui permettent de suivre le **processus d'onboarding et de vérification** configuré dans votre flux de projet. Elles correspondent au parcours réel de l'utilisateur dans votre système d'inscription.

### Fonctionnement des inscriptions d'application

Chaque inscription d'application représente la tentative d'un seul utilisateur de **créer un compte et de vérifier son identité** via votre flux de projet configuré. Lorsqu'une personne souhaite **s'inscrire dans votre système pour la première fois**, Verifik crée une inscription d'application pour suivre sa progression dans les étapes de vérification.

Actuellement, les inscriptions d'application sont conçues pour :

* **onboarding** - Pour que les nouveaux utilisateurs s'inscrivent et créent un compte

### Ce que suivent les inscriptions d'application

Les inscriptions d'application assurent un suivi complet du processus de vérification des nouveaux utilisateurs :

#### Progression de l'utilisateur :
* Remplissage du formulaire d'inscription
* Statut de vérification des documents (pièce d'identité, passeport, permis)
* Résultats de la vérification biométrique (selfie + vivacité)
* Progression de la collecte des informations de base
* Formulaires personnalisés et signatures
* Résultats de la vérification du casier judiciaire

#### Surveillance de la sécurité :
* Signaux d'alerte et problèmes de sécurité
* Échecs de validation
* Contrôle d'accès et suivi des tentatives
* Détection et prévention de la fraude

### Endpoints de l'API

#### Créer une inscription d'application
```
POST https://api.verifik.co/v2/app-registrations
```

#### Lister toutes les inscriptions d'application
```
GET https://api.verifik.co/v2/app-registrations
```

#### Récupérer une inscription d'application
```
GET https://api.verifik.co/v2/app-registrations/{id}
```

#### Synchroniser le statut d'une inscription d'application
```
PUT https://api.verifik.co/v2/app-registrations/{id}/sync
```

#### Renvoyer un lien d'inscription d'application
```
POST https://api.verifik.co/v2/app-registrations/{id}/resend-link
```

Utilisez cet appel pour générer une nouvelle URL SmartEnroll hébergée lorsqu'un utilisateur a quitté le parcours avant la fin. Consultez [Reprendre une inscription incomplète](/verifik-fr/smartenroll/resume).

### Structure de l'objet d'inscription d'application

```json
{
  "id": "reg_123456789",
  "userId": "user_123456789",
  "projectId": "proj_123456789",
  "flowId": "flow_123456789",
  "status": "completed",
  "steps": [
    {
      "type": "personal_info",
      "status": "completed",
      "timestamp": "2024-01-15T10:30:00Z"
    },
    {
      "type": "document_verification",
      "status": "completed",
      "timestamp": "2024-01-15T10:32:00Z"
    },
    {
      "type": "biometric_verification",
      "status": "completed",
      "timestamp": "2024-01-15T10:35:00Z"
    }
  ],
  "verificationResults": {
    "documentVerification": "passed",
    "biometricVerification": "passed",
    "livenessDetection": "passed"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "completedAt": "2024-01-15T10:35:00Z"
}
```

### Cas d'usage

- **Onboarding des utilisateurs** : inscription et vérification complètes des nouveaux utilisateurs
- **Vérification d'identité** : vérification de l'identité des utilisateurs par plusieurs méthodes
- **Conformité** : respect des exigences réglementaires en matière de vérification des utilisateurs
- **Prévention de la fraude** : détection et prévention des inscriptions frauduleuses
