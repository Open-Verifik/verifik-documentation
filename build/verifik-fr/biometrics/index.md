# Biométrie, HumanID, Document Liveness et OCR

> Pile anti-fraude d'identité de bout en bout combinant HumanID à preuve à divulgation nulle de connaissance, biométrie faciale iBeta Niveau 2, Document Liveness et SmartScan OCR avec des API CRUD complètes.

> Canonical docs: https://docs.verifik.co/verifik-fr/biometrics/
const palettes = {
    GET: { accent: "#10b981", bg: "rgba(16, 185, 129, 0.14)", border: "rgba(16, 185, 129, 0.34)" },
    POST: { accent: "#3b82f6", bg: "rgba(59, 130, 246, 0.14)", border: "rgba(59, 130, 246, 0.34)" },
    PUT: { accent: "#f59e0b", bg: "rgba(245, 158, 11, 0.14)", border: "rgba(245, 158, 11, 0.36)" },
    DELETE: { accent: "#ef4444", bg: "rgba(239, 68, 68, 0.14)", border: "rgba(239, 68, 68, 0.34)" },
    GUIDE: { accent: "#8b5cf6", bg: "rgba(139, 92, 246, 0.14)", border: "rgba(139, 92, 246, 0.34)" },
    OBJECT: { accent: "#64748b", bg: "rgba(100, 116, 139, 0.14)", border: "rgba(100, 116, 139, 0.32)" },
  };
  const p = palettes[kind] || palettes.GET;
  return (

      {kind}

  );
};

## URL de base et authentification
- Base URL : https://api.verifik.co
- En-têtes : Authorization: Bearer , Content-Type: application/json
- Ne jamais exposer VERIFIK_TOKEN côté navigateur ou application mobile.

## Pipeline de vérification recommandé en 3 couches

### Couche 1 : HumanID et biométrie faciale
- Vivacité faciale passive iBeta Niveau 2 : POST /v2/face-recognition/liveness
  Corps : { os: "DESKTOP"|"IOS"|"ANDROID", image, liveness_min_score: 0.6 }
- Vivacité + comparaison 1:1 photo d'identité : POST /v2/face-recognition/compare-with-liveness
  Corps : { probe, gallery: [idPortraitBase64], search_mode: "ACCURATE", liveness_min_score: 0.6, compare_min_score: 0.75 }
- Recherche de déduplication 1:N : POST /v2/face-recognition/search (ou /search-live-face)
- HumanID / HumanAuthn zéro-connaissance (aucun gabarit biométrique stocké) :
  - POST /v2/human-id/encrypt | POST /v2/human-id/encrypt-qr-code
  - POST /v2/human-id/decrypt | POST /v2/human-id/preview
- CRUD ressources :
  - Persons : POST/GET /v2/face-recognition/persons, GET /v2/face-recognition/persons/{id}, GET /v2/face-recognition/persons/lookup
  - Collections : POST/GET /v2/face-recognition/collections, GET /v2/face-recognition/collections/{id}
  - Biometric Validations : POST/GET /v2/biometric-validations, GET/PUT/DELETE /v2/biometric-validations/{id}

### Couche 2 : Document Liveness (anti-usurpation)
- Créer une validation : POST /v2/document-liveness
  Corps : {
    image: "<base64-ou-url-https-autorisée>",
    validateScreenReplay: true,
    validatePrintedCopy: true,
    validatePortraitSubstitution: true,
    validateDigitalManipulation: true,
    screenReplayCalibration: "REGULAR",
    printedCopyCalibration: "REGULAR",
    portraitSubstitutionCalibration: "HARD",
    digitalManipulationCalibration: "HARD",
    includeForensicReport: true
  }
