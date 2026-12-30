# Créer un Smart Report

> Créez un brouillon de SmartReport lié à un modèle et à un SmartBatch existants avant la génération PDF ou l'envoi par e-mail.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/create-a-smart-report/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-reports`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-reports en utilisant votre propre en-tête par client Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `template` | `string` | Yes | — | ObjectId du modèle selon lequel effectuer le rendu de ce rapport. Example: `6801a2b3c4d5e6f7a8b9c0d2`. |
| `smartBatch` | `string` | Yes | — | ObjectId du SmartBatch fournissant les résultats des lignes de vérification. Example: `6801a2b3c4d5e6f7a8b9c0d3`. |
| `name` | `string` | No | — | Nom d'affichage du rapport. Max 150 caractères. Example: `Applicant 42 Draft Report`. |
| `externalRefId` | `string` | No | — | Identifiant de corrélation de l'appelant. Max 200 caractères. Example: `applicant-42`. |
| `webhookUrl` | `string` | No | — | URL de surcharge webhook http ou https spécifique au rapport. Max 2048 caractères. Example: `https://webhooks.example.com/verifik`. |
| `rowIndex` | `integer` | No | — | Index de ligne basé sur zéro (>= 0) provenant du SmartBatch lié. |
| `createdByChannel` | `string` | No | — | Canal d'origine : "portal", "api", "mcp", "x402" ou "webhook". Défaut "portal". |

### Example Request Body

```json
{
  "template": "6801a2b3c4d5e6f7a8b9c0d2",
  "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
  "name": "Applicant 42 Draft Report",
  "externalRefId": "applicant-42",
  "webhookUrl": "https://webhooks.example.com/verifik",
  "rowIndex": 0,
  "createdByChannel": "api"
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
    "name": "Applicant 42 Draft Report",
    "status": "draft",
    "externalRefId": "applicant-42",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "rowIndex": 0,
    "createdByChannel": "api",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:00.000Z"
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

#### 409

```json
{
  "message": "\"template\" is required",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

Créez un enregistrement brouillon `SmartReport` (`status: "draft"`) lié à un `template` et à un `smartBatch` existants. Utilisez ce point de terminaison lorsque vous disposez déjà d'un `SmartBatch` terminé ou en cours et que vous souhaitez gérer la création du rapport, la génération PDF, la récupération HTML et l'envoi par e-mail en étapes distinctes.

La création d'un enregistrement brouillon renvoie HTTP **`200 OK`** avec le nouveau `SmartReport` dans `{ data }`. Elle n'exécute pas d'étapes de vérification et ne génère pas de PDF par elle-même — enchaînez avec [Générer le PDF d'un Smart Report](/verifik-fr/smart-reports/generate-smart-report-pdf) ou [Envoyer un Smart Report par e-mail](/verifik-fr/smart-reports/send-smart-report-email). Si vous souhaitez exécuter les étapes de vérification et produire un rapport en une seule requête, utilisez [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report).

#### Workflow étape par étape vs exécution headless

- Utilisez `POST /v2/smart-reports` lorsque votre workflow a déjà exécuté un `SmartBatch` (par exemple via l'interface SmartBatch ou l'API file) et que vous souhaitez d'abord créer un brouillon `SmartReport` (`status: "draft"`), prévisualiser le HTML avec [Récupérer le HTML d'un Smart Report](/verifik-fr/smart-reports/retrieve-smart-report-html), générer le PDF avec [Générer le PDF d'un Smart Report](/verifik-fr/smart-reports/generate-smart-report-pdf) et l'envoyer avec [Envoyer un Smart Report par e-mail](/verifik-fr/smart-reports/send-smart-report-email).
- Notez que `createdByChannel` vaut `"portal"` par défaut sur cette route ; les intégrations API doivent donc définir `createdByChannel: "api"` pour suivre l'attribution du canal.

### Intégration Webhooks et MCP

- **Webhooks** : Enregistrer `webhookUrl` et `externalRefId` sur le brouillon `SmartReport` garantit que les appels ultérieurs de génération (`smart_batch_report_generated`, `smart_batch_report_generation_failed`) et d'envoi par e-mail (`smart_batch_report_sent`, `smart_batch_report_delivery_failed`) héritent de votre destination de callback et de votre identifiant de corrélation propres au rapport. Consultez [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks).
- **Intégration MCP** : Pour une exécution headless de rapport en un seul appel dans des agents IA, utilisez `smart_report_run`. Consultez [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents).

### Remarques

- Une création réussie renvoie HTTP `200` (et non `201`) avec `status: "draft"`.
- Conservez `data._id` pour les appels ultérieurs vers [Récupérer un Smart Report](/verifik-fr/smart-reports/retrieve-a-smart-report), [Générer le PDF d'un Smart Report](/verifik-fr/smart-reports/generate-smart-report-pdf), [Télécharger le PDF d'un Smart Report](/verifik-fr/smart-reports/download-smart-report-pdf), [Récupérer le HTML d'un Smart Report](/verifik-fr/smart-reports/retrieve-smart-report-html) et [Envoyer un Smart Report par e-mail](/verifik-fr/smart-reports/send-smart-report-email).

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Générer le PDF d'un Smart Report](/verifik-fr/smart-reports/generate-smart-report-pdf)

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/smart-reports
```

- Paramètres du corps : `template`, `smartBatch`, `name`, `externalRefId`, `webhookUrl`, `rowIndex`, `createdByChannel`
