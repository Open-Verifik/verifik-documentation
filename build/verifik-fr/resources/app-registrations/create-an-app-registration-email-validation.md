# Créer une validation d'e-mail d'inscription d'application

> Créez une validation d'e-mail pour une inscription d'application afin de vérifier l'adresse e-mail des utilisateurs
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/app-registrations/create-an-app-registration-email-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations/app-registration`

Cet endpoint crée un processus de validation d'e-mail destiné aux utilisateurs en cours d'inscription d'application. Il relie automatiquement la validation d'e-mail à l'inscription d'application de l'utilisateur et gère le débit des crédits de votre forfait SmartEnroll. Une réponse réussie (200) indique que Verifik a envoyé un e-mail avec un OTP…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | L'ID du projet dans lequel cette validation d'e-mail sera effectuée. Il s'agit du _id généré lors de la création d'un projet Example: `6266193db77ccc8111730c90`. |
| `validationMethod` | `string` | Yes | — | Définit la méthode de validation de l'e-mail. Doit être manual ou verificationCode |
| `email` | `string` | Yes | — | L'adresse e-mail à valider. Ce champ est obligatoire ; il est automatiquement converti en minuscules et les espaces sont supprimés Example: `user@example.com`. |
| `type` | `string` | Yes | — | Le type de processus auquel se rapporte cette validation d'e-mail. Doit être l'une des valeurs suivantes : validation, login, onboarding ou oneTimeLink Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `expiresAt` | `string` | No | `expiration` | Horodatage facultatif d'expiration du code OTP. À défaut, un délai d'expiration par défaut est appliqué. Format : ISO 8601 (par exemple, 2024-12-31T23:59:59.000Z) |
| `redirectUrl` | `string` | No | — | URL facultative vers laquelle les utilisateurs sont redirigés à la fin de la validation d'e-mail |
| `webhookUrl` | `string` | No | — | URL de webhook externe facultative pour recevoir en temps réel les changements de statut de la validation |
| `requires2FA` | `boolean` | No | `s` | Booléen facultatif indiquant si l'authentification à deux facteurs est requise. Par défaut : false |
| `ipAddress` | `string` | No | — | Adresse IP facultative de l'utilisateur qui demande la validation d'e-mail |
| `language` | `string` | No | `s` | Langue de l'e-mail OTP pour cet envoi (par exemple en, es). C'est cette valeur qui détermine la langue de l'e-mail OTP. Par défaut : en si elle est omise. Elle ne dépend pas du dernier onglet de langue modifié dans l'éditeur de modèles d'e-mail du flux de projet. |

### Example Request Body

```json
{
  "project": "6266193db77ccc8111730c90",
  "validationMethod": "verificationCode",
  "email": "user@example.com",
  "type": "onboarding"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "status": "sent",
    "validationMethod": "verificationCode",
    "extraParams": [],
    "type": "onboarding",
    "requires2FA": false,
    "deleted": false,
    "_id": "65c28d66c3abd708cc9b12e2",
    "email": "user@example.com",
    "project": "6266193db77ccc8322530c90",
    "projectFlow": "658ed28b02589f325134d7b78",
    "ipAddress": "4.246.194.90",
    "emailData": {
      "firstName": "John",
      "title": "Verifik Client App",
      "projectName": "Verifik Client App",
      "contactEmail": "support@verifik.co",
      "logo": "https://cdn.verifik.co/access/verifikprojectlogo.png",
      "authLink": "https://access.verifik.co/verify/6266193db77ccc8111730c90?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...&otp="
    },
    "otp": "<bcrypt_hashed_otp>",
    "expiresAt": "2024-02-06T19:59:58.000Z",
    "client": "613375a1eab2fe01237f81e2",
    "updatedAt": "2024-02-06T19:49:59.397Z",
    "createdAt": "2024-02-06T19:49:59.397Z",
    "__v": 0,
    "existing": false,
    "sent": true
  }
}
```

#### 409

```json
{
  "message": "missing project\n. missing validationMethod\n. missing email\n. missing type",
  "code": "MissingParameter"
}
```

#### 409 (Invalid Email Format)

```json
{
  "message": "Invalid email format",
  "code": "MissingParameter"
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
Le jeton JWT à utiliser pour créer des `App Registration Email Validations` est fourni par l'`App Registration` lors de sa création. Vous devez authentifier cette requête avec le jeton renvoyé lors de la création d'une [inscription d'application](/verifik-fr/resources/app-registrations/create-an-app-registration).

#### Valeurs de la méthode de validation

| Valeur | Description |
| --- | --- |
| `verificationCode` | Envoi d'un code OTP par e-mail pour vérifier l'utilisateur |
| `manual` | Processus de vérification manuel sans OTP |

#### Valeurs de type

| Valeur | Description |
| --- | --- |
| `onboarding` | Processus d'inscription des utilisateurs (recommandé pour les inscriptions d'application) |
| `validation` | Processus général de validation par e-mail |
| `login` | Processus d'authentification de l'utilisateur |
| `oneTimeLink` | Validation par lien à usage unique |

### Remarques

- **Liaison à l'inscription d'application** : cet endpoint relie automatiquement la validation d'e-mail à l'inscription d'application de l'utilisateur grâce à l'`appRegistrationId` du jeton d'authentification.
- **Débit de crédits** : chaque demande de validation d'e-mail consomme des crédits de votre forfait SmartEnroll (géré automatiquement).
- **Données d'e-mail enrichies** : le système renseigne automatiquement des données supplémentaires dans l'e-mail, dont le prénom de l'utilisateur issu de sa validation d'informations, s'il est disponible.
- **Génération du lien d'authentification** : pour les flux d'onboarding, le système génère un jeton JWT sécurisé et un lien d'authentification pour une expérience fluide.
- **Prévention des doublons** : si une validation d'e-mail active existe déjà pour le même e-mail, le même flux de projet et le même type, le système renvoie l'OTP existant au lieu d'en créer un nouveau.
- **Fonctions de sécurité** : le système valide les politiques de sécurité des e-mails et les exigences de vérification d'identité selon la configuration de votre flux de projet.
- **Format de l'e-mail** : l'adresse e-mail est automatiquement convertie en minuscules et les espaces sont supprimés.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/email-validations/app-registration
```

- Paramètres du corps : `project`, `validationMethod`, `email`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `requires2FA`, `ipAddress`, `language`
