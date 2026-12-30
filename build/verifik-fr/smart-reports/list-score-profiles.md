# Lister les profils de score

> Listez les profils de score de vérification disponibles pour les modèles et aperçus Smart Report.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/list-score-profiles/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/score-profiles`

Le proxy Smart-Agent (https://ai.verifik.co) expose les mêmes chemins /v2/... et exige votre propre en-tête Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "id": "cabify_driver",
      "name": "Cabify Driver"
    },
    {
      "id": "kyc",
      "name": "KYC"
    },
    {
      "id": "kyb",
      "name": "KYB"
    },
    {
      "id": "fleet",
      "name": "Fleet"
    },
    {
      "id": "vehicle_purchase",
      "name": "Vehicle Purchase"
    },
    {
      "id": "identity_lookup",
      "name": "Identity Lookup"
    },
    {
      "id": "background_check",
      "name": "Background Check"
    },
    {
      "id": "lending",
      "name": "Lending"
    },
    {
      "id": "healthcare_professional",
      "name": "Healthcare Professional"
    },
    {
      "id": "biometrics",
      "name": "Biometrics"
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

Listez tous les profils de score de vérification pris en charge qui peuvent être associés à un modèle Smart Report (`reportTheme.scoreProfile`) ou passés à [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html) (`scoreProfile`).

Dans les interfaces de configuration headless et les workflows d'agents IA, interrogez ce point de terminaison avant d'activer le calcul de score afin que votre application valide dynamiquement les identifiants `scoreProfile` et évite les erreurs `409` (`unknown_score_profile`) lors de l'aperçu HTML ou du rendu de rapport. Les profils disponibles couvrent les workflows conducteur, identité, entreprise, flotte, véhicule, crédit, santé et biométrie :

- `cabify_driver`
- `kyc`
- `kyb`
- `fleet`
- `vehicle_purchase`
- `identity_lookup`
- `background_check`
- `lending`
- `healthcare_professional`
- `biometrics`

### Remarques

- Utilisez la valeur `id` renvoyée dans `reportTheme.scoreProfile` lors de la création ou de la mise à jour d'un modèle, ou en tant que `scoreProfile` sur [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html).
- Envoyer un `scoreProfile` non reconnu à `POST /v2/smart-report-templates/preview-html` renvoie `409` (`unknown_score_profile`).

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html)
- [Lister les thèmes de démarrage](/verifik-fr/smart-reports/list-theme-starters)
- [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template)

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/score-profiles
```
