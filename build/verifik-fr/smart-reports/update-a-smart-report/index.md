# Mettre à jour un Smart Report

> Mettez à jour les champs d'un enregistrement SmartReport existant, notamment le nom, le statut, les instantanés, les métadonnées, le résumé de score ou les paramètres webhook.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/update-a-smart-report/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-reports/{id}`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-reports/{id} en utilisant votre propre en-tête par client Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId du SmartReport à mettre à jour. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nom d'affichage du rapport. Example: `Background Check - Applicant 42 (Reviewed)`. |
| `status` | `string` | No | — | Statut du rapport : "draft", "generating", "generated", "sent" ou "failed". |
| `pdfUrl` | `string` | No | — | URL enregistrée de l'artefact PDF généré. |
| `pdfSize` | `number` | No | — | Taille du PDF généré en octets. |
| `htmlSnapshot` | `string` | No | — | Instantané HTML enregistré du rapport généré. |
| `pageCount` | `number` | No | — | Nombre de pages du PDF généré. |
| `pdfEngine` | `string` | No | — | Moteur de rendu : "pdfkit" ou "puppeteer". |
| `generatedAt` | `string` | No | — | Horodatage ISO 8601 de génération du rapport. |
| `generationDurationMs` | `number` | No | — | Durée de génération du PDF en millisecondes. |
| `dataSnapshot` | `object` | No | — | Instantané des données de ligne ou d'entrée utilisées pour le rapport. |
| `externalRefId` | `string` | No | — | Identifiant de corrélation de l'appelant. Example: `applicant-42-v2`. |
| `webhookUrl` | `string` | No | — | URL de surcharge webhook http ou https spécifique au rapport. Example: `https://webhooks.example.com/verifik`. |
| `rowIndex` | `number` | No | — | Index de ligne basé sur zéro associé à ce rapport. |
| `createdByChannel` | `string` | No | — | Canal d'origine : "portal", "api", "mcp", "x402" ou "webhook". |
| `verificationScoreSummary` | `object` | No | — | Métadonnées récapitulatives issues du calcul de score de vérification. |
| `error` | `object ou string` | No | — | Payload ou message d'erreur enregistré pour les états d'échec. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Background Check - Applicant 42 (Reviewed)",
  "externalRefId": "applicant-42-v2",
  "webhookUrl": "https://webhooks.example.com/verifik"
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
    "name": "Background Check - Applicant 42 (Reviewed)",
    "status": "generated",
    "externalRefId": "applicant-42-v2",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "rowIndex": 0,
    "createdByChannel": "api",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:05:00.000Z"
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
  "message": "\"status\" must be one of [draft, generating, generated, sent, failed]",
  "code": "MissingParameter"
}
```

Mettez à jour un `SmartReport` existant appartenant au client authentifié. Envoyez uniquement les champs que vous souhaitez modifier ; les champs omis dans la requête restent inchangés.

Si l'ID du rapport n'existe pas ou appartient à un autre client, le point de terminaison renvoie `404 Not Found` (`{ "message": "not_found", "code": "NotFound" }`).

### Intégration Webhooks et MCP

- La mise à jour de `webhookUrl` ou `externalRefId` actualise l'URL de callback cible et l'identifiant de corrélation utilisés par les appels ultérieurs à [Générer le PDF d'un Smart Report](/verifik-fr/smart-reports/generate-smart-report-pdf) et [Envoyer un Smart Report par e-mail](/verifik-fr/smart-reports/send-smart-report-email). Consultez [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks).
- Pour inspecter l'enregistrement mis à jour ou exécuter des opérations de rapport headless via un agent IA, consultez [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents).

### Remarques

- La mise à jour d'un `SmartReport` modifie uniquement les champs enregistrés sur le rapport ; elle ne régénère pas automatiquement de PDF et n'envoie pas d'e-mails. Appelez [Générer le PDF d'un Smart Report](/verifik-fr/smart-reports/generate-smart-report-pdf) ou [Envoyer un Smart Report par e-mail](/verifik-fr/smart-reports/send-smart-report-email) lorsque vous souhaitez effectuer un nouveau rendu ou une livraison.

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Récupérer un Smart Report](/verifik-fr/smart-reports/retrieve-a-smart-report)
- [Supprimer un Smart Report](/verifik-fr/smart-reports/delete-a-smart-report)

Référence Markdown en texte brut

### Endpoint

```
PUT https://api.verifik.co/v2/smart-reports/{id}
```

- Paramètres de chemin : `id`
- Paramètres du corps : `name`, `status`, `pdfUrl`, `pdfSize`, `htmlSnapshot`, `pageCount`, `pdfEngine`, `generatedAt`, `generationDurationMs`, `dataSnapshot`, `externalRefId`, `webhookUrl`, `rowIndex`, `createdByChannel`, `verificationScoreSummary`, `error`
