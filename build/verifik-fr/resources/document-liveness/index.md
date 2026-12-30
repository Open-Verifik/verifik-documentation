# Vivacité documentaire

> Détection en temps réel des attaques par présentation (PAD) et analyse des altérations de documents. Repérez les relectures d'écran, les copies imprimées, les substitutions de portrait et les retouches numériques en un seul appel d'API.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/document-liveness/

**La Vivacité des documents vérifie que l'image d'un document d'identité provient bien d'un document physique réel et non altéré**, et non de la photo d'un écran, d'une photocopie ou d'une impression, d'une carte physique au portrait collé ou d'un modèle retouché numériquement.

Dans une seule requête `POST /v2/document-liveness`, choisissez n'importe quelle combinaison de **quatre pipelines antifraude indépendants**, réglez la sensibilité de chacun (`SOFT`, `REGULAR`, `HARD`), recevez des probabilités `0–1` calibrées et des scores de confiance, et joignez si vous le souhaitez un rapport d'**analyse forensique** structuré par IA (`includeForensicReport: true`) sans coût supplémentaire.

    **Prêt à lancer votre premier contrôle ?**
    Envoyez une seule image en base64 ou une URL autorisée à <code>POST /v2/document-liveness</code>, ou découvrez le schéma en toute sécurité via le MCP Verifik.

  [Créer un contrôle →](/verifik-fr/resources/create-a-document-liveness)

## Ce que détecte la Vivacité des documents

Chaque requête évalue l'image du document avec un à quatre pipelines de détection indépendants. Vous payez **uniquement les pipelines que vous activez**.

