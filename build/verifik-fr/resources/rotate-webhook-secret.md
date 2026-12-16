# Rotation du secret Webhook

> Faire tourner le secret de signature HMAC-SHA256 d'un webhook avec une fenêtre de grâce à double signature de 24 heures sans interruption.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/rotate-webhook-secret/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks/{id}/rotate-secret`

Génère un nouveau secret de signature HMAC-SHA256 whsec_ pour un webhook et place l'ancien secret en période de grâce de 24 heures. Pendant cette fenêtre, Verifik envoie les deux signatures v1 dans X-Verifik-Signature afin de déployer le nouveau secret sans interruption.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identifiant unique (_id) du webhook dont le secret doit être renouvelé. Example: `66df272bf82f3bfab17dea9b`. |

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "66df272bf82f3bfab17dea9b",
    "signingSecret": "whsec_9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f",
    "signingSecretPreview": "whsec_••••7e6f",
    "previousSigningSecretExpiresAt": "2026-10-31T22:25:00.000Z"
  }
}
```

#### 404 Not Found

```json
{
  "code": "NotFound",
  "message": "webhook_not_found"
}
```

## Rotation à double signature sans interruption

1. Appelez `POST /v2/webhooks/:id/rotate-secret` et stockez en lieu sûr le `signingSecret` (`whsec_...`) renvoyé une seule fois. Il ne pourra plus être récupéré après cette réponse.
2. Pendant les **24 heures** suivantes (jusqu'à `previousSigningSecretExpiresAt`), chaque livraison porte les deux signatures dans `X-Verifik-Signature` :
   ```text
   X-Verifik-Signature: t=1761863100,v1=<new_secret_hmac>,v1=<previous_secret_hmac>
   ```
3. Déployez le nouveau secret sur votre récepteur webhook. Comme les vérificateurs standard testent **chaque** entrée `v1=` de l'en-tête, le trafic continue d'être validé sans coupure avant et après le déploiement.
4. Les anciens webhooks non signés créés avant l'introduction de la signature HMAC peuvent également appeler cet endpoint pour activer immédiatement les livraisons signées.

Référence Markdown texte brut

### Endpoint

```
POST https://api.verifik.co/v2/webhooks/{id}/rotate-secret
```

- Paramètres de chemin : `id` (obligatoire)
