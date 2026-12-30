# Envoyer un exemple de modèle

> Générez un exemple de PDF Smart Report et envoyez-le par e-mail à un ou plusieurs destinataires pour validation par les parties prenantes.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/send-template-sample/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/{id}/send-sample`

Le proxy Smart-Agent (https://ai.verifik.co) expose les mêmes chemins /v2/... et exige votre propre en-tête Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId du modèle Smart Report. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `recipients` | `string[]` | Yes | — | Tableau d'adresses e-mail de destinataires valides (minimum 1). |
| `sampleData` | `object` | Yes | — | Payload d'exemple contenant inputData, results, batchName et rowIndex. |
| `subject` | `string` | No | — | Objet d'e-mail personnalisé. Vaut ` Sample Report: <name> par défaut à partir du name` du modèle. Example: `Sample Report: Colombia Driver Onboarding`. |
| `language` | `string` | No | `.` | Langue du texte de l'e-mail : "en" ou "es". Vaut "es" par défaut. |
| `printHtml` | `string` | No | — | Document HTML pré-rendu facultatif à convertir en PDF au lieu d'effectuer le rendu depuis les sections du modèle. |
| `pdfBase64` | `string` | No | — | Pièce jointe PDF encodée en base64 facultative à envoyer directement sans génération PDF côté serveur. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "recipients": [
    "compliance@acme.example"
  ],
  "subject": "Sample Report: Colombia Driver Onboarding",
  "language": "en",
  "sampleData": {
    "batchName": "Driver Onboarding Sample",
    "rowIndex": 0,
    "inputData": {
      "documentType": "CC",
      "documentNumber": "1020304050"
    },
    "results": {
      "identity": {
        "fullName": "Mateo Rojas",
        "status": "active"
      }
    }
  }
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "message": "Sample email sent successfully",
  "recipients": [
    "compliance@acme.example"
  ],
  "messageId": "<a1b2c3d4-5678-90ef-1234-567890abcdef@verifik.co>",
  "delivery": {
    "sentAt": "2026-09-10T04:15:22.000Z",
    "recipients": [
      "compliance@acme.example"
    ],
    "subject": "Sample Report: Colombia Driver Onboarding",
    "status": "sent",
    "messageId": "<a1b2c3d4-5678-90ef-1234-567890abcdef@verifik.co>",
    "errorMessage": null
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

#### 404

```json
{
  "message": "Template not found",
  "code": "template_not_found"
}
```

#### 409

```json
{
  "message": "\"recipients\" must contain at least 1 items",
  "code": "MissingParameter"
}
```

Effectuez le rendu d'un modèle Smart Report enregistré (`{id}`) avec `sampleData` et envoyez le PDF obtenu directement par e-mail à un ou plusieurs `recipients`. Fournissez éventuellement `printHtml` pour contourner la génération HTML ou `pdfBase64` pour joindre un tampon PDF pré-rendu.

Dans les pipelines CI/CD headless, les workflows d'approbation de modèles et les automatisations d'agents IA, utilisez ce point de terminaison pour distribuer des aperçus de rapports mis en forme aux responsables conformité ou parties prenantes produit sans déployer votre propre infrastructure d'envoi d'e-mails. Les corps de requête JSON jusqu'à `64MB` sont acceptés pour intégrer des polices personnalisées, des logos, du HTML pré-rendu ou des PDF en base64.

### Remarques

- Contrairement aux autres points de terminaison de modèles qui encapsulent les payloads dans `{ "data": ... }`, `send-sample` renvoie directement au niveau racine les champs `success`, `message`, `recipients`, `messageId` et `delivery`.
- Si `language` est omis, l'e-mail utilise `"es"` par défaut. Passez `"en"` pour des notifications en anglais destinées aux parties prenantes.
- Pour enregistrer le PDF généré localement au lieu de l'envoyer par e-mail, utilisez [Télécharger un exemple de modèle](/verifik-fr/smart-reports/download-template-sample).

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Télécharger un exemple de modèle](/verifik-fr/smart-reports/download-template-sample)
- [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html)
- [Récupérer un modèle de rapport](/verifik-fr/smart-reports/retrieve-a-report-template)

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/{id}/send-sample
```

- Paramètres de chemin : `id`
- Paramètres du corps : `recipients`, `sampleData`, `subject`, `language`, `printHtml`, `pdfBase64`