| Pipeline | Paramètre | Vecteur d'attaque | Ce que le détecteur examine |
| :--- | :--- | :--- | :--- |
| **Relecture d'écran** | `validateScreenReplay` | Photographier un document affiché sur un téléphone, une tablette, un ordinateur portable ou un moniteur | Motifs d'interférence de moiré, grilles de sous-pixels RVB, halo de rétroéclairage LCD/OLED, bandes de rafraîchissement, bords du moniteur et reflets à la surface de l'écran |
| **Copie imprimée** | `validatePrintedCopy` | Présenter une photocopie en couleur ou en noir et blanc, ou une reproduction imprimée chez soi, à la place de la carte originale | Trames de points, grain des fibres du papier, bandes d'encre ou de toner, reflets d'une surface plate non plastifiée, absence d'épaisseur ou de bords de carte, et artefacts de numérisation |
| **Substitution de portrait** | `validatePortraitSubstitution` | Coller ou superposer physiquement un autre portrait sur une pièce d'identité authentique, ou le remplacer numériquement | Raccords autour du cadre du portrait, différences de bruit, de résolution ou de compression entre le visage et l'arrière-plan, filigranes ou hologrammes interrompus au bord de la photo, et incohérences dans la direction de la lumière |
| **Manipulation numérique** | `validateDigitalManipulation` | Modifier des champs de texte (nom, date de naissance, numéro d'identité, expiration) ou générer des modèles de pièces d'identité synthétiques | Incohérences de police, de crénage ou de ligne de base, traces de copier-déplacer ou de clonage, lissage anormal du fond derrière le texte modifié, décalages d'alignement et fonds de sécurité altérés |

> **TIP: Inspection multi-attaques sur une seule image**
Tous les pipelines activés s'exécutent ensemble sur une seule image en **~0.5–1.5 seconde** (ou **~5–6.5 secondes** lorsque `includeForensicReport: true` est demandé). Aucun enregistrement vidéo ni défi actif de l'utilisateur n'est nécessaire.

## Sa place dans un parcours KYC de bout en bout

La Vivacité des documents arrête les documents falsifiés ou rejoués **avant** que vous ne dépensiez des crédits en aval dans des consultations de bases de données gouvernementales ou un examen de conformité manuel :

```text
  [1. Capture ID Photo]
            │
            ▼
  [2. Document Liveness] ──► Rejects screen replays, printouts, swapped portraits & edits
            │                (optional Forensic Analysis for REVIEW / audit queues)
            ▼
  [3. SmartScan / OCR]   ──► Extracts structured fields (name, ID number, DOB, MRZ)
            │
            ▼
  [4. Face Liveness &    ──► Confirms live selfie (iBeta Level 2) matches ID portrait
      1:1 Comparison]
            │
            ▼
  [5. SmartCheck / Gov   ──► Validates extracted identity against official registries
      Registry Lookup]
```

- Associez-la à **[SmartScan](/verifik-fr/smart-scan)** pour une extraction OCR structurée une fois l'authenticité confirmée, ou relancez la Vivacité des documents directement sur un enregistrement SmartScan stocké en transmettant `documentValidationId` dans `POST /v2/document-liveness` (ce qui relie et met à jour `DocumentValidation.documentLiveness` et peut émettre les webhooks autonomes `document_liveness_completed` / `document_liveness_failed`).
- Associez-la à la **[détection de vivacité faciale](/verifik-fr/biometrics/liveness)** et à la **[comparaison faciale](/verifik-fr/biometrics/compare-with-liveness)** pour prouver que la personne qui tient la pièce d'identité correspond au portrait authentique du document.
- Ou exécutez l'ensemble du parcours clé en main avec **[SmartEnroll](/verifik-fr/smartenroll)**. Lorsque `projectFlow.documents.documentLiveness.enabled` est activé à l'étape 2 de SmartEnroll :
  - Les contrôles en échec émettent le webhook **`onboarding_document_liveness_failed`** (avec le résumé forensique) **avant** de renvoyer HTTP `409 document_liveness_failed`.
  - Les contrôles réussis ajoutent le résumé **`documentLiveness`** renseigné à l'enregistrement `DocumentValidation` et à la charge utile du webhook `onboarding_document_validation_created`.

## Guides approfondis

    - [Scores, calibrations et analyse forensique](/verifik-fr/resources/document-liveness/scoring-and-forensics): Comprendre les probabilités de vivacité de 0 à 1, les seuils SOFT/REGULAR/HARD, decisionConfidence et les rapports forensicAnalysis en option.

    - [Capture, tarifs, sandbox et fiabilité](/verifik-fr/resources/document-liveness/capture-pricing-and-reliability): Exigences relatives aux images (limite de 8 MB), avertissements de qualité, tarifs par plan ($0.04–$0.24 par document), mode sandbox, garantie d'échec rapide en 25 s et conservation.

## Référence de l'API

| Endpoint | Méthode | Objectif |
| :--- | :--- | :--- |
| `https://api.verifik.co/v2/document-liveness` | `POST` | Exécuter la Vivacité des documents sur 1 à 4 pipelines activés, avec rapport forensique en option |
| `https://api.verifik.co/v2/document-liveness/{id}` | `GET` | Récupérer un enregistrement de Vivacité des documents (avec l'URL présignée de l'image si elle a été sauvegardée) |
| `https://api.verifik.co/v2/document-liveness` | `GET` | Lister et filtrer les validations de Vivacité des documents de votre compte, avec pagination |
| `https://api.verifik.co/v2/document-liveness/{id}` | `DELETE` | Supprimer un enregistrement de Vivacité des documents et effacer son image du stockage d'objets |

    - [L'objet Document Liveness](/verifik-fr/resources/the-document-liveness-object): Référence complète, champ par champ, des scores, probabilités, calibrages, avertissements de qualité, niveaux de confiance et de forensicAnalysis.

    - [Créer une validation](/verifik-fr/resources/create-a-document-liveness): Lancez un contrôle réel ou en sandbox avec des exemples cURL, Node.js, Python, PHP et Go, ainsi que tous les codes d'erreur.

    - [Récupérer une validation](/verifik-fr/resources/retrieve-a-document-liveness): Récupérez une validation par son ID de 24 caractères, limitée à votre compte, avec des URL d'image présignées à durée limitée.

    - [Lister toutes les validations](/verifik-fr/resources/list-all-document-liveness): Interrogez l'historique des validations avec pagination, filtres de statut ou de verdict et développement facultatif des relations.

    - [Supprimer une validation](/verifik-fr/resources/delete-a-document-liveness): Supprimez définitivement un enregistrement et retirez automatiquement du stockage privé toute image de document sauvegardée.

    - [Utiliser avec le MCP Verifik](/verifik-fr/ai/mcp): Avant tout appel, consultez sans risque les entrées de document-liveness et le tarif propre à votre plan via verifik_get_feature.

## Exemple de réponse réelle

Voici un extrait d'une charge utile `200 OK` réelle renvoyée par `POST /v2/document-liveness` avec les quatre pipelines activés et `includeForensicReport: true` :

```json
{
  "id": "DL9X2",
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "isLive": true,
    "aggregatedScore": 0.7764,
    "chargesCount": 4,
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "aggregateWarnings": [],
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": {
      "summary": "Document surface exhibits natural physical card texture, consistent typography, and an intact portrait region with no signs of screen replay or digital tampering.",
      "suspiciousRegions": [],
      "visualIndicators": [
        "Natural paper/polycarbonate specular reflections",
        "Consistent typography and baseline alignment across fields"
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
