# Créer une validation de Vivacité des documents

> Exécutez en temps réel la détection d'attaques par présentation sur les documents (relecture d'écran, copie imprimée, substitution de portrait, manipulation numérique), avec une analyse forensique par IA en option, via POST /v2/document-liveness.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/create-a-document-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/document-liveness`

Évalue une seule image de document d'identité avec n'importe quelle combinaison des pipelines Relecture d'écran, Copie imprimée, Substitution de portrait et Manipulation numérique, avec des seuils SOFT / REGULAR / HARD indépendants et un rapport forensicAnalysis structuré par IA en option.

- Crédits restitués si la source est injoignable
- Rapport forensique : sans frais supplémentaires
- $0.24 par document avec les 4 pipelines (tarif public) → $0.04 en entreprise

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Document photo as raw Base64, `data:image/...;base64,...` data URI, or allowlisted Verifik HTTPS URL (`cdn.verifik.co`, `storage.verifik.co`, Verifik Spaces). Max **8 MB** (`JPEG`, `PNG`, `WebP`, `HEIC`). Example: `<base64-or-allowlisted-https-url>`. |
| `validateScreenReplay` | `boolean` | Conditional | `false` | Détecter les photos d'écrans, de moniteurs, de tablettes ou de smartphones. |
| `validatePrintedCopy` | `boolean` | Conditional | `false` | Détecter les photocopies et les reproductions imprimées. |
| `validatePortraitSubstitution` | `boolean` | Conditional | `false` | Détecter les portraits collés physiquement ou remplacés numériquement. |
| `validateDigitalManipulation` | `boolean` | Conditional | `false` | Détecter les champs de texte modifiés, les arrière-plans clonés et les modèles synthétiques. |
| `screenReplayCalibration` | `string` | No | `REGULAR` | Threshold for Screen Replay (`SOFT >= 0.35`, `REGULAR >= 0.50`, `HARD >= 0.70`). Legacy alias `sreenReplayCalibration` is also accepted. Values: `SOFT`, `REGULAR`, `HARD`. |
| `printedCopyCalibration` | `string` | No | `REGULAR` | Seuil pour la copie imprimée (`0.35` / `0.50` / `0.70`). Values: `SOFT`, `REGULAR`, `HARD`. |
| `portraitSubstitutionCalibration` | `string` | No | `REGULAR` | Seuil pour la substitution de portrait (`0.35` / `0.50` / `0.70`). Values: `SOFT`, `REGULAR`, `HARD`. |
| `digitalManipulationCalibration` | `string` | No | `REGULAR` | Seuil pour la manipulation numérique (`0.35` / `0.50` / `0.70`). Values: `SOFT`, `REGULAR`, `HARD`. |
| `ignoreDocumentCroppedValidation` | `boolean` | No | `false` | Supprime les avertissements indicatifs `DOCUMENT_CROPPED`. |
| `ignoreColourLessValidation` | `boolean` | No | `false` | Supprime les avertissements indicatifs `COLORLESS_DOCUMENT`. |
| `includeForensicReport` | `boolean` | No | `false` | Include a structured `forensicAnalysis` report (`summary`, `suspiciousRegions`, `visualIndicators`, `recommendation`) at no extra fee. Increases typical latency from `~1s` to `~6s`. |
| `saveImage` | `boolean` | No | `false` | Persist the submitted image in private storage (uploaded only on success, governed by Data Retention policy). |
| `documentValidationId` | `string` | No | — | ID `DocumentValidation` facultatif de 24 caractères hexadécimaux (appartenant à votre compte) auquel rattacher ce contrôle de vivacité. |

Au moins un des quatre paramètres `validate*` doit être `true`, sinon l'API renvoie `409 Conflict`.

### Example Request Body

```json
{
  "image": "<base64-or-allowlisted-https-url>",
  "validateScreenReplay": true,
  "validatePrintedCopy": true,
  "validatePortraitSubstitution": true,
  "validateDigitalManipulation": true,
  "screenReplayCalibration": "REGULAR",
  "printedCopyCalibration": "REGULAR",
  "portraitSubstitutionCalibration": "HARD",
  "digitalManipulationCalibration": "HARD",
  "includeForensicReport": true,
  "saveImage": false
}
```

### Sample Responses

#### 200 OK (Live)

Pièce d'identité physique authentique ayant réussi les 4 pipelines, avec analyse forensique par IA.

```json
{
  "id": "DL9X2",
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": false,
    "imageUrl": null,
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "sreenReplayCalibration": "REGULAR",
    "printedCopyCalibration": "REGULAR",
    "portraitSubstitutionCalibration": "HARD",
    "digitalManipulationCalibration": "HARD",
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "aggregateWarnings": [],
    "chargesCount": 4,
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": {
      "summary": "Document exhibits natural physical card texture, consistent field typography, and an intact portrait region with no signs of screen replay or digital tampering.",
      "suspiciousRegions": [],
      "visualIndicators": [
        "Natural surface specular response",
        "Uniform typography and baseline alignment"
      ],
      "recommendation": "APPROVE"
    }
  },
  "signature": {
    "dateTime": "December 8, 2026 5:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 OK (Spoof)

Attaque par relecture d'écran détectée, avec mise en évidence des zones suspectes.

```json
{
  "id": "DL9X3",
  "data": {
    "_id": "69001b0d3440483cbaae2d69",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": false,
    "imageUrl": null,
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "screenReplayProbability": 0.085,
    "printedCopyProbability": 0.842,
    "portraitSubstitutionProbability": 0.911,
    "digitalManipulationProbability": 0.887,
    "isLive": false,
    "aggregatedScore": 0.085,
    "aggregateWarnings": [],
    "chargesCount": 4,
    "decisionConfidence": {
      "screenReplay": 0.962,
      "printedCopy": 0.891,
      "portraitSubstitution": 0.914,
      "digitalManipulation": 0.889,
      "overall": 0.889
    },
    "forensicAnalysis": {
      "summary": "Visible RGB moire interference and dark display bezel along the upper border indicate a photograph of an electronic screen rather than a physical ID card.",
      "suspiciousRegions": [
        {
          "region": "Upper border",
          "finding": "Visible LCD bezel and backlit glow",
          "severity": "HIGH"
        },
        {
          "region": "Card background",
          "finding": "Repeating diagonal subpixel moire grid",
          "severity": "HIGH"
        }
      ],
      "visualIndicators": [
        "LCD subpixel moire grid",
        "Monitor bezel visible at top edge"
      ],
      "recommendation": "REJECT"
    }
  },
  "signature": {
    "dateTime": "December 8, 2026 5:31 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 413 / 409 / 400

Erreur de validation ou de taille de charge utile (jamais facturée).

```json
{
  "code": "PayloadTooLarge",
  "message": "IMAGE_TOO_LARGE"
}
```

#### 503 Unavailable

Service en amont temporairement indisponible ou délai de 25 s dépassé (jamais facturé).

```json
{
  "code": "ServiceUnavailable",
  "message": "document_liveness_unavailable"
}
```

## Tarifs et fiabilité

- **Facturation** : un prix unique par document avec les quatre pipelines (`$0.24` au tarif public, jusqu'à `$0.04` avec SmartEnterprise). Chaque pipeline activé en coûte un quart. `includeForensicReport: true` n'entraîne pas de frais distincts. Voir [Tarification et fiabilité](/verifik-fr/resources/document-liveness/capture-pricing-and-reliability).
- **Crédits restitués lorsque le contrôle ne peut pas être exécuté** : si Verifik ne parvient pas à interroger la source principale (erreurs de validation `4xx`, `503` ou dépassement du délai de 25 s), les crédits sont restitués et l'appel coûte donc `$0`. Une fois le contrôle demandé à la source, les crédits sont débités.

## Référence des erreurs

| Statut HTTP | `code` | `message` habituel | Signification et action | Facturé ? |
| :--- | :--- | :--- | :--- | :--- |
| `400` | `BadRequest` | `INVALID_IMAGE_FORMAT` / `invalid_image_url` / `image_fetch_failed` | Format d'image non pris en charge, URL non autorisée ou récupération de l'URL dépassant la limite de 10 s. | No |
| `401` | `Unauthorized` | `Authentication required` | Jeton Bearer absent ou invalide. | No |
| `403` | `Forbidden` | `forbidden` | Le jeton ou le membre du personnel n'a pas l'autorisation pour la Vivacité des documents. | No |
| `409` | `Conflict` | `At least one validation must be selected` / `insufficient_credits` | Activez au moins un indicateur `validate*` ou rechargez les crédits du compte ou de l'équipe. | No |
| `413` | `PayloadTooLarge` | `IMAGE_TOO_LARGE` | L'image décodée dépasse la limite de `8 MB`. Redimensionnez-la ou compressez-la avant l'envoi. | No |
| `422` | `UnprocessableEntity` | `document_liveness_input_blocked` | L'image envoyée n'a pas pu être traitée en raison de restrictions de sécurité ou de contenu. | No |
| `503` | `ServiceUnavailable` | `document_liveness_unavailable` | Erreur temporaire en amont ou délai de 25 s dépassé. Vous pouvez réessayer sans risque en espaçant les tentatives. | No |

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/document-liveness
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `image` (Base64 / URI de données / URL HTTPS Verifik autorisée, 8 MB maximum) et au moins un des paramètres `validateScreenReplay`, `validatePrintedCopy`, `validatePortraitSubstitution`, `validateDigitalManipulation`.
- Calibration facultative (`SOFT` | `REGULAR` | `HARD`, `REGULAR` par défaut) : `screenReplayCalibration`, `printedCopyCalibration`, `portraitSubstitutionCalibration`, `digitalManipulationCalibration`.
- Options facultatives : `ignoreDocumentCroppedValidation`, `ignoreColourLessValidation`, `includeForensicReport`, `saveImage`, `documentValidationId`.
