# Créer un Webhook

> Créer un nouveau webhook pour recevoir des notifications signées de Verifik.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/create-a-webhook/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks`

Cette API vous permet de créer un nouveau webhook dans votre compte. Vous pouvez l'associer à des ProjectFlows dès cette étape ou lors d'une mise à jour.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `string` | Yes | — | L'URL HTTPS vers laquelle Verifik enverra les événements via POST. Example: `https://your-app.example.com/webhooks/verifik`. |
| `name` | `string` | Yes | — | Nom permettant d'identifier facilement votre webhook. Example: `KYC Onboarding Events`. |
| `isActive` | `boolean` | Yes | — | Booléen permettant d'activer ou de désactiver le webhook à tout moment. Example: `true`. |
| `description` | `string` | No | — | Description précisant l'usage du webhook. Example: `Receives signed KYC verification completion events`. |
| `link` | `array` | No | — | Tableau d'IDs ProjectFlow à lier immédiatement à ce webhook (synchronise integrations.webhook et le champ webhook). Example: `["66df24f4c80823e06a348019"]`. |
| `events` | `array` | No | — | Filtre d'abonnement facultatif. Un tableau vide [] s'abonne à tous les événements. Prend en charge les noms exacts ou jokers de préfixe (ex. onboarding_*, document_liveness_*). Example: `["onboarding_*", "document_liveness_*"]`. |
| `notification` | `object` | No | — | Configuration des alertes e-mail ({ email, success, fail }). Par défaut { success: false, fail: true }. Example: `{"email":"alerts@example.com","success":false,"fail":true}`. |
| `timeoutMs` | `number` | No | — | Délai d'expiration de livraison en millisecondes (borné entre 2000 et 15000, défaut 10000). |

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "name": "KYC Onboarding Events",
  "isActive": true,
  "description": "Reçoit les événements signés de fin de vérification KYC",
  "link": [
    "66df24f4c80823e06a348019"
  ],
  "events": [
    "onboarding_*",
    "document_liveness_*"
  ],
  "notification": {
    "email": "alerts@example.com",
    "success": false,
    "fail": true
  },
  "timeoutMs": 10000
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [
      "66df24f4c80823e06a348019"
    ],
    "events": [
      "onboarding_*",
      "document_liveness_*"
    ],
    "isActive": true,
    "name": "KYC Onboarding Events",
    "url": "https://your-app.example.com/webhooks/verifik",
    "timeoutMs": 10000,
    "signingSecret": "whsec_4f8e2a1b9c3d7e6f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d",
    "signingSecretPreview": "whsec_••••4c5d",
    "notification": {
      "email": "alerts@example.com",
      "success": false,
      "fail": true,
      "_id": "66df272bf82f3bfab17dea9a"
    },
    "_id": "66df272bf82f3bfab17dea9b",
    "updatedAt": "2026-10-30T16:49:47.373Z",
    "createdAt": "2026-10-30T16:49:47.373Z",
    "__v": 0
  }
}
```

#### 400 Bad Request

```json
{
  "code": "MissingParameter",
  "message": "missing url\n"
}
```

:::important Conservez votre `signingSecret` unique
Le `signingSecret` en clair (`whsec_...`) n'est renvoyé **qu'une seule fois** dans la réponse de `POST /v2/webhooks`. Enregistrez-le immédiatement dans votre gestionnaire de secrets ou vos variables d'environnement. Les requêtes `GET` suivantes renvoient uniquement `signingSecretPreview`. En cas de perte, appelez [Rotation du secret Webhook](/verifik-fr/resources/rotate-webhook-secret).

Référence Markdown texte brut

### Endpoint

```
POST https://api.verifik.co/v2/webhooks
```

- Paramètres du corps: `url`, `name`, `isActive`, `description`, `link`, `events`, `notification`, `timeoutMs`
