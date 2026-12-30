# Créer un modèle de rapport

> Créez un modèle Smart Report personnalisé avec votre image de marque, vos sections de mise en page, la configuration du thème et les paramètres PDF.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/create-a-report-template/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates`

Le proxy Smart-Agent (https://ai.verifik.co) expose les mêmes chemins /v2/... et exige votre propre en-tête Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nom d'affichage du modèle. Maximum 150 caractères. Example: `Colombia Driver Onboarding Report`. |
| `description` | `string` | No | — | Description lisible du modèle. Maximum 500 caractères. Example: `Themed driver verification report for fleet onboarding`. |
| `batchConfiguration` | `string` | No | — | ObjectId d'une configuration SmartBatch associée. |
| `country` | `string` | No | — | Identifiant ou libellé du pays. Maximum 60 caractères. Example: `CO`. |
| `category` | `string` | No | — | Domaine de vérification : "citizen", "company" ou "vehicle". |
| `isActive` | `boolean` | No | `.` | Indique si le modèle est actif. Vaut true par défaut. |
| `logo` | `string` | No | — | URL du logo de marque ou URI de données base64. |
| `primaryColor` | `string` | No | `.` | Couleur hexadécimale d'accentuation principale. Vaut "#4F46E5" par défaut. |
| `identityColor` | `string` | No | `.` | Couleur hexadécimale d'accentuation secondaire/d'identité. Vaut "#000000" par défaut. Example: `#111827`. |
| `pageBackgroundColor` | `string` | No | `.` | Couleur hexadécimale d'arrière-plan de page. Vaut "#ffffff" par défaut. |
| `header` | `object` | No | — | Configuration personnalisée de mise en page et de contenu de l'en-tête. |
| `footer` | `object` | No | — | Configuration personnalisée de mise en page et de contenu du pied de page. |
| `legend` | `string` | No | — | Texte de légende en pied de page ou mention de conformité. Maximum 2000 caractères. |
| `legendPosition` | `string` | No | — | Alignement de la légende : "left", "center" ou "right". |
| `termsAndConditions` | `string` | No | — | Texte des conditions générales légales. Maximum 4000 caractères. |
| `termsPosition` | `string` | No | — | Alignement des conditions : "left", "center" ou "right". |
| `sections` | `object[]` | No | — | Tableau ordonné d'objets ReportSection définissant les blocs de contenu et liaisons de données (voir Propriétés de ReportSection). |
| `pageSize` | `string` | No | `.` | Format de papier PDF : "A4", "Letter" ou "Legal". Vaut "A4" par défaut. |
| `layoutVersion` | `integer` | No | — | Version du moteur de mise en page : 1 ou 2. |
| `orientation` | `string` | No | `.` | Orientation de la page : "portrait" ou "landscape". Vaut "portrait" par défaut. |
| `margins` | `object` | No | `sur` | Objet de marges { "top": 40, "right": 40, "bottom": 40, "left": 40 }. Vaut 40 par défaut sur les quatre côtés. |
| `pdfEngine` | `string` | No | `.` | Moteur de rendu PDF : "puppeteer" ou "pdfkit". Vaut "puppeteer" par défaut. |
| `showPageNumbers` | `boolean` | No | — | Afficher les numéros de page sur les PDF générés. Example: `true`. |
| `pageNumberPosition` | `string` | No | — | Position du numéro de page : "top-left", "top-center", "top-right", "bottom-left", "bottom-center" ou "bottom-right". |
| `pageNumberDivider` | `boolean / string` | No | — | Configuration du séparateur de numéro de page. |
| `watermark` | `object` | No | — | Paramètres du calque de filigrane. |
| `security` | `object` | No | — | Paramètres de chiffrement PDF { "enabled": true, "password": "..." }. |
| `signature` | `object` | No | — | Configuration du bloc de signature. |
| `logoSettings` | `object` | No | — | Configuration de la taille et du placement du logo. |
| `sheetImages` | `object[]` | No | — | Ressources d'images intégrées au modèle. Maximum 12 éléments. |
| `customFonts` | `object[]` | No | — | Déclarations de polices personnalisées (Google Fonts, URL externe ou fichier téléversé). Maximum 6 éléments. |
| `headerLogos` | `object[]` | No | — | Logos supplémentaires affichés dans l'en-tête. Maximum 16 éléments. |
| `bodyTopPadding` | `number` | No | — | Espacement supérieur appliqué au corps du document, de 0 à 600. |
| `sampleData` | `object` | No | — | Payload de vérification d'exemple (inputData, results, batchName, rowIndex) utilisé comme jeu de données de repli pour les aperçus et téléchargements d'exemples. |
| `endpointDesign` | `object` | No | — | Métadonnées de présentation spécifiques au point de terminaison. |
| `reportTheme` | `string / object` | No | — | ID de préréglage de thème ("premium_dark", "light_cards", "editorial", "dashboard") ou objet complet de configuration du thème (voir Configuration du thème). |

