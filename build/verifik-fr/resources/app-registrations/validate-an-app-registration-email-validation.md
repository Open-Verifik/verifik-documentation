# Valider l'e-mail d'une inscription d'application

> Valider un OTP envoyé à l'adresse e-mail d'un utilisateur pendant l'inscription d'application
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/app-registrations/validate-an-app-registration-email-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/email-validations/{id}`

Cet endpoint valide un mot de passe à usage unique (OTP) envoyé à l'adresse e-mail de l'utilisateur pendant l'onboarding (inscription d'application). Il s'assure que l'OTP saisi est correct et met à jour le statut de vérification en conséquence. Cette route est conçue spécifiquement pour les utilisateurs en cours d'inscription d'application.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identifiant unique de la validation d'e-mail à valider. Il s'agit du _id renvoyé lors de la création de la validation d'e-mail |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `email` | `string` | Yes | — | Adresse e-mail utilisée pour créer la validation d'e-mail. Les espaces sont supprimés et l'adresse est convertie en minuscules automatiquement Example: `user@example.com`. |
| `otp` | `number` | Yes | — | Mot de passe à usage unique (OTP) envoyé à l'adresse e-mail de l'utilisateur Example: `123456`. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "email": "user@example.com",
  "otp": 123456
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "status": "validated",
    "email": "user@example.com",
    "type": "onboarding",
    "showFaceLivenessRecommendation": false
  }
}
```

#### 403

```json
{
  "code": "otp_does_not_match",
  "message": "403:otp_does_not_match"
}
```

#### 404

```json
{
  "code": "email_validation_not_found",
  "message": "404:email_validation_not_found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing_email_and_otp"
}
```

#### 412

```json
{
  "code": "emailValidation_has_expired",
  "message": "412:emailValidation_has_expired"
}
```

> **WARNING**
Le jeton JWT à utiliser pour valider les `Onboarding Email Validations` est fourni à la création de l'`App Registration`. Vous devez utiliser le jeton renvoyé lors de la création d'une [inscription d'application](/verifik-fr/resources/app-registrations/create-an-app-registration) pour authentifier cette requête.

### Remarques

- **Flux d'onboarding** : cet endpoint est conçu spécifiquement pour les utilisateurs en cours d'inscription d'application, lorsque la validation de l'e-mail fait partie du parcours d'onboarding.
- **Expiration de l'OTP** : les OTP ont une durée de vie limitée (généralement 10 minutes) et expirent une fois ce délai écoulé. Un OTP expiré ne peut pas être validé.
- **Mises à jour du statut** : une validation réussie fait automatiquement passer le statut de la validation d'e-mail à "validated" et peut déclencher d'autres étapes d'onboarding.
- **Événements webhook** : les événements de validation déclenchent des notifications webhook à des fins de suivi et d'intégration.
- **Association à l'inscription d'application** : lorsqu'elle est validée via cet endpoint, la validation d'e-mail est automatiquement associée à l'inscription d'application de l'utilisateur.
- **Format de l'e-mail** : les adresses e-mail sont automatiquement converties en minuscules et débarrassées de leurs espaces lors du traitement.
- **Mode démo** : si le projet est en mode démo, des OTP de démonstration spéciaux peuvent être acceptés à des fins de test.

Référence Markdown en texte brut

### Endpoint

```
PUT https://api.verifik.co/v2/email-validations/{id}
```

- Paramètres de chemin : `id`
- Paramètres du corps : `email`, `otp`
