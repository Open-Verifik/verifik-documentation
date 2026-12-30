# Télécharger un exemple de modèle

> Générer un fichier PDF binaire téléchargeable à partir d'un modèle Smart Report avec des données d'exemple ou du HTML personnalisé
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/download-template-sample/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/{id}/download-sample`

Le proxy Smart-Agent (https://ai.verifik.co) expose les mêmes chemins /v2/... et requiert votre propre en-tête Authorization: Bearer .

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
| `sampleData` | `object` | No | `en` | Données d'exemple (inputData, results, batchName, rowIndex). Utilise template.sampleData par défaut en cas d'omission. |
| `printHtml` | `string` | No | — | Chaîne HTML pré-rendue facultative à convertir directement en PDF. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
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
  "message": "\"sampleData\" must be an object",
  "code": "MissingParameter"
}
```

Générez un fichier PDF binaire à partir d'un modèle Smart Report enregistré (`{id}`) et diffusez-le directement dans la réponse HTTP (`Content-Type: application/pdf`). Vous pouvez fournir `sampleData` dans le corps de la requête, l'omettre pour utiliser le `sampleData` enregistré sur le modèle, ou transmettre du `printHtml` pré-rendu.

Dans les pipelines headless et les suites de vérification CI, utilisez ce point de terminaison après avoir itéré avec [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html) pour inspecter la vraie pagination Chromium ou PDFKit, les polices personnalisées, les filigranes, les en-têtes/pieds de page et les marges sur disque avant de passer le modèle en production sur des exécutions `SmartBatch`. Les corps de requête JSON sont pris en charge jusqu'à `64MB`.

### Remarques

- N'appelez pas `res.json()` sur une réponse `200` de ce point de terminaison ; lisez la réponse comme un tampon binaire (`arraybuffer` / `bytes` / `io.Copy`) et enregistrez-la sur disque ou dans un stockage objet.
- Si vous omettez `sampleData` et `printHtml` (par exemple en envoyant `{}`), le point de terminaison utilise le `sampleData` enregistré sur le modèle lui-même.
- Pour des vérifications rapides et itératives de mise en page sans génération complète du PDF, utilisez [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html).

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Envoyer un exemple de modèle](/verifik-fr/smart-reports/send-template-sample)
- [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html)
- [Récupérer un modèle de rapport](/verifik-fr/smart-reports/retrieve-a-report-template)

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/{id}/download-sample
```

- Paramètres de chemin : `id`
- Paramètres du corps : `sampleData`, `printHtml`