- Seuils de calibration : SOFT >= 0.35, REGULAR >= 0.50, HARD >= 0.70.
- includeForensicReport ajoute une analyse forensique IA structurée sans frais supplémentaires (~6 s contre ~1 s).
- Si Verifik ne peut pas interroger la source principale (4xx, 503, timeout), les crédits sont restitués (0 $) ; une fois la vérification demandée, les crédits sont facturés.
- CRUD forensique immuable : POST /v2/document-liveness, GET /v2/document-liveness/{id}, GET /v2/document-liveness, DELETE /v2/document-liveness/{id}.

### Couche 3 : Numérisation de documents et OCR (SmartScan)
- Scan Studio v3 (OCR entraîné recommandé) : POST /v3/ocr/scan-studio
- Scan Agent (OCR par flux + contrôle anti-fraude code-barres PDF417) : POST /v2/ocr/scan-agent
- Scan Prompt (extraction flexible par schéma) : POST /v2/ocr/scan-prompt (+ POST /v2/ocr/scan-prompt/template)
- Document Validations CRUD : POST/GET /v2/document-validations, GET/PUT/DELETE /v2/document-validations/{id}, PUT /v2/document-validations/{id}/validate

## Sécurité et découverte
- Inspecter d'abord les schémas et coûts en crédits via Verifik MCP (verifik_list_catalog -> verifik_get_feature sur https://mcp.verifik.co/mcp) ou consulter https://docs.verifik.co/skills/verifik-biometrics-liveness.md.
- Demander une approbation humaine explicite avant tout appel consommant des crédits.`;

# Biométrie, HumanID, Document Liveness et OCR

Bloquez les attaques par présentation, les deepfakes, les relectures d'écran, les portraits substitués et les pièces falsifiées avec une pile unifiée combinant **HumanID zéro-connaissance et biométrie faciale iBeta Niveau 2**, **Document Liveness à 4 pipelines** et **SmartScan OCR** dotés d'API CRUD complètes.

    - [HumanID et biométrie faciale](/verifik-fr/biometrics/humanauthn/): Preuves faciales HumanAuthn sans stockage de gabarits, vivacité passive iBeta Niveau 2, comparaison 1:1, déduplication 1:N, et CRUD Persons, Collections et Biometric Validations.

    - [Vivacité des documents](/verifik-fr/resources/document-liveness/): Détectez relectures d'écran, photocopies, substitutions de portrait et retouches numériques avec calibrations SOFT/REGULAR/HARD, rapport forensique IA optionnel et crédits restitués lorsque la source ne répond pas.

    - [Numérisation et OCR](/verifik-fr/ocr-engines/scan-studio/): Extrayez champs d'identité normalisés, MRZ et codes-barres anti-fraude PDF417 via Scan Studio v3, Scan Agent et Scan Prompt — adossés au CRUD Document Validations.

---

## Pourquoi combiner les trois couches

Les réseaux de fraude combinent rarement un seul vecteur. Associer OCR, Document Liveness et biométrie faciale sécurise l'ensemble du cycle de vie de l'identité :

| Couche de défense | Vecteurs d'attaque bloqués | Garanties clés |
| :--- | :--- | :--- |
| **1. HumanID et biométrie faciale** | Usurpation de selfie, masques imprimés, vidéos rejouées, imposteurs, multi-comptes et fuites de bases biométriques | PAD passif **iBeta Niveau 2** en une seule image (`ISO 30107 L1/L2`), correspondance 1:1 et 1:N, et **HumanID zéro-connaissance** sans stockage central de gabarits |
| **2. Vivacité des documents** | Photos d'écrans de téléphone/moniteur, photocopies couleur, portraits collés ou retouchés, champs textuels modifiés | Seuils indépendants `SOFT` (`0.35`) / `REGULAR` (`0.50`) / `HARD` (`0.70`), **rapport forensique IA** optionnel sans frais supplémentaires et **crédits restitués** lorsque la source ne répond pas (`4xx`/`503`/timeout) |
| **3. Numérisation et OCR** | Erreurs de saisie manuelle, recto falsifié incohérent avec le code-barres verso, dates et types non normalisés | **Scan Studio v3** spécialisé, **Scan Agent** avec recoupement PDF417, modèles flexibles **Scan Prompt** et journaux d'audit `DocumentValidation` |

### Pipeline anti-fraude de bout en bout

```mermaid
flowchart LR
  A["1. Capture : Pièce recto/verso + Selfie en direct"] --> B["2. SmartScan OCR : Scan Studio v3 / Scan Agent"]
  B --> C["3. Document Liveness : 4 pipelines PAD + Forensique IA"]
  C --> D["4. Biométrie faciale : PAD iBeta N2 + Correspondance 1:1 / 1:N"]
  D --> E["5. HumanID / Identité vérifiée"]
