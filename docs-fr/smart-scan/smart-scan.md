---
id: smart-scan
title: "Smart Scan"
description: "Extraction de documents par IA avec Scan Agent (POST /v2/ocr/scan-agent), Scan Prompt, l'intégration de la vivacité des documents et l'historique de validation SmartScan (/v2/document-validations)."
slug: /smart-scan
---

# Smart Scan

**Smart Scan** est la suite Verifik d'extraction, d'authenticité et d'audit des documents. Elle réunit **Scan Agent** (`POST /v2/ocr/scan-agent`) pour l'OCR intelligent de pièces d'identité et de documents d'entreprise du monde entier, **Scan Prompt** (`POST /v2/ocr/scan-prompt`) pour l'extraction selon vos modèles, la **vivacité des documents** (`POST /v2/document-liveness`) contre l'usurpation et l'**API d'historique de validation SmartScan** (`/v2/document-validations`) pour rechercher, auditer et examiner manuellement les enregistrements extraits.

:::tip Associer l'OCR à la vivacité des documents
Avant d'extraire des champs ou d'interroger les registres officiels, vérifiez que la photo envoyée montre un vrai document physique, et non un écran, une photocopie, un portrait remplacé ou une image retouchée, grâce à la [vivacité des documents](/verifik-fr/resources/document-liveness). Vous pouvez aussi relancer ce contrôle sur tout enregistrement SmartScan en transmettant `documentValidationId`.
:::

---

## Moteurs OCR

| Moteur | Endpoint | Idéal pour | Statut |
| --- | --- | --- | --- |
| **[Scan Agent](/verifik-fr/ocr-engines/scan-agent)** *(recommandé)* | `POST /v2/ocr/scan-agent` | Moteur principal pour les pièces d'identité du monde entier, passeports, permis de conduire, MRZ, codes-barres colombiens PDF417 (`colombianBarcodeValidation`) et l'extraction JSON structurée | **Principal (recommandé)** |
| **[Scan Prompt](/verifik-fr/ocr-engines/scan-prompt)** | `POST /v2/ocr/scan-prompt` | Extraction par prompt ou modèle pour factures, certificats, contrats et tout autre document | **Actif** |
| **[Scan Studio](/verifik-fr/ocr-engines/scan-studio)** | `POST /v3/ocr/scan-studio` | Ancien endpoint OCR | **Obsolète : migrez vers Scan Agent** |

### Démarrage rapide : Scan Agent (`POST /v2/ocr/scan-agent`)

```bash
curl -X POST https://api.verifik.co/v2/ocr/scan-agent \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "image": "<base64_front_image>",
    "backImage": "<base64_back_image>",
    "documentType": "CC",
    "country": "CO"
  }'
```

Consultez la [référence de l'API Scan Agent](/verifik-fr/ocr-engines/scan-agent) pour les types de documents pris en charge, les schémas de réponse et les contrôles croisés des codes-barres colombiens PDF417.

---

## Historique de validation des documents SmartScan (`/v2/document-validations`)

Chaque document traité par SmartScan ou SmartEnroll crée un enregistrement `DocumentValidation` persistant avec les champs OCR extraits, des URL d'images présignées, les résultats de vérification auprès des sources officielles et l'analyse `documentLiveness` associée.

### Principaux endpoints

| Méthode | Endpoint | Objectif |
| --- | --- | --- |
| `GET` | `/v2/document-validations` | Lister et rechercher les numérisations avec pagination et filtres de vivacité |
| `GET` | `/v2/document-validations/summary` | Obtenir les totaux des indicateurs et la répartition réussite / usurpation de la vivacité des documents |
| `GET` | `/v2/document-validations/:id` | Obtenir une numérisation avec champs OCR, URL d'images présignées, correspondance au registre et `documentLiveness` renseigné |
| `PUT` | `/v2/document-validations/:id/manual-verification` | Approuver ou rejeter manuellement une validation de document |
| `PUT` | `/v2/document-validations/:id/manual-name-review` | Enregistrer une décision manuelle sur la correspondance du nom (`namesMatch`, `note`) ; émet le webhook `document_validation_manual_name_reviewed` |

### Filtres de requête de `GET /v2/document-validations`

| Paramètre de requête | Type | Description |
| --- | --- | --- |
| `search` | `string` | Rechercher par nom complet extrait, numéro de document ou identifiant d'enregistrement |
| `status` | `string` | Filtrer par statut de validation (p. ex. `VALIDATED`, `FAILED`, `NEEDS_MANUAL_VERIFICATION`, `ASSESSING`) |
| `documentType` | `string` | Filtrer par type de document (`CC`, `CE`, `PA`, `DNI`, `INE`, `RG`, etc.) |
| `hasDocumentLiveness` | `boolean` | Filtrer les enregistrements avec (`true`) ou sans (`false`) contrôle `DocumentLiveness` associé |
| `livenessStatus` | `string` | Filtrer par verdict de vivacité : `live`, `spoof` ou `none` |
| `page` / `perPage` | `number` | Contrôles de pagination |

```bash
# List SmartScan records where Document Liveness flagged a spoof
curl -X GET "https://api.verifik.co/v2/document-validations?hasDocumentLiveness=true&livenessStatus=spoof&page=1&perPage=20" \
  -H "Authorization: Bearer <your_jwt_token>"

# Fetch KPI summary counts across your workspace
curl -X GET "https://api.verifik.co/v2/document-validations/summary" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### Relancer la vivacité des documents sur une numérisation existante

Pour lancer ou relancer la vivacité des documents sur un enregistrement SmartScan existant, appelez `POST /v2/document-liveness` avec `documentValidationId` :

```bash
curl -X POST https://api.verifik.co/v2/document-liveness \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "image": "<presigned_verifik_url_or_base64>",
    "documentValidationId": "674f9e2b1d8c3a001f4b9012",
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "includeForensicReport": true
  }'
```

Le nouvel enregistrement `DocumentLiveness` est automatiquement lié à `DocumentValidation.documentLiveness`, met à jour les filtres SmartScan (`hasDocumentLiveness`, `livenessStatus`) et envoie `document_liveness_completed` ou `document_liveness_failed` aux webhooks abonnés.

---

## SmartScan via le MCP Verifik

Les agents IA connectés à `https://mcp.verifik.co/mcp` peuvent gérer directement l'historique SmartScan avec des outils dédiés :
- `verifik_list_document_scans` · `verifik_document_scans_summary` · `verifik_get_document_scan`
- `verifik_manual_verify_scan` · `verifik_manual_name_review`
- `verifik_document_liveness` (relance possible avec `documentValidationId`)

Consultez le [guide IA et MCP](/verifik-fr/ai/mcp) pour les instructions de configuration.

---

## Documentation associée

- [Référence de l'API Scan Agent](/verifik-fr/ocr-engines/scan-agent) — Moteur OCR principal (`POST /v2/ocr/scan-agent`)
- [Référence de l'API Scan Prompt](/verifik-fr/ocr-engines/scan-prompt) — Extraction par prompt personnalisé (`POST /v2/ocr/scan-prompt`)
- [Présentation de la vivacité des documents](/verifik-fr/resources/document-liveness) : lutte contre l'usurpation de documents en 4 analyses
- [L'objet Validation de document](/verifik-fr/resources/the-document-validation-object) : schéma complet, avec `documentLiveness` et `manualReviewLog`
- [Forfaits et tarifs](/verifik-fr/plans-and-pricing) : remises d'abonnement mondiales unifiées pour SmartScan et la vivacité des documents
