# Créer une validation biométrique

> Créez une demande de validation biométrique via POST /v2/biometric-validations.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/create-a-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations`

Créez une session de validation biométrique pour vérifier l'identité d'un utilisateur par reconnaissance faciale et détection passive de vivacité, dans les flux de validation, de connexion, d'onboarding ou de lien à usage unique.

- Compatible avec SmartAccess et SmartEnroll
- Lien par e-mail et webhook facultatifs

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | ObjectId unique du projet dans lequel cette validation biométrique sera exécutée. Example: `project_123456789`. |
| `projectFlow` | `string` | Yes | — | ObjectId unique de la configuration du flux de projet. Example: `flow_123456789`. |
| `identifier` | `string` | Yes | — | Identifiant unique de l'utilisateur ou de la session (e-mail, téléphone ou ID utilisateur personnalisé). Example: `user@example.com`. |
| `type` | `string` | Yes | — | Type de flux de validation (`validation`, `login`, `onboarding` ou `oneTimeLink`). Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `expiresAt` | `string` | No | — | Date d'expiration ISO-8601 facultative de la session de validation. Example: `2026-12-15T11:30:00Z`. |
| `redirectUrl` | `string` | No | — | URL de redirection facultative une fois terminé. Example: `https://example.com/success`. |
| `webhookUrl` | `string` | No | — | URL de webhook facultative pour les notifications de fin de traitement. Example: `https://example.com/webhook`. |
| `requires2FA` | `boolean` | No | `false` | Indique si l'authentification à deux facteurs est requise. |
| `ipAddress` | `string` | No | — | Adresse IP facultative de l'utilisateur final. Example: `192.168.1.1`. |
| `sendViaEmail` | `boolean` | No | `false` | Indicateur facultatif pour envoyer le lien de validation par e-mail. |
| `email` | `string` | Conditional | — | Adresse e-mail du destinataire (requise si `sendViaEmail` vaut `true`). Example: `user@example.com`. |
| `language` | `string` | No | `en` | Langue des modèles d'e-mail (`en` ou `es`). Values: `en`, `es`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "identifier": "user@example.com",
  "type": "validation",
  "expiresAt": "2026-12-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "sendViaEmail": true,
  "email": "user@example.com",
  "language": "en"
}
```

### Sample Responses

#### 200 OK

Session de validation biométrique créée.

```json
{
  "success": true,
  "data": {
    "_id": "biometric_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "new",
    "identifier": "user@example.com",
    "type": "validation",
    "expiresAt": "2026-12-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "sendViaEmail": true,
    "email": "user@example.com",
    "language": "en",
    "createdAt": "2026-12-09T10:30:00Z",
    "updatedAt": "2026-12-09T10:30:00Z"
  }
}
```

#### 409 MissingParameter

Paramètre requis manquant ou non valide.

```json
{
  "code": "MissingParameter",
  "message": "\"project\" is required"
}
```

## Valeurs de `type`

- `validation` — Validation d'identité biométrique générale.
- `login` — Vérification biométrique lors de l'authentification de l'utilisateur.
- `onboarding` — Vérification biométrique lors de l'inscription de l'utilisateur.
- `oneTimeLink` — Lien hébergé de vérification biométrique à usage unique.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/biometric-validations
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `project`, `projectFlow`, `identifier`, `type` (`validation` | `login` | `onboarding` | `oneTimeLink`).
