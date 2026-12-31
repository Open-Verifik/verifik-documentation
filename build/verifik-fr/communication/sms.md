# Messagerie SMS

> POST un code SMS à usage unique. La route fixe phoneGateway à sms.
> Canonical docs: https://docs.verifik.co/verifik-fr/communication/sms/

### Endpoint

**POST** `https://api.verifik.co/v2/communication/sms`

Un envoi réussi renvoie phoneGateway sms et le statut sent. Vous êtes facturé lorsque l'OTP est remis.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `phone` | `string` | Yes | — | Numéro national seulement. N'incluez pas l'indicatif. Example: `3001234567`. |
| `countryCode` | `string` | Yes | — | Indicatif qui commence par +. Example: `+57`. |
| `title` | `string` | No | — | Nom d'expéditeur facultatif, 1 à 15 caractères. Example: `ACME`. |
| `language` | `string` | No | — | Langue facultative du modèle. Example: `es`. |

### Example Request Body

```json
{
  "phone": "3001234567",
  "countryCode": "+57"
}
```

### Sample Responses

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "phone": "3001234567",
    "countryCode": "+57",
    "phoneGateway": "sms",
    "status": "sent"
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
  "message": "\"phone\" is required"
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

**Messagerie SMS** est **POST** `https://api.verifik.co/v2/communication/sms`, pas GET. Le corps exige `phone` et `countryCode` (un indicatif qui commence par `+`). La route fixe `phoneGateway` à `sms`, donc n'envoyez pas ce champ. `title` facultatif compte 1 à 15 caractères et `language` choisit le texte. Les jetons du propriétaire du compte peuvent l'appeler. Un utilisateur staff a besoin du droit d'exécution Smart Tools.

## Ce que l'appel renvoie

- `phone` et `countryCode`
- `phoneGateway` à `sms`
- `status`

## Cas d'usage

- Envoyez un code de connexion par SMS.
- Utilisez un numéro national plus l'indicatif.
- Laissez la route choisir la passerelle SMS.

---

## Référence de l'API

### Remarques

- Cette route est POST, pas GET.
- `phone` et `countryCode` sont obligatoires. `countryCode` doit commencer par `+`.
- N'envoyez pas `phoneGateway` ; la route le fixe à `sms`.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `phone: "3001234567"`, `countryCode: "+57"` | 200 lorsque l'OTP SMS est envoyé. |
| Valeur obligatoire absente | Omettez `phone` | 409 MissingParameter. |
| Valeur inconnue | `countryCode: "57"` | 409 si countryCode ne commence pas par +. |

401 lorsque le jeton Bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/communication/sms
```

- Paramètres du corps : `phone`, `countryCode`, `title`, `language`
