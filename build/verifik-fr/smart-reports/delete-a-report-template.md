# Supprimer un modèle de rapport

> Supprimez un modèle Smart Report personnalisé appartenant à votre compte client.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/delete-a-report-template/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-report-templates/{id}`

Le proxy Smart-Agent (https://ai.verifik.co) expose les mêmes chemins /v2/... et exige votre propre en-tête Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId du modèle Smart Report. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report v2",
    "country": "CO",
    "category": "citizen",
    "isActive": true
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
  "message": "system_template_readonly",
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

Supprimez un modèle Smart Report personnalisé appartenant au client authentifié. Le document du modèle supprimé est renvoyé dans `{ "data": ... }`.

Dans les workflows headless et les pipelines de tests automatisés, utilisez ce point de terminaison pour nettoyer des modèles temporaires ou retirer des conceptions de rapports obsolètes. Les modèles intégrés `"System"` ne peuvent pas être supprimés et renvoient `403` (`system_template_readonly`). La suppression d'un modèle ne consomme pas de crédits et ne supprime pas les rapports `SmartBatch` générés précédemment.

### Remarques

- Les modèles intégrés `"System"` ne peuvent pas être supprimés (`403` `system_template_readonly`).
- Une fois supprimé, les requêtes `GET`, `PUT` ou `DELETE` suivantes ciblant le même `{id}` renvoient `{ "data": null }` (pour `GET`) ou `404` `not_found` (pour `PUT`/`DELETE`).

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Lister les modèles de rapport](/verifik-fr/smart-reports/list-report-templates)
- [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template)
- [Récupérer un modèle de rapport](/verifik-fr/smart-reports/retrieve-a-report-template)

Référence Markdown en texte brut

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-report-templates/{id}
```

- Paramètres de chemin : `id`
