# Créer une inscription d'application

> Créez une inscription d'application pour l'authentification et la validation des utilisateurs
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/app-registrations/create-an-app-registration/

### Endpoint

**POST** `https://api.verifik.co/v2/app-registrations`

Créez une inscription d'application qui lance l'onboarding, la validation KYC et l'authentification de l'utilisateur pour un projet et un flux de projet donnés. Renvoie un jeton JWT à portée limitée, valable 120 minutes, pour lier les validations de document, d'e-mail, de téléphone et biométriques.

- Point d'entrée SmartEnroll hébergé
- Durée de vie du jeton de session : 120 minutes
- Aucune création de session en double

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | L'ID unique du projet associé à cette inscription. Example: `507f1f77bcf86cd799439011`. |
| `projectFlow` | `string` | Yes | — | L'ID unique du flux de projet qui définit le processus d'inscription et de validation. Example: `507f1f77bcf86cd799439015`. |
| `email` | `string` | Conditional | — | L'adresse e-mail de l'utilisateur à inscrire. `email` ou `phone` est requis. Example: `user@example.com`. |
| `phone` | `string` | Conditional | — | The phone number for the user to be registered (digits only, no spaces). Either `email` or `phone` is required. Example: `1234567890`. |
| `countryCode` | `string` | Conditional | — | L'indicatif de pays associé au numéro de téléphone. Requis si `phone` est fourni. Format : `+123` (1 à 3 chiffres). |
| `fullName` | `string` | No | — | Le nom complet de la personne à inscrire. Example: `John Doe`. |
| `firstName` | `string` | No | — | Le prénom de la personne à inscrire. |
| `lastName` | `string` | No | — | Le nom de famille de la personne à inscrire. |
| `language` | `string` | No | `en` | Locale for OTP and related emails during registration (for example `en`, `es`). The hosted SmartEnroll SDK sends the enrollee's active UI language. This is **not** controlled by which language tab you last edited in the project-flow email template editor. Values: `en`, `es`, `fr`, `pt`. |

Fournissez au moins `email` ou `phone` (avec `countryCode`). Pour reprendre une inscription incomplète après sa création, appelez `POST /v2/app-registrations/{id}/resend-link` au lieu de rappeler cet endpoint.

### Example Request Body

```json
{
  "project": "507f1f77bcf86cd799439011",
  "projectFlow": "507f1f77bcf86cd799439015",
  "email": "user@example.com",
  "phone": "1234567890",
  "countryCode": "+1",
  "fullName": "John Doe",
  "language": "en"
}
```

### Sample Responses

#### 200 OK

Inscription d'application créée avec le statut initial STARTED et un jeton d'inscription valable 120 minutes.

```json
{
  "data": {
    "appRegistration": {
      "_id": "674de8df21c72be3cc42b8a7",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "STARTED",
      "email": "user@example.com",
      "phone": "1234567890",
      "countryCode": "+1",
      "currentStep": "1",
      "language": "en",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "informationValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "fullName": "John Doe",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 409 Missing Contact

Ni e-mail ni téléphone n'a été fourni.

```json
{
  "message": "Needs an email or a phone at least",
  "code": "MissingParameter",
  "status": 409
}
```

#### 409 Email Domain

Domaine d'e-mail bloqué par la politique du flux de projet.

```json
{
  "message": "email domain not allowed",
  "code": "PreconditionFailed",
  "status": 409
}
```

#### 409 Country Code

Téléphone fourni sans le countryCode requis.

```json
{
  "message": "missing countryCode",
  "code": "MissingParameter",
  "status": 409
}
```

> **WARNING: Jeton de session et reprise des inscriptions**
Lorsque vous créez une inscription d'application, un `token` est renvoyé. Vous devez l'utiliser pour créer les [validations de documents](/verifik-fr/resources/app-registrations/create-an-app-registration-document-validation), les [validations d'e-mail](/verifik-fr/resources/app-registrations/create-an-app-registration-email-validation), les [validations de téléphone](/verifik-fr/resources/app-registrations/create-an-app-registration-phone-validation) et les [validations biométriques](/verifik-fr/resources/app-registrations/create-an-app-registration-biometric-validation) **des inscriptions d'application**. Les validations sont ainsi bien rattachées à la personne inscrite.

Le jeton de création est valable **120 minutes**. Ne rappelez **pas** cet endpoint avec le même `email` ou `phone` pour « actualiser » la session : il renverrait `409:email_is_registered_already` ou `409:phone_is_registered_already`. Pour reprendre une inscription hébergée incomplète, appelez [Renvoyer un lien d'inscription d'application](/verifik-fr/resources/app-registrations/resend-an-app-registration-link) et redirigez l'utilisateur vers `data.link`. Guide produit : [Reprendre une inscription incomplète](/verifik-fr/smartenroll/resume).

## Remarques

- **Génération du jeton** : la réponse contient un jeton JWT à utiliser pour les demandes de validation suivantes (e-mail, téléphone, document, biométrie).
- **Coordonnées** : `email` ou `phone` (avec `countryCode`) doit être fourni. Vous pouvez fournir les deux.
- **Champs de nom** : vous pouvez utiliser `fullName` ou la combinaison `firstName`/`lastName`.
- **Format du téléphone** : les numéros de téléphone ne doivent contenir que des chiffres (pas d'espaces, de tirets ni d'autres caractères).
- **Indicatif de pays** : doit être au format `+XXX`, où X représente des chiffres (1 à 3 chiffres maximum).
- **Statut** : les nouvelles inscriptions d'application commencent avec le statut `STARTED`.
- **Langue** : `"en"` par défaut si elle n'est pas fournie.
- **Reprendre une session incomplète** : utilisez [Renvoyer un lien d'inscription d'application](/verifik-fr/resources/app-registrations/resend-an-app-registration-link). Ne recréez pas l'inscription avec les mêmes coordonnées.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/app-registrations
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres requis : `project`, `projectFlow`, ainsi qu'au moins `email` ou `phone` (avec `countryCode`).
- Paramètres facultatifs : `fullName`, `firstName`, `lastName`, `language` (`"en"` par défaut).
