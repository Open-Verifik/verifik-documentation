# Lister les préréglages de rapport

> Lister les préréglages système Smart Report disponibles avec la disponibilité du compte, les étapes du workflow et les schémas d'entrée résolus
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/list-report-presets/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batch-presets`

Également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-batch-presets avec votre propre en-tête par client Authorization: Bearer . L'exécution partagée x402 est bloquée sur cette route avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | `string` | No | — | Filtre par code pays. Nettoyé des espaces et converti en majuscules par le serveur (par exemple, CO). |
| `category` | `string` | No | — | Filtre par catégorie de préréglage. Valeurs autorisées : citizen, company ou vehicle. |
| `tier` | `string` | No | — | Filtre par niveau de profondeur du préréglage. Valeurs autorisées : essential ou comprehensive. |
| `search` | `string` | No | — | Correspondance par expression régulière insensible à la casse sur name, description et systemKey. |
| `text` | `string` | No | — | Alias de search. |

### Example Query

```json
{
  "country": "CO",
  "category": "citizen",
  "tier": "essential"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "templateId": "67d1b2c3e4f5a60718293a01",
      "systemKey": "co.citizen.essential",
      "name": "Colombia Citizen Essential",
      "description": "Core Colombian identity and registry verification for citizens.",
      "country": "CO",
      "category": "citizen",
      "tier": "essential",
      "stepCount": 2,
      "available": true,
      "presetSteps": [
        {
          "sequence": 1,
          "appFeatureCode": "co-cedula",
          "queryMode": "byDocument",
          "featureName": "Colombian Cédula Validation"
        },
        {
          "sequence": 2,
          "appFeatureCode": "co-procuraduria",
          "queryMode": "byDocument",
          "featureName": "Colombian Procuraduría Check"
        }
      ],
      "inputSchema": {
        "stepCount": 2,
        "estimatedCreditsPerRow": 0.15,
        "requiredFields": [
          {
            "field": "documentType",
            "apiField": "documentType",
            "type": "string",
            "required": true,
            "enum": [
              "CC",
              "CE"
            ]
          },
          {
            "field": "documentNumber",
            "apiField": "documentNumber",
            "type": "string",
            "required": true
          }
        ],
        "optionalFields": [],
        "jsonSchema": {
          "type": "object",
          "properties": {
            "documentType": {
              "type": "string",
              "enum": [
                "CC",
                "CE"
              ]
            },
            "documentNumber": {
              "type": "string"
            }
          },
          "required": [
            "documentType",
            "documentNumber"
          ]
        },
        "exampleInput": {
          "documentType": "CC",
          "documentNumber": "123456789"
        }
      }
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

#### 403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

Listez les préréglages système Smart Report disponibles pour votre compte. Chaque préréglage inclut sa clé `systemKey`, ses métadonnées (`country`, `category`, `tier`), la disponibilité pour le compte (`available`), les étapes ordonnées `presetSteps`, ainsi qu'un `inputSchema` résolu avec `exampleInput` prêt pour l'exécution headless ou par des agents IA.

L'`inputSchema` résolu exclut automatiquement les paramètres d'exécution internes et les entrées d'étapes déjà fournies via les dépendances chaînées `visitaFlow`, ne conservant que les champs que votre appelant doit fournir. Le listage des préréglages est un appel de découverte en lecture seule et ne consomme pas de crédits. Ce point de terminaison est également exposé en tant qu'outil MCP `smart_report_list_presets`.

### Remarques

- `country` est nettoyé des espaces et converti en majuscules avant le filtrage (par exemple, `co` correspond à `CO`).
- `search` et `text` exécutent la même correspondance par expression régulière insensible à la casse sur `name`, `description` et `systemKey`.
- `inputSchema.estimatedCreditsPerRow` estime le coût en crédits par ligne sur l'ensemble des étapes activées du préréglage.
- Lorsque `available` vaut `true`, toutes les fonctionnalités de `presetSteps` sont actives pour l'environnement et prêtes à être clonées avec [Cloner un préréglage de rapport](/verifik-fr/smart-reports/clone-a-report-preset).
- Pour les intégrations d'agents IA, ce point de terminaison correspond à l'outil MCP `smart_report_list_presets`.

### Voir aussi

- [Cloner un préréglage de rapport](/verifik-fr/smart-reports/clone-a-report-preset)
- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/smart-batch-presets
```

- Paramètres de requête : `country`, `category`, `tier`, `search`, `text`
