# L'objet Document Liveness

> Schéma complet, champ par champ, de l'objet Document Liveness renvoyé par l'API de Vivacité des documents de Verifik.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/the-document-liveness-object/

L'objet Document Liveness représente le résultat complet des validations d'authenticité et d'altération effectuées sur l'image d'un document d'identité via [`POST /v2/document-liveness`](/verifik-fr/resources/create-a-document-liveness). Il comprend les scores de vivacité et probabilités calibrées de chaque pipeline (`1` = document physique authentique, `0` = attaque par présentation ou altération), les seuils de calibrage, les avertissements indicatifs sur la qualité d'image, le verdict global `isLive`, `decisionConfidence`, `chargesCount` et un rapport `forensicAnalysis` par IA en option.

## Attributs

### Identifiants et stockage

| Champ | Type | Description |
| :--- | :--- | :--- |
| `_id` | `string` | ObjectId MongoDB unique de 24 caractères de l'enregistrement de Vivacité des documents. |
| `client` | `string \| object` | ID du client propriétaire (ou objet client développé si demandé via `populates[]=client`). |
| `appRegistration` | `string \| object` | Référence facultative à une `AppRegistration` SmartEnroll associée. |
| `documentValidation` | `string` | Référence facultative à une `DocumentValidation` liée (définie lorsque `documentValidationId` est fourni). |
| `imageSaved` | `boolean` | `true` lorsque `saveImage: true` a été demandé et autorisé par la politique de conservation des données du client. |
| `imageUrl` | `string \| null` | URL présignée à durée limitée de l'image de document sauvegardée (lorsque `imageSaved` vaut `true`) ; sinon `null`. |

### Verdict global et facturation

| Champ | Type | Description |
| :--- | :--- | :--- |
| `isLive` | `boolean` | Verdict global d'authenticité. `true` **uniquement** lorsque chaque pipeline activé atteint ou dépasse son seuil de calibrage configuré. |
| `aggregatedScore` | `number` | Probabilité de vivacité minimale parmi tous les pipelines activés (`0`–`1`, arrondie à 4 décimales). |
| `chargesCount` | `number` | Nombre de pipelines de détection activés facturés pour ce contrôle (`1`–`4`). Présent dans les réponses `POST`. |
| `aggregateWarnings` | `string[]` | Avertissements indicatifs du contrôle, sans doublons : `DOCUMENT_CROPPED`, `COLORLESS_DOCUMENT` et/ou `FORENSIC_REPORT_UNAVAILABLE`. |

### Configuration et scores par pipeline

| Champ | Type | Description |
| :--- | :--- | :--- |
| `validateScreenReplay` | `boolean` | Indique si la détection de relecture d'écran était activée. |
| `validatePrintedCopy` | `boolean` | Indique si la détection de copie imprimée était activée. |
| `validatePortraitSubstitution` | `boolean` | Indique si la détection de substitution de portrait était activée. |
| `validateDigitalManipulation` | `boolean` | Indique si la détection de manipulation numérique était activée. |
| `sreenReplayCalibration` | `string` | Calibrage appliqué à la relecture d'écran (`SOFT`, `REGULAR`, `HARD`). Enregistré sous l'ancienne clé de schéma ; `POST` accepte la forme canonique `screenReplayCalibration` ainsi que `sreenReplayCalibration`. |
| `printedCopyCalibration` | `string` | Calibrage appliqué à la copie imprimée (`SOFT`, `REGULAR`, `HARD`). |
| `portraitSubstitutionCalibration` | `string` | Calibrage appliqué à la substitution de portrait (`SOFT`, `REGULAR`, `HARD`). |
| `digitalManipulationCalibration` | `string` | Calibrage appliqué à la manipulation numérique (`SOFT`, `REGULAR`, `HARD`). |
| `ignoreDocumentCroppedValidation` | `boolean` | Indique si les avertissements `DOCUMENT_CROPPED` étaient supprimés. |
| `ignoreColourLessValidation` | `boolean` | Indique si les avertissements `COLORLESS_DOCUMENT` étaient supprimés. |
| `screenReplayScore` / `screenReplayProbability` | `number` | Score/probabilité de vivacité (`0`–`1`) pour la relecture d'écran, si activée. La forme canonique `screenReplayScore` est exposée avec l'ancien alias `sreenReplayScore` pour la rétrocompatibilité. |
| `printedCopyScore` / `printedCopyProbability` | `number` | Score/probabilité de vivacité (`0`–`1`) pour la copie imprimée, si activée. |
| `portraitSubstitutionScore` / `portraitSubstitutionProbability` | `number` | Score/probabilité de vivacité (`0`–`1`) pour la substitution de portrait, si activée. |
| `digitalManipulationScore` / `digitalManipulationProbability` | `number` | Score/probabilité de vivacité (`0`–`1`) pour la manipulation numérique, si activée. |
| `*Warnings` | `string[]` | Tableaux d'avertissements par pipeline (`screenReplayWarnings`, `printedCopyWarnings`, `portraitSubstitutionWarnings`, `digitalManipulationWarnings`). |
| `*Errors` | `string[]` | Tableaux d'erreurs par pipeline (`screenReplayErrors`, `printedCopyErrors`, `portraitSubstitutionErrors`, `digitalManipulationErrors`). |