```

---

## Couche 1 — HumanID et biométrie faciale

### HumanID / HumanAuthn (Preuves faciales zéro-connaissance)

Authentifiez des personnes réelles à partir d'une présence biométrique en direct sans stocker de gabarits biométriques ni de vecteurs de caractéristiques de manière centralisée.

| Méthode | Endpoint / guide | Ressource |
| :--- | :--- | :--- |
|  | Vue d'ensemble et comparaison WebAuthn | [Vue d'ensemble HumanAuthn](/verifik-fr/biometrics/humanauthn/) |
|  | Comparaison d'architecture | [HumanAuthn et UR Codes : comparaison](/verifik-fr/biometrics/humanauthn-vs-ur-codes/) |
|  | `POST /v2/human-id/encrypt` | [Chiffrer une preuve HumanID](/verifik-fr/biometrics/humanID-encrypt/) |
|  | `POST /v2/human-id/encrypt-qr-code` | [Chiffrer un QR code HumanID](/verifik-fr/biometrics/humanID-encrypt-qr-code/) |
|  | `POST /v2/human-id/decrypt` | [Déchiffrer et vérifier HumanID](/verifik-fr/biometrics/humanID-decrypt/) |
|  | `POST /v2/human-id/preview` | [Prévisualiser les métadonnées HumanID](/verifik-fr/biometrics/humanID-preview/) |

### Vivacité faciale, comparaison 1:1 et recherche 1:N

Détection de vivacité **iBeta Niveau 2** sur image unique, correspondance photo d'identité/selfie et déduplication dans une collection.

| Méthode | Endpoint / guide | Ressource |
| :--- | :--- | :--- |
|  | Règles de qualité de capture et codes de rejet | [Exigences d'image faciale](/verifik-fr/biometrics/face-image-requirements/) |
|  | `POST /v2/face-recognition/liveness` | [Détection de vivacité faciale](/verifik-fr/biometrics/liveness/) |
|  | `POST /v2/face-recognition/liveness-score` | [Score de vivacité faciale](/verifik-fr/biometrics/liveness-score/) |
|  | `POST /v2/face-recognition/compare` | [Comparer des visages (1:1)](/verifik-fr/biometrics/compare/) |
|  | `POST /v2/face-recognition/compare-live` | [Comparer un visage en direct](/verifik-fr/biometrics/compare-live/) |
|  | `POST /v2/face-recognition/compare-with-liveness` | [Comparer avec vivacité](/verifik-fr/biometrics/compare-with-liveness/) |
|  | `POST /v2/face-recognition/search` | [Rechercher des visages (1:N)](/verifik-fr/biometrics/search/) |
|  | `POST /v2/face-recognition/search-live-face` | [Rechercher un visage en direct (1:N + PAD)](/verifik-fr/biometrics/search-live-face/) |
|  | `POST /v2/face-recognition/search-active-user` | [Rechercher un utilisateur actif](/verifik-fr/biometrics/search-active-user/) |
|  | `POST /v2/face-recognition/search/crops` | [Rechercher des recadrages faciaux](/verifik-fr/biometrics/search-crops/) |
|  | `POST /v2/face-recognition/face-validation` | [Validation faciale](/verifik-fr/biometrics/face-validation/) |

### CRUD Persons

Enrôlez, consultez, recherchez et listez les identités biométriques enregistrées.

| Méthode | Endpoint | Ressource |
| :--- | :--- | :--- |
|  | Vue d'ensemble de la ressource | [Vue d'ensemble Persons](/verifik-fr/resources/persons/) |
|  | Référence du schéma | [L'objet Person](/verifik-fr/resources/the-person-object/) |
|  | `POST /v2/face-recognition/persons` | [Créer une Person](/verifik-fr/resources/create-a-person/) |
|  | `GET /v2/face-recognition/persons/{id}` | [Récupérer une Person](/verifik-fr/resources/retrieve-a-person/) |
|  | `GET /v2/face-recognition/persons` | [Lister toutes les Persons](/verifik-fr/resources/list-all-persons/) |
|  | `GET /v2/face-recognition/persons/lookup` | [Rechercher une Person](/verifik-fr/resources/lookup-a-person/) |

### CRUD Collections

Segmentez les profils `Person` par client, pays ou niveau de risque pour des recherches 1:N ultra-rapides.

| Méthode | Endpoint | Ressource |
| :--- | :--- | :--- |
|  | Référence du schéma | [L'objet Collection](/verifik-fr/resources/the-collection-object/) |
|  | `POST /v2/face-recognition/collections` | [Créer une Collection](/verifik-fr/resources/create-a-collection/) |
|  | `GET /v2/face-recognition/collections/{id}` | [Récupérer une Collection](/verifik-fr/resources/retrieve-a-collection/) |
|  | `GET /v2/face-recognition/collections` | [Lister toutes les Collections](/verifik-fr/resources/list-all-collections/) |

### CRUD Biometric Validations

Enregistrez et gérez les sessions de vérification biométrique prêtes pour l'audit dans SmartEnroll et via les appels API autonomes.

| Méthode | Endpoint | Ressource |
| :--- | :--- | :--- |
|  | Vue d'ensemble de la ressource | [Vue d'ensemble Biometric Validations](/verifik-fr/resources/biometric-validations/) |
|  | Référence du schéma | [L'objet Biometric Validation](/verifik-fr/resources/the-biometric-validation-object/) |
|  | `POST /v2/biometric-validations` | [Créer une Biometric Validation](/verifik-fr/resources/create-a-biometric-validation/) |
|  | `GET /v2/biometric-validations/{id}` | [Récupérer une Biometric Validation](/verifik-fr/resources/retrieve-a-biometric-validation/) |
|  | `GET /v2/biometric-validations` | [Lister les Biometric Validations](/verifik-fr/resources/list-all-biometric-validations/) |
|  | `PUT /v2/biometric-validations/{id}` | [Mettre à jour une Biometric Validation](/verifik-fr/resources/update-a-biometric-validation/) |
|  | `DELETE /v2/biometric-validations/{id}` | [Supprimer une Biometric Validation](/verifik-fr/resources/delete-a-biometric-validation/) |

---

## Couche 2 — Document Liveness (Anti-usurpation)

Vérifiez qu'une photo de pièce d'identité provient d'un **document physique authentique** — et non d'un écran de téléphone/moniteur, d'une photocopie couleur, d'un portrait substitué ou d'un fichier retouché numériquement. Les enregistrements forensiques sont immuables (`POST`, `GET`, `GET ALL`, `DELETE`).

| Méthode | Endpoint / guide | Ressource |
| :--- | :--- | :--- |
|  | Vue d'ensemble et capacités | [Vue d'ensemble Document Liveness](/verifik-fr/resources/document-liveness/) |
|  | Seuils `SOFT` / `REGULAR` / `HARD` et forensique IA | [Scoring et forensique](/verifik-fr/resources/document-liveness/scoring-and-forensics/) |
|  | Tarification par document, rapport forensique et restitution des crédits | [Capture, tarification et fiabilité](/verifik-fr/resources/document-liveness/capture-pricing-and-reliability/) |
|  | Référence du schéma | [L'objet Document Liveness](/verifik-fr/resources/the-document-liveness-object/) |
|  | `POST /v2/document-liveness` | [Créer une validation Document Liveness](/verifik-fr/resources/create-a-document-liveness/) |
|  | `GET /v2/document-liveness/{id}` | [Récupérer une validation Document Liveness](/verifik-fr/resources/retrieve-a-document-liveness/) |
|  | `GET /v2/document-liveness` | [Lister les validations Document Liveness](/verifik-fr/resources/list-all-document-liveness/) |
|  | `DELETE /v2/document-liveness/{id}` | [Supprimer une validation Document Liveness](/verifik-fr/resources/delete-a-document-liveness/) |

---

## Couche 3 — Numérisation de documents et OCR (SmartScan)

### Moteurs OCR

Choisissez **Scan Studio v3** pour nos modèles entraînés haute précision, **Scan Agent** pour l'OCR intégré aux flux projet avec contrôle anti-fraude PDF417, ou **Scan Prompt** pour vos modèles d'extraction personnalisés.

| Méthode | Endpoint | Ressource |
| :--- | :--- | :--- |
|  | `POST /v3/ocr/scan-studio` | [Scan Studio (OCR v3)](/verifik-fr/ocr-engines/scan-studio/) |
|  | `POST /v2/ocr/scan-agent` | [Scan Agent](/verifik-fr/ocr-engines/scan-agent/) |
|  | `POST /v2/ocr/scan-prompt` | [Scan Prompt](/verifik-fr/ocr-engines/scan-prompt/) |
|  | `POST /v2/ocr/scan-prompt/template` | [Créer un modèle Scan Prompt](/verifik-fr/ocr-engines/scan-prompt/create-a-scan-prompt-template/) |

### CRUD Document Validations

Créez, mettez à jour, croisez les noms/champs extraits et supprimez les enregistrements de validation documentaire.

| Méthode | Endpoint | Ressource |
| :--- | :--- | :--- |
|  | Vue d'ensemble de la ressource | [Vue d'ensemble Document Validations](/verifik-fr/resources/document-validations/) |
|  | Référence du schéma | [L'objet Document Validation](/verifik-fr/resources/the-document-validation-object/) |
|  | `POST /v2/document-validations` | [Créer une Document Validation](/verifik-fr/resources/create-a-document-validation/) |
|  | `GET /v2/document-validations/{id}` | [Récupérer une Document Validation](/verifik-fr/resources/retrieve-a-document-validation/) |
|  | `GET /v2/document-validations` | [Lister les Document Validations](/verifik-fr/resources/list-all-document-validations/) |
|  | `PUT /v2/document-validations/{id}` | [Mettre à jour une Document Validation](/verifik-fr/resources/update-a-document-validation/) |
|  | `PUT /v2/document-validations/{id}/validate` | [Valider le nom et le registre](/verifik-fr/resources/create-a-name-validation/) |
|  | `DELETE /v2/document-validations/{id}` | [Supprimer une Document Validation](/verifik-fr/resources/delete-a-document-validation/) |

---

## Démarrage rapide agent IA et laboratoire interactif

Copiez le prompt ci-dessous directement dans **Cursor**, **Claude Code**, **VS Code Copilot** ou **Codex** pour assembler le pipeline en 3 couches sans inventer d'endpoints :

    - [Laboratoire de calibration Document Liveness](/verifik-fr/demos/): Activez les 4 pipelines anti-usurpation, ajustez les seuils SOFT/REGULAR/HARD et inspectez des payloads JSON forensiques IA d'exemple.

    - [Démos Biométrie et HumanID en direct](https://ai.verifik.co/smart-enroll/demos): Testez la vivacité faciale iBeta Niveau 2, la comparaison 1:1, la recherche 1:N et les preuves HumanID zéro-connaissance dans Smart-Agent.

    - [Connecter Verifik MCP à votre IDE](/verifik-fr/ai/mcp/): Inspectez les schémas d'outils biométriques, de vivacité et d'OCR ainsi que les coûts en crédits dans Cursor ou Claude Code avant toute dépense.
