# Télécharger le PDF d'un Smart Report

> Téléchargez le flux PDF binaire rendu pour une ligne d'un SmartReport.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/download-smart-report-pdf/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports/{id}/download`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-reports/{id}/download en utilisant votre propre en-tête par client Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/pdf` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId du SmartReport. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rowIndex` | `number` | No | — | Index de ligne basé sur zéro à télécharger. Se rabat sur dataSnapshot.rowIndex, puis 0. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "rowIndex": 0
}
```

### Sample Responses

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
  "message": "template_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "row_not_found",
  "code": "row_not_found"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

Téléchargez le fichier PDF rendu pour un `SmartReport` sous forme de flux binaire (`Content-Type: application/pdf`). Utilisez ce point de terminaison dès que votre backend, portail ou intégration a besoin des octets PDF bruts plutôt que de l'enveloppe JSON en base64 renvoyée par [Générer le PDF d'un Smart Report](/verifik-fr/smart-reports/generate-smart-report-pdf).

Le paramètre de requête facultatif `rowIndex` sélectionne la ligne du `SmartBatch` lié à générer ou télécharger. Si `rowIndex` est omis, le point de terminaison se rabat sur `dataSnapshot.rowIndex` du `SmartReport`, puis sur `0`.

#### Codes d'erreur

| Statut | Code / Type d'erreur | Cause |
| ------ | -------------------- | ----- |
| `401` | `Unauthorized` | JWT manquant ou invalide. |
| `403` | `Forbidden` | Exécution partagée x402 tentée ; utilisez votre propre JWT par client. |
| `404` | `not_found` | L'ID du rapport n'existe pas ou appartient à un autre client. |
| `404` | `template_not_found` | Le modèle lié est introuvable. |
| `409` | `MissingParameter` | La validation Joi a échoué sur les paramètres de requête ou de chemin. |
| `409` | `row_not_found` | Le `rowIndex` résolu n'existe pas dans le lot. |
| `422` | `UnprocessableEntity` | Erreur de validation Mongoose. |

### Intégration Webhooks et MCP

- **Webhooks** : Le chemin `downloadUrl` (`/v2/smart-reports/{id}/download`) est renvoyé par [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report), [Récupérer un Smart Report](/verifik-fr/smart-reports/retrieve-a-smart-report) et [Générer le PDF d'un Smart Report](/verifik-fr/smart-reports/generate-smart-report-pdf), ainsi que dans les notifications de cycle de vie documentées dans [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks).
- **Équivalent MCP** : Les agents IA peuvent récupérer les téléchargements PDF de rapports à l'aide de l'outil MCP `smart_report_download_pdf`. Consultez [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents).

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Générer le PDF d'un Smart Report](/verifik-fr/smart-reports/generate-smart-report-pdf)
- [Récupérer le HTML d'un Smart Report](/verifik-fr/smart-reports/retrieve-smart-report-html)

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}/download
```

- Paramètres de chemin : `id`
- Paramètres de requête : `rowIndex`