### Confiance, analyse forensique et détail brut

| Champ | Type | Description |
| :--- | :--- | :--- |
| `decisionConfidence` | `object` | Confiance calibrée (`0`–`1`) de chaque pipeline activé (`screenReplay`, `printedCopy`, `portraitSubstitution`, `digitalManipulation`) et valeur `overall` (confiance minimale). |
| `forensicAnalysis` | `object \| null` | Présent lorsque `includeForensicReport: true` : `{ summary, suspiciousRegions: [{ region, finding, severity }], visualIndicators: string[], recommendation: "APPROVE" \| "REVIEW" \| "REJECT" }`. Vaut `null` s'il n'a pas été demandé ou en cas d'échec partiel (`FORENSIC_REPORT_UNAVAILABLE`). |
| `rawResponse` | `object` | Détail normalisé par pipeline renvoyé dans les réponses `POST` : `pipeline_results[]` (avec les valeurs versionnées de `pipeline_name` : `screen-replay_2024-09`, `printed-copy_2024-09`, `portrait-substitution_2024-09`, `digital-manipulation_2025-02`, ainsi que `liveness_score`, `liveness_probability`, `fraud_probability`, `confidence`, `calibration`, `threshold`, `is_live`, `image_quality_warnings`, `status`), `charges_count`, `aggregate_liveness_probability`, `aggregate_is_live`, `aggregate_image_quality_warnings` et `sandbox: true` en mode sandbox. |
| `createdAt` / `updatedAt` | `string` | Horodatages ISO 8601. |

## Exemple d'objet

```json
{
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
  "portraitSubstitutionCalibration": "REGULAR",
  "digitalManipulationCalibration": "REGULAR",
  "ignoreDocumentCroppedValidation": false,
  "ignoreColourLessValidation": false,
  "screenReplayScore": 0.9412,
  "screenReplayProbability": 0.9412,
  "screenReplayWarnings": [],
  "screenReplayErrors": [],
  "printedCopyScore": 0.7764,
  "printedCopyProbability": 0.7764,
  "printedCopyWarnings": [],
  "printedCopyErrors": [],
  "portraitSubstitutionScore": 0.9688,
  "portraitSubstitutionProbability": 0.9688,
  "portraitSubstitutionWarnings": [],
  "portraitSubstitutionErrors": [],
  "digitalManipulationScore": 0.9521,
  "digitalManipulationProbability": 0.9521,
  "digitalManipulationWarnings": [],
  "digitalManipulationErrors": [],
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
    "summary": "Document shows natural physical surface texture and intact portrait edges with no screen moire or digital splice artifacts.",
    "suspiciousRegions": [],
    "visualIndicators": [
      "Consistent typography and baseline alignment",
      "Natural polycarbonate specular response"
    ],
    "recommendation": "APPROVE"
  },
  "rawResponse": {
    "pipeline_results": [
      {
        "pipeline_name": "screen-replay_2024-09",
        "liveness_score": 0.9412,
        "liveness_probability": "0.9412",
        "fraud_probability": "0.0588",
        "confidence": 0.9412,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "printed-copy_2024-09",
        "liveness_score": 0.7764,
        "liveness_probability": "0.7764",
        "fraud_probability": "0.2236",
        "confidence": 0.8841,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "portrait-substitution_2024-09",
        "liveness_score": 0.9688,
        "liveness_probability": "0.9688",
        "fraud_probability": "0.0312",
        "confidence": 0.9688,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "digital-manipulation_2025-02",
        "liveness_score": 0.9521,
        "liveness_probability": "0.9521",
        "fraud_probability": "0.0479",
        "confidence": 0.9521,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      }
    ],
    "charges_count": 4,
    "aggregate_liveness_probability": "0.7764",
    "aggregate_is_live": true,
    "aggregate_image_quality_warnings": []
  },
  "createdAt": "2026-12-08T17:30:00.000Z",
  "updatedAt": "2026-12-08T17:30:00.000Z"
}
```
