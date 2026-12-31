# Mettre à jour un modèle de rapport

> Mettez à jour les métadonnées, les sections, la configuration de thème ou les paramètres PDF d'un modèle Smart Report personnalisé.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/update-a-report-template/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-report-templates/{id}`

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
| `name` | `string` | No | — | Nom d'affichage mis à jour du modèle. Maximum 150 caractères. Example: `Colombia Driver Onboarding Report v2`. |
| `description` | `string` | No | — | Description mise à jour du modèle. Maximum 500 caractères. |
| `batchConfiguration` | `string` | No | — | ObjectId d'une configuration SmartBatch associée. |
| `country` | `string` | No | — | Identifiant ou libellé du pays. Maximum 60 caractères. |
| `category` | `string` | No | — | Domaine de vérification : "citizen", "company" ou "vehicle". |
| `isActive` | `boolean` | No | — | Activer ou désactiver le modèle. Example: `true`. |
| `logo` | `string` | No | — | URL du logo de marque ou URI de données base64. |
| `primaryColor` | `string` | No | — | Couleur hexadécimale d'accentuation principale. Example: `#0F766E`. |
| `identityColor` | `string` | No | — | Couleur hexadécimale d'accentuation secondaire/d'identité. |
| `pageBackgroundColor` | `string` | No | — | Couleur hexadécimale d'arrière-plan de page. |
| `header` | `object` | No | — | Configuration personnalisée de mise en page et de contenu de l'en-tête. |
| `footer` | `object` | No | — | Configuration personnalisée de mise en page et de contenu du pied de page. |
| `legend` | `string` | No | — | Texte de légende en pied de page ou mention de conformité. Maximum 2000 caractères. |
| `legendPosition` | `string` | No | — | Alignement de la légende : "left", "center" ou "right". |
| `termsAndConditions` | `string` | No | — | Texte des conditions générales légales. Maximum 4000 caractères. |
| `termsPosition` | `string` | No | — | Alignement des conditions : "left", "center" ou "right". |
| `sections` | `object[]` | No | — | Tableau d'objets ReportSection (id, type, order, dataPath, label, staticContent, columns, columnsPerRow, keyOverrides, valueRules, chartKind, style, condition, frame, etc.). |
| `pageSize` | `string` | No | — | Format de papier PDF : "A4", "Letter" ou "Legal". |
| `layoutVersion` | `integer` | No | — | Version du moteur de mise en page : 1 ou 2. |
| `orientation` | `string` | No | — | Orientation de la page : "portrait" ou "landscape". |
| `margins` | `object` | No | — | Objet de marges { "top": 40, "right": 40, "bottom": 40, "left": 40 }. |
| `pdfEngine` | `string` | No | — | Moteur de rendu PDF : "puppeteer" ou "pdfkit". |
| `showPageNumbers` | `boolean` | No | — | Afficher les numéros de page sur les PDF générés. |
| `pageNumberPosition` | `string` | No | — | Position du numéro de page : "top-left", "top-center", "top-right", "bottom-left", "bottom-center" ou "bottom-right". |
| `pageNumberDivider` | `boolean / string` | No | — | Configuration du séparateur de numéro de page. |
| `watermark` | `object` | No | — | Paramètres du calque de filigrane. |
| `security` | `object` | No | — | Paramètres de protection PDF { "enabled": true, "password": "..." }. Passer "******" ou omettre password conserve le mot de passe chiffré existant. |
| `signature` | `object` | No | — | Configuration du bloc de signature. |
| `logoSettings` | `object` | No | — | Configuration de la taille et du placement du logo. |
| `sheetImages` | `object[]` | No | — | Ressources d'images intégrées au modèle. Maximum 12 éléments. |
| `customFonts` | `object[]` | No | — | Déclarations de polices personnalisées (Google Fonts, URL externe ou fichier téléversé). Maximum 6 éléments. |
| `headerLogos` | `object[]` | No | — | Logos supplémentaires affichés dans l'en-tête. Maximum 16 éléments. |
| `bodyTopPadding` | `number` | No | — | Espacement supérieur appliqué au corps du document, de 0 à 600. |
| `sampleData` | `object` | No | — | Payload de vérification d'exemple stocké avec le modèle pour les aperçus et téléchargements d'exemples. |
| `endpointDesign` | `object` | No | — | Métadonnées de présentation spécifiques au point de terminaison. |
| `reportTheme` | `string / object` | No | — | ID de préréglage de thème ("premium_dark", "light_cards", "editorial", "dashboard") ou objet (id, scoreScale, scoreEnabled, scoreProfile, locale, density, eyebrow, coverTitle, headlines, legalNote, showVerifiedBadge, showWeights, showDeductions, showFields, showHowItWorks, blocks, tokens). |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Colombia Driver Onboarding Report v2",
  "primaryColor": "#0F766E",
  "isActive": true,
  "security": {
    "enabled": true,
    "password": "******"
  },
  "reportTheme": {
    "id": "light_cards",
    "scoreEnabled": true,
    "scoreProfile": "cabify_driver",
    "scoreScale": "percent",
    "density": "compact"
  }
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
    "primaryColor": "#0F766E",
    "isActive": true,
    "security": {
      "enabled": true
    },
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent",
      "density": "compact"
    },
    "updatedAt": "2026-09-10T04:10:00.000Z"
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
  "message": "\"pageSize\" must be one of [A4, Letter, Legal]",
  "code": "MissingParameter"
}
```

Mettez à jour un modèle Smart Report personnalisé appartenant à votre compte client. Envoyez n'importe quel sous-ensemble de métadonnées modifiables, de `sections` de mise en page, de `reportTheme`, de `sampleData` ou d'options de rendu PDF ; les champs omis du payload conservent leurs valeurs existantes.

Dans les pipelines headless et IA, utilisez ce point de terminaison pour itérer sur les mises en page générées par [Générer la mise en page d'un modèle](/verifik-fr/smart-reports/generate-template-layout), actualiser les ressources de marque (`logo`, `primaryColor`, `customFonts`), mettre à jour les liaisons `SmartBatch` ou basculer `isActive`. Les modèles intégrés `"System"` sont en lecture seule et renvoient `403` (`system_template_readonly`) s'ils sont ciblés.

### Remarques

- Passer `security.password: "******"` ou omettre `security.password` conserve le mot de passe chiffré existant du modèle au lieu de l'écraser.
- Les modèles intégrés `"System"` ne peuvent pas être mis à jour (`403` `system_template_readonly`). Créez une copie personnalisée via [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template) lorsque vous personnalisez un modèle de démarrage système.
- Enregistrez les assistants d'aperçu (`scoreScale`, `themeTokens`, `scoreSettings`) sous `reportTheme` (`scoreScale`, `tokens`, `scoreEnabled`/`scoreProfile`) lors de la sauvegarde des modifications.

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Récupérer un modèle de rapport](/verifik-fr/smart-reports/retrieve-a-report-template)
- [Générer la mise en page d'un modèle](/verifik-fr/smart-reports/generate-template-layout)
- [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html)
- [Supprimer un modèle de rapport](/verifik-fr/smart-reports/delete-a-report-template)

Référence Markdown en texte brut

### Endpoint

```
PUT https://api.verifik.co/v2/smart-report-templates/{id}
```

- Paramètres de chemin : `id`
- Body params: `name`, `description`, `batchConfiguration`, `country`, `category`, `isActive`, `logo`, `primaryColor`, `identityColor`, `pageBackgroundColor`, `header`, `footer`, `legend`, `legendPosition`, `termsAndConditions`, `termsPosition`, `sections`, `pageSize`, `layoutVersion`, `orientation`, `margins`, `pdfEngine`, `showPageNumbers`, `pageNumberPosition`, `pageNumberDivider`, `watermark`, `security`, `signature`, `logoSettings`, `sheetImages`, `customFonts`, `headerLogos`, `bodyTopPadding`, `sampleData`, `endpointDesign`, `reportTheme`
