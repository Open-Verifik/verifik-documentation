# OTP par e-mail

> POST un code à usage unique par e-mail. La route réelle est POST /v2/communication/email.
> Canonical docs: https://docs.verifik.co/verifik-fr/communication/email-otp/

### Endpoint

**POST** `https://api.verifik.co/v2/communication/email`

Un envoi réussi renvoie la validation e-mail avec le statut sent. Confirmez le code avec l'endpoint de validation e-mail que votre projet utilise déjà.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | Identifiant du projet propriétaire de l'OTP e-mail. Example: `project_id`. |
| `validationMethod` | `string` | Yes | — | manual ou verificationCode. |
| `email` | `string` | Yes | — | Boîte qui reçoit le code. Une adresse invalide est un 409. Example: `person@example.com`. |
| `type` | `string` | Yes | — | validation, login, onboarding ou oneTimeLink. |

### Example Request Body

```json
{
  "project": "project_id",
  "validationMethod": "verificationCode",
  "email": "person@example.com",
  "type": "validation"
}
```

### Sample Responses

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "email": "person@example.com",
    "status": "sent",
    "type": "validation",
    "validationMethod": "verificationCode"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Paramètre manquant)

```json
{
  "code": "MissingParameter",
  "message": "\"project\" is required"
}
```

#### 404 (Introuvable)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (Non autorisé)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Source indisponible)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

**OTP par e-mail** envoie un code à usage unique. La méthode réelle est **POST** `https://api.verifik.co/v2/communication/email`, pas GET. Le corps exige `project`, `validationMethod` (`manual` ou `verificationCode`), `email` et `type` (`validation`, `login`, `onboarding` ou `oneTimeLink`). Champs facultatifs : `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`, `ipAddress` et `language`.

## Ce que l'appel renvoie

- `email` et `status`
- `type` et `validationMethod`

## Cas d'usage

- Envoyez un code de connexion à une boîte.
- Démarrez une entrée en relation qui continue par e-mail.
- Attachez un webhook d'état de livraison.

---

## Référence de l'API

### Remarques

- Cette route est POST, pas GET.
- `project`, `validationMethod`, `email` et `type` sont obligatoires.
- Une adresse qui n'est pas un e-mail est un 409.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | l'exemple de corps | 200 lorsque le code est envoyé. |
| Valeur obligatoire absente | Omettez `project` | 409 MissingParameter. |
| Valeur inconnue | `email: "not-an-email"` | 409 si le format d'e-mail est invalide. |

401 lorsque le jeton Bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/communication/email
```

- Paramètres du corps : `project`, `validationMethod`, `email`, `type`
