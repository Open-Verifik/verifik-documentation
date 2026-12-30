# Lister les modèles de rapport

> Listez les modèles Smart Report disponibles sur votre compte client, y compris vos modèles personnalisés et les modèles système de démarrage intégrés.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/list-report-templates/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates`

Le proxy Smart-Agent (https://ai.verifik.co) expose les mêmes chemins /v2/... et exige votre propre en-tête Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | No | — | Filtrer les modèles liés à un ObjectId de configuration SmartBatch spécifique. |
| `type` | `string` | No | — | Filtrer par origine : "client" ou "System". Lorsqu'il est omis, renvoie vos modèles client ainsi que les modèles "System" intégrés. |
| `country` | `string` | No | — | Filtre par pays. Converti automatiquement en majuscules côté serveur (par exemple CO, MX ou COLOMBIA). |
| `category` | `string` | No | — | Filtre par catégorie de domaine : "citizen", "company" ou "vehicle". |
| `tier` | `string` | No | — | Filtre par niveau de modèle : "essential" ou "comprehensive". |
| `isActive` | `boolean` | No | — | Filtrer par état actif (true ou false). |
| `search` | `string` | No | — | Recherche par expression régulière insensible à la casse sur name et systemKey. Si search est envoyé sans type, la recherche porte sur vos modèles et sur les modèles "System". |
| `page` | `integer` | No | — | Numéro de page (indexé à 1). page et limit doivent tous deux être fournis ensemble pour activer la pagination dans ce module. |
| `limit` | `integer` | No | — | Taille de page. Doit être fourni conjointement avec page pour paginer les résultats. Example: `20`. |
| `sort` | `string` | No | — | Spécification de tri. Vaut type: 1, createdAt: -1 par défaut (tri par type de modèle puis du plus récent au plus ancien). |

### Example Query

```json
{
  "category": "citizen",
  "isActive": "true",
  "page": 1,
  "limit": 20
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "67c1f94b2d8a1c0012a4b301",
      "name": "Driver Background Report",
      "description": "Standard onboarding report for Colombia driver checks",
      "client": {
        "_id": "507f1f77bcf86cd799439013",
        "name": "Acme Mobility"
      },
      "batchConfiguration": {
        "_id": "67c1f8102d8a1c0012a4b210",
        "name": "Colombia Driver Onboarding"
      },
      "country": "CO",
      "category": "citizen",
      "isActive": true,
      "pageSize": "A4",
      "orientation": "portrait",
      "pdfEngine": "puppeteer",
      "primaryColor": "#4F46E5",
      "identityColor": "#000000",
      "pageBackgroundColor": "#ffffff",
      "reportTheme": "light_cards",
      "thumbnail": {
        "image": "data:image/png;base64,iVBORw0KGgo..."
      },
      "createdAt": "2026-09-10T03:32:00.000Z",
      "updatedAt": "2026-09-10T03:35:12.000Z"
    }
  ]
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 409

```json
{
  "message": "\"category\" must be one of [citizen, company, vehicle]",
  "code": "MissingParameter"
}
```

Listez les modèles Smart Report disponibles pour le client authentifié. Par défaut, ce point de terminaison renvoie à la fois vos modèles personnalisés appartenant au client et les modèles intégrés `"System"` de Verifik afin que vous puissiez découvrir les ID de modèles réutilisables (`_id`), inspecter les configurations de mise en page et de thème, et sélectionner un modèle avant de déclencher des exécutions `SmartBatch` ou des rendus d'exemple.

Dans les pipelines de vérification headless et les workflows d'agents IA, appelez ce point de terminaison en premier pour localiser un modèle existant lié à une `batchConfiguration`, filtrer les modèles intégrés `"System"` par `country`, `category` ou `tier`, ou vérifier si un modèle personnalisé est actif avant de le cloner ou de le mettre à jour. Le listage des modèles ne génère pas de PDF et ne consomme pas de crédits.

### Remarques

- `page` et `limit` doivent tous deux être fournis ensemble pour paginer les résultats. Envoyer un seul paramètre sans l'autre ne déclenche pas la pagination.
- Les modèles intégrés `"System"` renvoyés dans la liste sont en lecture seule. Tenter de les modifier ou de les supprimer renvoie `403` (`system_template_readonly`). Pour personnaliser un modèle de démarrage, transmettez sa mise en page à [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template).
- Utilisez [Lister les thèmes de démarrage](/verifik-fr/smart-reports/list-theme-starters) lorsque vous souhaitez obtenir des modèles de démarrage épurés regroupés par `reportTheme`.

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template)
- [Récupérer un modèle de rapport](/verifik-fr/smart-reports/retrieve-a-report-template)
- [Lister les thèmes de démarrage](/verifik-fr/smart-reports/list-theme-starters)

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates
```

- Paramètres de requête : `batchConfiguration`, `type`, `country`, `category`, `tier`, `isActive`, `search`, `page`, `limit`, `sort`
