# Événements et renvoi de Webhook

> Lister, inspecter l'historique des tentatives, synchroniser et renvoyer manuellement les événements webhook de la Plateforme Core via /v2/webhook-events.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/webhook-events/

Chaque envoi webhook Plateforme Core crée un enregistrement persistant `WebhookEvent` contenant le statut de livraison, le code HTTP, la latence (`latencyMs`), le compteur de tentatives, les diagnostics d'erreur et le payload transmis. Utilisez `/v2/webhook-events` pour auditer les livraisons, inspecter les chaînes de tentatives et déclencher des renvois manuels.

---

## Résumé des endpoints

| Méthode | Endpoint | Rôle |
| --- | --- | --- |
| `GET` | `/v2/webhook-events` | Lister et filtrer les journaux de livraison webhook de votre compte |
| `GET` | `/v2/webhook-events/:id` | Récupérer un journal de livraison (ajoutez `?allSameEvents=true` pour inclure toutes les tentatives) |
| `PUT` | `/v2/webhook-events/:id/resend` | Renvoyer de manière synchrone un événement passé (ProjectFlow et événements produit) |
| `POST` | `/v2/webhook-events/sync` | Synchroniser / actualiser l'état des événements webhook en attente |

---

## 1. Lister les événements webhook (`GET /v2/webhook-events`)

Interrogez les journaux de livraison filtrés par webhook, ProjectFlow, AppRegistration, type d'événement ou résultat.

### Paramètres de requête

| Paramètre | Type | Description |
| --- | --- | --- |
| `page` | `number` | Numéro de page (défaut `1`) |
| `perPage` | `number` | Enregistrements par page (défaut `20`) |
| `where_webhook` | `string` | Filtrer par `_id` de Webhook |
| `where_projectFlow` | `string` | Filtrer par `_id` de ProjectFlow |
| `where_appRegistration` | `string` | Filtrer par `_id` d'AppRegistration |
| `where_type` | `string` | `type` exact de l'événement (ex. `onboarding_app_registration_completed`, `onboarding_document_liveness_failed`) |
| `where_status` | `string` | État de la file (`sent`, `queue`, `processing`, `received`, `failed`) |
| `where_response.status` | `string` | Résultat (`success` ou `fail`) |

```bash
curl -X GET "https://api.verifik.co/v2/webhook-events?where_webhook=66df272bf82f3bfab17dea9b&page=1&perPage=20" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### Exemple d'enregistrement de livraison

```json
{
  "_id": "674fa0129c114e0019b10021",
  "eventId": "evt_674fa0129c114e0019b10021",
  "webhook": "66df272bf82f3bfab17dea9b",
  "projectFlow": "66df24f4c80823e06a348019",
  "appRegistration": "674f9e2b1d8c3a001f4b9012",
  "type": "onboarding_document_liveness_failed",
  "status": "sent",
  "attempt": 1,
  "signed": true,
  "sentAt": "2026-10-30T22:25:01.104Z",
  "response": {
    "status": "success",
    "httpStatus": 200,
    "latencyMs": 118,
    "errorCode": null
  }
}
```

---

## 2. Inspecter un événement et sa chaîne de tentatives (`GET /v2/webhook-events/:id`)

Récupérez le détail complet d'un événement. Passez `allSameEvents=true` pour obtenir toutes les tentatives partageant la même livraison initiale (`firstEvent`).

```bash
curl -X GET "https://api.verifik.co/v2/webhook-events/674fa0129c114e0019b10021?allSameEvents=true" \
  -H "Authorization: Bearer <your_jwt_token>"
```

---

## 3. Renvoyer un événement webhook (`PUT /v2/webhook-events/:id/resend`)

Déclenche immédiatement un renvoi synchrone de l'événement enregistré en utilisant l'URL actuelle et le secret actif du webhook. Fonctionne pour les événements liés aux ProjectFlows (SmartEnroll) comme pour les événements produit (Document Liveness, SmartFleet, SmartBatch, SmartSign).

```bash
curl -X PUT "https://api.verifik.co/v2/webhook-events/674fa0129c114e0019b10021/resend" \
  -H "Authorization: Bearer <your_jwt_token>"
```

La tentative renvoyée conserve le même en-tête `X-Verifik-Event-Id`, incrémente `X-Verifik-Attempt` et génère un nouvel horodatage `X-Verifik-Timestamp` ainsi qu'une nouvelle signature `X-Verifik-Signature`.

---

## 4. Synchroniser les événements webhook (`POST /v2/webhook-events/sync`)

Déclenche la synchronisation des états de livraison des événements webhook en attente pour votre espace de travail.

```bash
curl -X POST "https://api.verifik.co/v2/webhook-events/sync" \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json"
```

---

## Ressources associées

- [Vue d'ensemble des Webhooks](/verifik-fr/resources/webhooks)
- [Tester un Webhook](/verifik-fr/resources/test-a-webhook)
- [Rotation du secret Webhook](/verifik-fr/resources/rotate-webhook-secret)
- [Événements pris en charge](/verifik-fr/resources/supported-events)
