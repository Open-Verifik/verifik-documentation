# Estimer le coût d'un Smart Batch

> Prévisualiser le coût en crédits par étape, le nombre de lignes en attente, le solde disponible et l'éventuel déficit avant d'exécuter un lot.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/estimate-smart-batch-cost/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}/estimate`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-batches/{id}/estimate avec votre propre en-tête Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId SmartBatch à estimer. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "itemCount": 25,
    "creditsPerItem": 0.12,
    "totalCredits": 3,
    "breakdown": [
      {
        "sequence": 1,
        "featureCode": "co-cedula",
        "price": 0.04,
        "total": 1
      },
      {
        "sequence": 2,
        "featureCode": "co-procuraduria",
        "price": 0.08,
        "total": 2
      }
    ],
    "pendingRows": 25,
    "totalRows": 25,
    "availableCredits": 10.5,
    "sufficientCredits": true,
    "shortfall": 0
  }
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 403

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "batch_configuration_has_no_steps",
  "code": "Conflict"
}
```

Calculez une estimation préalable des crédits pour toutes les lignes non terminales restantes d'un `SmartBatch`. La réponse détaille la tarification pour chaque étape activée de la `BatchConfiguration` du lot et compare le coût prévisionnel au solde de crédits disponible sur votre compte client.

L'appel à ce point de terminaison n'effectue aucune consultation catalogue et ne consomme aucun crédit.

### Remarques

- `itemCount` et `pendingRows` reflètent uniquement les lignes qui ne sont pas encore dans un statut terminal de ligne (`completed`, `failed` ou `partial`).
- `availableCredits` combine `credits` et `extraCredits` de votre compte client ; lorsque `sufficientCredits` vaut `false`, `shortfall` indique les crédits supplémentaires nécessaires.
- La tarification par étape utilise les tarifs `ClientFeature` enregistrés de votre compte client le cas échéant.

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Démarrer un Smart Batch](/verifik-fr/smart-reports/start-a-smart-batch)
- [Obtenir la progression d'un Smart Batch](/verifik-fr/smart-reports/get-smart-batch-progress)

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}/estimate
```

- Paramètres de chemin : `id`
