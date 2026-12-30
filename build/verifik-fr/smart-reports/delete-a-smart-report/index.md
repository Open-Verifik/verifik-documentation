# Supprimer un Smart Report

> Supprimez un SmartReport appartenant à votre client authentifié et recevez le document supprimé.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/delete-a-smart-report/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-reports/{id}`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-reports/{id} en utilisant votre propre en-tête par client Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId du SmartReport à supprimer. |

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
    "_id": "6801a2b3c4d5e6f7a8b9c0d1",
    "template": "6801a2b3c4d5e6f7a8b9c0d2",
    "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
    "name": "Background Check - Applicant 42",
    "status": "generated",
    "externalRefId": "applicant-42",
    "rowIndex": 0,
    "createdByChannel": "api",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:04.000Z"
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
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"id\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

Supprimez un enregistrement `SmartReport` appartenant au client authentifié. En cas de succès, l'API renvoie le document `SmartReport` supprimé dans `{ "data": ... }`.

Si l'ID du rapport est manquant ou appartient à un autre client, le point de terminaison renvoie `404 Not Found` (`{ "message": "not_found", "code": "NotFound" }`). La suppression d'un rapport retire le document `SmartReport` sans supprimer les données de vérification sous-jacentes du `SmartBatch`.

### Remarques

- Les appels suivants à `GET /v2/smart-reports/{id}` renvoient `{ "data": null }`, tandis que `PUT`, `DELETE`, `/generate`, `/download`, `/html` et `/send-email` renvoient `404` (`not_found`).
- La suppression d'un `SmartReport` n'émet aucun webhook de livraison ou de génération ; consultez [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks) et [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents) pour les détails d'automatisation du cycle de vie.

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Lister les Smart Reports](/verifik-fr/smart-reports/list-smart-reports)
- [Créer un Smart Report](/verifik-fr/smart-reports/create-a-smart-report)

Référence Markdown en texte brut

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-reports/{id}
```

- Paramètres de chemin : `id`
