# Créer une validation de téléphone d'inscription d'application

> Créez une validation de téléphone pour une inscription d'application afin de vérifier le numéro de téléphone des utilisateurs
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/app-registrations/create-an-app-registration-phone-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/phone-validations/app-registration`

Une validation de téléphone est une instance du système Verifik qui permet de traiter et de valider des numéros de téléphone pendant l'inscription d'application. Ce processus garantit l'authenticité des numéros de téléphone des utilisateurs et assure une vérification sécurisée par SMS ou WhatsApp.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | L'identifiant unique du projet dans lequel cette validation de téléphone sera utilisée Example: `507f1f77bcf86cd799439011`. |
| `validationMethod` | `string` | Yes | — | La méthode de validation. Doit être verificationCode |
| `phone` | `string` | Yes | — | Le numéro de téléphone à valider. Les espaces sont automatiquement supprimés lors du traitement Example: `62647737`. |
| `countryCode` | `string` | Yes | — | Indicatif du pays du numéro de téléphone au format +XXX (p. ex. +507 pour le Panama, +1 pour les États-Unis). Doit comporter + suivi de 1 à 3 chiffres |
| `type` | `string` | Yes | — | Type de validation. Doit être l'une des valeurs suivantes : validation, login, onboarding ou oneTimeLink Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `expiresAt` | `string` | No | `expiration` | Date d'expiration facultative du code de validation. À défaut, un délai d'expiration par défaut est appliqué. Format : ISO 8601 (par exemple, 2024-12-31T23:59:59.000Z) |
| `redirectUrl` | `string` | No | — | URL facultative de redirection après la validation |
| `webhookUrl` | `string` | No | — | URL de webhook facultative pour les notifications de validation |
| `identityUrl` | `string` | No | — | URL facultative de vérification d'identité |
| `requires2FA` | `boolean` | No | `s` | Indicateur facultatif précisant si l'authentification à deux facteurs est requise. Par défaut : false |
| `ipAddress` | `string` | No | — | Adresse IP facultative de l'utilisateur |

### Example Request Body

```json
{
  "project": "507f1f77bcf86cd799439011",
  "validationMethod": "verificationCode",
  "phone": "62647737",
  "countryCode": "+507",
  "type": "onboarding"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "client": "507f1f77bcf86cd799439013",
    "project": "507f1f77bcf86cd799439011",
    "projectFlow": "507f1f77bcf86cd799439015",
    "status": "sent",
    "countryCode": "+507",
    "phone": "62647737",
    "phoneGateway": "whatsapp",
    "otp": "<bcrypt_hashed_otp>",
    "expiresAt": "2024-12-02T17:15:35.000Z",
    "phoneData": {},
    "type": "validation",
    "redirectUrl": "https://api.verifik.co",
    "requires2FA": false,
    "ipAddress": "172.17.0.1",
    "language": "en",
    "_id": "674de8df21c72be3cc42b8a7",
    "updatedAt": "2024-12-02T17:05:36.788Z",
    "createdAt": "2024-12-02T17:05:36.788Z",
    "__v": 0,
    "new": true
  }
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing project\n. missing validationMethod\n. missing phone\n. missing countryCode\n. missing type"
}
```

#### 409 (Invalid Country Code Format)

```json
{
  "code": "MissingParameter",
  "message": "Invalid countryCode format. CountryCode should be in the format + followed by 1 to 3 digits."
}
```

#### 404 (Project Not Found)

```json
{
  "code": "project_not_found",
  "message": "404:project_not_found"
}
```

#### 404 (Project Flow Not Found)

```json
{
  "code": "projectFlow_not_found",
  "message": "404:projectFlow_not_found"
}
```

> **WARNING**
Le jeton JWT à utiliser pour créer des `App Registration Phone Validations` est fourni par l'`App Registration` lors de sa création. Vous devez authentifier cette requête avec le jeton renvoyé lors de la création d'une [inscription d'application](/verifik-fr/resources/app-registrations/create-an-app-registration).

#### Valeurs de la méthode de validation

| Valeur | Description |
| --- | --- |
| `verificationCode` | Envoie un mot de passe à usage unique (OTP) au numéro de téléphone à vérifier |

#### Valeurs de type

| Valeur | Description |
| --- | --- |
| `onboarding` | Vérification du téléphone lors de l'inscription de l'utilisateur (recommandé pour les inscriptions d'application) |
| `validation` | Validation générale d'un numéro de téléphone |
| `login` | Vérification du téléphone lors de la connexion de l'utilisateur |
| `oneTimeLink` | Validation par lien à usage unique |

### Remarques

- **Format de l'indicatif de pays** : `countryCode` doit être au format `+XXX`, où X représente des chiffres (1 à 3 chiffres maximum). Par exemple : `+1`, `+507`, `+52`.
- **Numéro de téléphone** : les espaces dans les numéros de téléphone sont automatiquement supprimés lors du traitement.
- **Sécurité de l'OTP** : par sécurité, l'OTP est chiffré avec bcrypt avant d'être stocké.
- **Passerelle par défaut** : les validations de téléphone utilisent WhatsApp comme mode d'envoi par défaut, selon la configuration de votre flux de projet.
- **Liaison automatique** : lorsqu'elle est créée via l'endpoint app-registration, la validation de téléphone est automatiquement liée à l'inscription d'application de l'utilisateur.
- **Débit de crédits** : cet endpoint débite automatiquement les crédits de votre plan SmartEnroll.
- **Inscription d'application requise** : cet endpoint exige une session d'inscription d'application active. Vous devez utiliser le jeton renvoyé lors de la création de l'inscription d'application.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/phone-validations/app-registration
```

- Paramètres du corps : `project`, `validationMethod`, `phone`, `countryCode`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`, `ipAddress`
