# Mettre à jour une Biometric Validation

> Mettez à jour le statut, les métadonnées, la collection assignée ou la configuration redirect/webhook d'une Biometric Validation existante via PUT /v2/biometric-validations/{id}.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/update-a-biometric-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/biometric-validations/{id}`

Met à jour les champs modifiables d'un enregistrement Biometric Validation existant — notamment status, type, redirectUrl, webhookUrl, assignedCollection, livenessScore ou les métadonnées d'échec. Au moins un champ doit être fourni dans le corps JSON.

- Mise à jour scopée client
- Au moins 1 champ requis

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId hexadécimal sur 24 caractères de la Biometric Validation à mettre à jour. Example: `674de8df21c72be3cc42b8a7`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `status` | `string` | No | — | Nouveau statut du cycle de vie de validation. Values: `failed`, `validated`, `sent`, `new`, `expired`. Example: `validated`. |
| `type` | `string` | No | — | Catégorie du flux de validation. Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `redirectUrl` | `string` | No | — | Nouvelle URL de redirection. Example: `https://example.com/onboarding/done`. |
| `webhookUrl` | `string` | No | — | Nouvelle URL de rappel webhook. Example: `https://example.com/webhooks/biometric`. |
| `url` | `string` | No | — | Référence URL de l'image faciale stockée. |
| `requires2FA` | `boolean` | No | — | Active ou désactive l'exigence d'authentification à deux facteurs. |
| `assignedCollection` | `string` | No | — | ObjectId de la collection assignée à cet enregistrement biométrique. |
| `collectionCode` | `string` | No | — | Code texte de la collection. |
| `livenessScore` | `number` | No | — | Score numérique de vivacité. |
| `failedReason` | `string` | No | — | Explication lisible de l'échec lorsque status vaut failed. |
| `location` | `string` | No | — | Chaîne facultative de localisation géographique. |
| `response` | `object` | No | — | Objet facultatif contenant la réponse brute du fournisseur. |

### Example Path Parameters

```json
{
  "id": "674de8df21c72be3cc42b8a7"
}
```

### Example Request Body

```json
{
  "status": "validated",
  "redirectUrl": "https://example.com/onboarding/done",
  "webhookUrl": "https://example.com/webhooks/biometric"
}
```

### Sample Responses

#### 200 OK

Enregistrement Biometric Validation mis à jour.

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "68f18d25aafc7dbd2a0bd416",
    "project": "507f1f77bcf86cd799439011",
    "projectFlow": "507f1f77bcf86cd799439015",
    "status": "validated",
    "type": "onboarding",
    "redirectUrl": "https://example.com/onboarding/done",
    "webhookUrl": "https://example.com/webhooks/biometric",
    "updatedAt": "2026-12-09T14:20:00.000Z"
  }
}
```

#### 409 MissingParameter

Corps vide ou valeur d'énumération invalide.

```json
{
  "code": "MissingParameter",
  "message": "No parameters provided to update"
}
```

#### 404 Not Found

Biometric Validation introuvable pour ce client.

```json
{
  "code": "NotFound",
  "message": "biometric_validation_not_found"
}
```

Référence Markdown en texte brut

### Endpoint

```
PUT https://api.verifik.co/v2/biometric-validations/{id}
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres de chemin : `id` (requis).
- Paramètres du corps (au moins un) : `status` (`failed` | `validated` | `sent` | `new` | `expired`), `type`, `redirectUrl`, `webhookUrl`, `url`, `requires2FA`, `assignedCollection`, `collectionCode`, `livenessScore`, `failedReason`, `location`, `response`.
