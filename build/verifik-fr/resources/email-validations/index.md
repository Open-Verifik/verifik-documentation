# Validations par e-mail

> Système de vérification central qui traite et valide les adresses e-mail des utilisateurs

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/email-validations/
### Présentation

Les validations d'e-mail constituent le système de vérification central de Verifik : elles traitent et valident les adresses e-mail des utilisateurs lors de l'authentification et de l'inscription. Voyez-les comme le point de contrôle qui garantit que les utilisateurs sont bien ceux qu'ils prétendent être, en vérifiant au moyen de codes sécurisés qu'ils sont titulaires de leur adresse e-mail.

### Fonctionnement des validations par e-mail

Chaque validation d'e-mail représente une session unique de vérification qui traite l'adresse e-mail soumise par l'utilisateur. Lorsqu'une personne saisit son e-mail à l'inscription, à la connexion ou lors de la vérification de son compte, Verifik crée une validation d'e-mail pour envoyer un code sécurisé et confirmer que l'adresse lui appartient.

Les validations par e-mail prennent actuellement en charge les types suivants :

* **validation** - Processus standard de vérification d'e-mail
* **login** - Vérification d'e-mail pour l'authentification des utilisateurs
* **onboarding** - Vérification d'e-mail pour l'inscription de nouveaux utilisateurs
* **oneTimeLink** - Vérification par lien d'accès à usage unique

### Ce que suivent les validations par e-mail

Les validations d'e-mail sont des systèmes complets qui traitent tous les aspects de la vérification d'e-mail :

#### Informations sur l'e-mail
* Adresse e-mail et vérification de sa titularité
* Nom et coordonnées de l'utilisateur
* Association au projet et au client
* Méthode de vérification et paramètres de sécurité

#### Processus de vérification
* Génération et envoi de mots de passe à usage unique (OTP)
* Statut d'envoi de l'e-mail et confirmation de remise
* Validation du code et tentatives de vérification
* Gestion de l'expiration et de la sécurité

#### Fonctions de sécurité
* Limitation de débit et prévention des abus
* Génération et validation sécurisées des codes
* Suivi et confirmation de la remise
* Détection et prévention de la fraude

### Endpoints de l'API

#### Créer une validation d'e-mail
```http
POST https://api.verifik.co/v2/email-validations
```

#### Lister toutes les validations d'e-mail
```http
GET https://api.verifik.co/v2/email-validations
```

#### Récupérer une validation d'e-mail
```http
GET https://api.verifik.co/v2/email-validations/{validationId}
```

#### Confirmer une validation d'e-mail
```http
POST https://api.verifik.co/v2/email-validations/{validationId}/validate
```

### Structure de l'objet de validation par e-mail

```json
{
  "id": "email_validation_123456789",
  "email": "user@example.com",
  "status": "completed",
  "type": "validation",
  "verificationCode": "123456",
  "attempts": 1,
  "maxAttempts": 3,
  "expiresAt": "2024-01-15T11:30:00Z",
  "deliveryStatus": "delivered",
  "validatedAt": "2024-01-15T10:32:00Z",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### Cas d'usage

- **Authentification des utilisateurs** : vérifiez la titularité de l'e-mail pour une connexion sécurisée
- **Inscription de compte** : confirmez les adresses e-mail lors de l'inscription
- **Réinitialisation du mot de passe** : vérifiez la titularité de l'e-mail pour récupérer le mot de passe
- **Sécurité** : renforcez la sécurité des comptes grâce à la vérification d'e-mail
