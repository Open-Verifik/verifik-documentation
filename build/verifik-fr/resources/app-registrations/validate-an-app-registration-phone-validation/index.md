# Valider le téléphone d'une inscription d'application

> Valider un OTP envoyé au numéro de téléphone d'un utilisateur pendant l'inscription d'application
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/app-registrations/validate-an-app-registration-phone-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/phone-validations`

Cet endpoint valide un mot de passe à usage unique (OTP) envoyé au numéro de téléphone de l'utilisateur pendant l'inscription d'application (onboarding). Il s'assure que l'OTP saisi est correct et met à jour le statut de vérification en conséquence. Cette route est conçue spécifiquement pour les utilisateurs en cours d'inscription d'application.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `phone` | `string` | Yes | — | Numéro de téléphone utilisé pour créer la validation de téléphone. Les espaces sont supprimés automatiquement lors du traitement Example: `62647737`. |
| `countryCode` | `string` | Yes | — | Indicatif du pays du numéro de téléphone au format +XXX (p. ex. +507 pour le Panama, +1 pour les États-Unis). Doit comporter + suivi de 1 à 3 chiffres |
| `otp` | `number` | Yes | — | Mot de passe à usage unique (OTP) envoyé au numéro de téléphone de l'utilisateur Example: `123456`. |
| `project` | `string` | No | — | Identifiant unique du projet. Facultatif, aide à cibler la validation |
| `projectFlow` | `string` | No | — | Identifiant unique du flux de projet. Facultatif, aide à cibler la validation |
| `phoneGateway` | `string` | No | — | Mode d'envoi utilisé : sms, whatsapp ou none |

### Example Request Body

```json
{
  "phone": "62647737",
  "countryCode": "+507",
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
    "countryCode": "+507",
    "phone": "62647737",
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
  "code": "phone_validation_not_found",
  "message": "404:phone_validation_not_found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing phone\n. missing countryCode\n. missing otp"
}
```

#### 409 (Invalid Country Code Format)

```json
{
  "code": "MissingParameter",
  "message": "Invalid countryCode format. CountryCode should be in the format + followed by 1 to 3 digits."
}
```

> **WARNING**
Le jeton JWT à utiliser pour valider les `App Registration Phone Validations` est fourni à la création de l'`App Registration`. Vous devez utiliser le jeton renvoyé lors de la création d'une [inscription d'application](/verifik-fr/resources/app-registrations/create-an-app-registration) pour authentifier cette requête.

### Remarques

- **Flux d'onboarding** : cet endpoint est conçu spécifiquement pour les utilisateurs en cours d'inscription d'application, lorsque la validation du téléphone fait partie du parcours d'onboarding.
- **Expiration de l'OTP** : les OTP ont une durée de vie limitée (généralement 10 minutes) et expirent une fois ce délai écoulé. Un OTP expiré ne peut pas être validé.
- **Mises à jour du statut** : une validation réussie fait automatiquement passer le statut de la validation de téléphone à "validated" et peut déclencher d'autres étapes d'onboarding.
- **Événements webhook** : les événements de validation déclenchent des notifications webhook à des fins de suivi et d'intégration.
- **Détection de vivacité faciale** : certains flux de projet peuvent recommander une vérification de vivacité faciale après la validation du téléphone dans le cadre de l'onboarding.
- **Association à l'inscription d'application** : lorsqu'elle est validée via cet endpoint, la validation de téléphone est automatiquement associée à l'inscription d'application de l'utilisateur.
- **Format du numéro de téléphone** : les espaces sont automatiquement supprimés des numéros de téléphone lors du traitement.
- **Format de l'indicatif de pays** : l'indicatif doit être au format `+XXX`, où X représente des chiffres (1 à 3 chiffres maximum).

Référence Markdown en texte brut

### Endpoint

```
PUT https://api.verifik.co/v2/phone-validations
```

- Paramètres du corps : `phone`, `countryCode`, `otp`, `project`, `projectFlow`, `phoneGateway`