### Example Request Body

```json
{
  "name": "Colombia Driver Onboarding Report",
  "description": "Rapport thématique de vérification des conducteurs pour l'intégration à la flotte",
  "country": "CO",
  "category": "citizen",
  "isActive": true,
  "pageSize": "A4",
  "layoutVersion": 2,
  "orientation": "portrait",
  "margins": {
    "top": 40,
    "right": 40,
    "bottom": 40,
    "left": 40
  },
  "pdfEngine": "puppeteer",
  "primaryColor": "#4F46E5",
  "identityColor": "#111827",
  "pageBackgroundColor": "#ffffff",
  "showPageNumbers": true,
  "pageNumberPosition": "bottom-right",
  "reportTheme": {
    "id": "light_cards",
    "scoreEnabled": true,
    "scoreProfile": "cabify_driver",
    "scoreScale": "percent",
    "locale": "en",
    "showVerifiedBadge": true
  },
  "sections": [
    {
      "id": "sec-header",
      "type": "header",
      "order": 0,
      "label": "Rapport de vérification du conducteur"
    },
    {
      "id": "sec-score",
      "type": "scoreGauge",
      "order": 1,
      "label": "Score de vérification"
    },
    {
      "id": "sec-subject",
      "type": "keyValueGrid",
      "order": 2,
      "label": "Informations sur la personne",
      "dataPath": "inputData",
      "columnsPerRow": 2
    }
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report",
    "description": "Themed driver verification report for fleet onboarding",
    "country": "CO",
    "category": "citizen",
    "isActive": true,
    "pageSize": "A4",
    "layoutVersion": 2,
    "orientation": "portrait",
    "margins": {
      "top": 40,
      "right": 40,
      "bottom": 40,
      "left": 40
    },
    "pdfEngine": "puppeteer",
    "primaryColor": "#4F46E5",
    "identityColor": "#111827",
    "pageBackgroundColor": "#ffffff",
    "showPageNumbers": true,
    "pageNumberPosition": "bottom-right",
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent",
      "locale": "en",
      "showVerifiedBadge": true
    },
    "sections": [
      {
        "id": "sec-header",
        "type": "header",
        "order": 0,
        "label": "Driver Verification Report"
      },
      {
        "id": "sec-score",
        "type": "scoreGauge",
        "order": 1,
        "label": "Verification Score"
      },
      {
        "id": "sec-subject",
        "type": "keyValueGrid",
        "order": 2,
        "label": "Subject Details",
        "dataPath": "inputData",
        "columnsPerRow": 2
      }
    ],
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:32:00.000Z"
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

#### 409

```json
{
  "message": "\"name\" is required",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "Validation failed",
  "code": "UnprocessableEntity"
}
```

Créez un modèle Smart Report personnalisé appartenant au client authentifié. Seul `name` est requis ; toutes les options d'image de marque, de mise en page `sections`, `reportTheme`, `sampleData` et de moteur PDF sont facultatives et peuvent être mises à jour ultérieurement avec [Mettre à jour un modèle de rapport](/verifik-fr/smart-reports/update-a-report-template).

Dans les pipelines headless et pilotés par l'IA, utilisez ce point de terminaison pour enregistrer les mises en page produites par [Générer la mise en page d'un modèle](/verifik-fr/smart-reports/generate-template-layout), cloner et personnaliser un modèle de démarrage de [Lister les thèmes de démarrage](/verifik-fr/smart-reports/list-theme-starters), ou provisionner par code des modèles PDF spécifiques à un environnement pour vos pipelines `SmartBatch`. L'enregistrement d'un modèle déclenche la génération asynchrone de sa vignette et renvoie **HTTP `200`** (et non `201`) avec le document créé dans `{ "data": ... }`.

#### Propriétés de `ReportSection`

Chaque élément de `sections` décrit un bloc dans le rapport. Les propriétés courantes incluent `id`, `type`, `order`, `dataPath`, `label`, `staticContent`, `columns`, `columnsPerRow`, `keyOverrides`, `valueRules`, `chartKind`, `style`, `condition` et `frame`.

Les valeurs `type` prises en charge incluent :

- **Mise en page de base** : `header`, `text`, `table`, `field`, `image`, `divider`, `spacer`, `shape`
- **Blocs structurés** : `dataTable`, `card`, `badge`, `keyValueGrid`, `repeater`, `reportBlocks`, `themeBlock`
- **Blocs de vérification thématiques** : `coverPage`, `scoreGauge`, `categoryBreakdown`, `checkTable`, `findings`, `sources`, `sourceCards`

#### Configuration du thème

`reportTheme` accepte soit une chaîne de préréglage (`"premium_dark"`, `"light_cards"`, `"editorial"`, `"dashboard"`), soit un objet contenant :

`{ id, scoreScale, scoreEnabled, scoreProfile, locale, density, eyebrow, coverTitle, headlines, legalNote, showVerifiedBadge, showWeights, showDeductions, showFields, showHowItWorks, blocks, tokens }`

Lors de la migration d'un payload testé sur [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html), déplacez les assistants d'aperçu de niveau racine (`scoreScale`, `themeTokens`, `scoreSettings`) dans `reportTheme` (`reportTheme.scoreScale`, `reportTheme.tokens`, `reportTheme.scoreEnabled` et `reportTheme.scoreProfile`) avant d'enregistrer.

### Remarques

- Une création réussie renvoie HTTP **`200`** (et non `201`) et déclenche la génération asynchrone de la vignette en arrière-plan.
- Les assistants d'aperçu de niveau racine (`scoreScale`, `themeTokens`, `scoreSettings`) utilisés par [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html) ne sont pas stockés en tant que champs racine du modèle. Placez-les dans `reportTheme` (`scoreScale`, `tokens`, `scoreEnabled`/`scoreProfile`) lors de l'enregistrement d'un modèle.
- Conservez le `_id` renvoyé pour générer des exemples PDF, envoyer des aperçus aux parties prenantes ou associer le modèle à des tâches automatisées `SmartBatch`.

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Lister les modèles de rapport](/verifik-fr/smart-reports/list-report-templates)
- [Générer la mise en page d'un modèle](/verifik-fr/smart-reports/generate-template-layout)
- [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html)
- [Lister les thèmes de démarrage](/verifik-fr/smart-reports/list-theme-starters)

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates
```

- Body params: `name`, `description`, `batchConfiguration`, `country`, `category`, `isActive`, `logo`, `primaryColor`, `identityColor`, `pageBackgroundColor`, `header`, `footer`, `legend`, `legendPosition`, `termsAndConditions`, `termsPosition`, `sections`, `pageSize`, `layoutVersion`, `orientation`, `margins`, `pdfEngine`, `showPageNumbers`, `pageNumberPosition`, `pageNumberDivider`, `watermark`, `security`, `signature`, `logoSettings`, `sheetImages`, `customFonts`, `headerLogos`, `bodyTopPadding`, `sampleData`, `endpointDesign`, `reportTheme`
