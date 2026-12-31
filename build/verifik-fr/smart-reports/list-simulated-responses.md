# Lister les réponses simulées

> Listez les points de terminaison du catalogue disposant de réponses simulées en sandbox prêtes pour la conception de modèles Smart Report.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/list-simulated-responses/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/simulated-responses`

Le proxy Smart-Agent (https://ai.verifik.co) expose les mêmes chemins /v2/... et exige votre propre en-tête Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | `string` | No | — | Filtrer les points de terminaison simulés par pays. Example: `Colombia`. |
| `q` | `string` | No | — | Chaîne de recherche pour filtrer les points de terminaison par nom, code ou métadonnées. Example: `cedula`. |

### Example Query

```json
{
  "country": "Colombia",
  "q": "cedula"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "source": "sandbox-endpoint-inventory",
    "total": 1,
    "endpoints": [
      {
        "code": "co_cedula",
        "name": "Colombia National ID Verification",
        "country": "Colombia",
        "category": "citizen",
        "method": "GET",
        "url": "https://api.verifik.co/v2/co/cedula",
        "inputs": [
          "documentType",
          "documentNumber"
        ],
        "hasExample": true
      }
    ]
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

Listez les points de terminaison du catalogue Verifik disposant de réponses simulées préconstruites en sandbox dans l'inventaire de conception de modèles. Filtrez par `country` ou par requête de recherche (`q`) afin de découvrir les identifiants `code` des points de terminaison et les `inputs` attendus.

Dans les générateurs de rapports headless et les pipelines d'agents IA, utilisez ce point de terminaison de découverte du catalogue pour sélectionner des jeux de données fictifs réalistes sans exécuter de requêtes réelles facturables ni manipuler de données personnelles (PII) de production. Transmettez n'importe quel `code` renvoyé à [Récupérer une réponse simulée](/verifik-fr/smart-reports/retrieve-simulated-response) afin d'obtenir des payloads d'exemple pour [Introspecter des données d'exemple](/verifik-fr/smart-reports/introspect-sample-data), [Générer la mise en page d'un modèle](/verifik-fr/smart-reports/generate-template-layout) ou [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html).

### Remarques

- L'interrogation des réponses simulées n'exécute aucune consultation réelle du catalogue et ne consomme pas de crédits.
- Utilisez le `code` de chaque élément avec [Récupérer une réponse simulée](/verifik-fr/smart-reports/retrieve-simulated-response) pour récupérer les payloads complets `dataSample` et `emptySample`.

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Récupérer une réponse simulée](/verifik-fr/smart-reports/retrieve-simulated-response)
- [Introspecter des données d'exemple](/verifik-fr/smart-reports/introspect-sample-data)
- [Générer la mise en page d'un modèle](/verifik-fr/smart-reports/generate-template-layout)

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses
```

- Paramètres de requête : `country`, `q`
