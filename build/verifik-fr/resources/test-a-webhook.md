# Tester un Webhook

> Envoyer un payload de test en direct vers une URL de webhook (signé avec le secret whsec_ d'un webhook existant) et inspecter la latence, le code HTTP et les en-têtes.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/test-a-webhook/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks/test`

Envoie un événement de test synchrone vers votre URL de webhook et renvoie le code HTTP, la latence et les diagnostics de livraison. Passez webhookId pour signer le test avec le vrai secret whsec_ de ce webhook afin de valider votre vérification HMAC de bout en bout.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `string` | Yes | — | URL HTTPS cible devant recevoir la requête POST de test. Example: `https://your-app.example.com/webhooks/verifik`. |
| `webhookId` | `string` | No | — | ID facultatif d'un Webhook existant de votre compte. Lorsqu'il est fourni, Verifik signe le payload de test avec son secret whsec_ actif et inclut tous les en-têtes X-Verifik-*. Example: `66df272bf82f3bfab17dea9b`. |
| `type` | `string` | No | — | Type d'événement exemple à synthétiser. Valeurs prises en charge : health_check (défaut), onboarding_app_registration_completed, onboarding_document_liveness_failed, document_liveness_completed, smart_batch_batch_completed, fleet_alert. |

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "webhookId": "66df272bf82f3bfab17dea9b",
  "type": "onboarding_document_liveness_failed"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "success": true,
    "statusCode": 200,
    "latencyMs": 142,
    "signed": true,
    "type": "onboarding_document_liveness_failed",
    "headersSent": [
      "Content-Type",
      "User-Agent",
      "X-Verifik-Event",
      "X-Verifik-Event-Id",
      "X-Verifik-Timestamp",
      "X-Verifik-Attempt",
      "X-Verifik-Signature"
    ]
  }
}
```

#### 400 Bad Request

```json
{
  "code": "InvalidParameter",
  "message": "url must be a valid public HTTPS endpoint"
}
```

## Types d'événements de test

| Valeur de `type` | Ce qui est simulé |
| --- | --- |
| `health_check` *(défaut)* | Ping léger vérifiant la connectivité et la validation de signature |
| `onboarding_app_registration_completed` | Inscription SmartEnroll terminée incluant des métadonnées HumanID `zelfKey` |
| `onboarding_document_liveness_failed` | Rejet Document Liveness étape 2 SmartEnroll (`isLive: false`) avec résumé des scores forensiques |
| `document_liveness_completed` | Événement de fin Document Liveness autonome / SmartScan |
| `smart_batch_batch_completed` | Résumé de lot SmartBatch / SmartReports terminé |
| `fleet_alert` | Événement d'alerte de surveillance SmartFleet |

Référence Markdown texte brut

### Endpoint

```
POST https://api.verifik.co/v2/webhooks/test
```

- Paramètres du corps : `url` (obligatoire), `webhookId` (facultatif), `type` (facultatif)
