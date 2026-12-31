# Renvoyer un lien d'inscription d'application

> Générez une nouvelle URL SmartEnroll hébergée pour poursuivre une inscription d'application incomplète
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/app-registrations/resend-an-app-registration-link/

### Endpoint

**POST** `https://api.verifik.co/v2/app-registrations/{id}/resend-link`

Générez une nouvelle URL SmartEnroll hébergée pour poursuivre une inscription d'application existante et incomplète. Redirigez l'utilisateur final vers data.link pour qu'il reprenne à l'étape en cours au lieu de recommencer une inscription.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | _id de l'inscription d'application à reprendre. Paramètre de chemin. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sendEmail` | `boolean` | No | — | Avec true (ou "true"), le lien de reprise est envoyé par e-mail à la personne inscrite. S'il est omis ou vaut false, seuls token et link sont renvoyés. |
| `recipientEmail` | `string` | No | — | Remplace le destinataire de l'e-mail. Réservé aux super-administrateurs. Les jetons client doivent omettre ce champ ; l'e-mail figurant dans l'inscription est alors utilisé. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "sendEmail": false
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "link": "https://access.verifik.co/verify/6266193db77ccc8111730c90?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "firstName": "Alex",
    "lastName": "Rivera",
    "fullName": "Alex Rivera",
    "email": "alex.rivera@example.com",
    "step": "signUpForm",
    "steps": {
      "signUpForm": "mandatory",
      "basicInformation": "skip",
      "document": "optional",
      "liveness": "optional",
      "form": "skip"
    },
    "appRegistrationId": "6a98727a47eb5690a7f0b68f",
    "status": "ONGOING",
    "expiresAt": "2026-09-09 22:14:14",
    "accessType": "app_registration_initiated",
    "issuedAt": 1788990254,
    "emailSent": null
  }
}
```

#### 200 (2)

```json
{
  "sent": true,
  "email": "alex.rivera@example.com",
  "mailgunId": "<message-id>"
}
```

#### 403

```json
{
  "code": "access_denied",
  "message": "403:access_denied"
}
```

#### 404

```json
{
  "code": "AppRegistration_not_found",
  "message": "404:AppRegistration_not_found"
}
```

#### 409

```json
{
  "code": "cannot_resend_link_for_this_status",
  "message": "409:cannot_resend_link_for_this_status"
}
```

### Remarques

- **Hosted URL**: `data.link` is `{accessAppUrl}/verify/{projectId}?token={token}`. Production host is `https://access.verifik.co`.
- **Reprendre, ne pas recréer** : ne rappelez pas `POST /v2/app-registrations` avec le même e-mail ou téléphone. L'appel renverrait `409:email_is_registered_already` ou `409:phone_is_registered_already`.
- **Durée du jeton de création** : le JWT renvoyé à la création est valable **120 minutes**. Une fois expiré, générez un nouveau lien ici au lieu de réutiliser l'URL d'origine.
- **Pas une URL de reprise** : [`GET /v2/app-registrations/{id}`](/verifik-fr/resources/app-registrations/retrieve-an-app-registration) et [`PUT /{id}/sync`](/verifik-fr/resources/app-registrations/sync-app-registration-status) ne génèrent pas d'URL de reprise hébergée. `smartLink` dans l'objet App Registration correspond au produit OneTimeLink (`link.verifik.co`), et non à ce flux.
- **Autorisation** : les jetons de session des personnes inscrites ne peuvent pas appeler cet endpoint. Utilisez le jeton d'API client propriétaire du projet.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/app-registrations/{id}/resend-link
```

- Paramètres de chemin : `id`
- Paramètres du corps : `sendEmail`, `recipientEmail`
