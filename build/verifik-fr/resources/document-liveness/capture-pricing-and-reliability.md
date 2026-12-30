# Consignes de capture, tarifs, sandbox et fiabilité

> Règles sur les images, bonnes pratiques de capture, avertissements de qualité, tarifs par plan, tests en mode sandbox, garantie d'échec rapide en 25 s et conservation des données pour la Vivacité des documents.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/document-liveness/capture-pricing-and-reliability/

Tout ce dont vos équipes techniques, produit et conformité ont besoin pour configurer la Vivacité des documents et obtenir des taux de réussite élevés, une facturation prévisible et un comportement fiable en production.

---

## 1. Exigences relatives aux images et prétraitement

| Règle | Spécification | Erreur en cas de non-respect |
| :--- | :--- | :--- |
| **Types d'entrée** | Chaîne Base64 brute, URI de données `data:image/...;base64,...` ou URL HTTPS Verifik autorisée (`cdn.verifik.co`, `storage.verifik.co`, DigitalOcean Spaces de Verifik) | `400:invalid_image_url` (les URL non autorisées ou non HTTPS sont rejetées pour se protéger contre les attaques SSRF) |
| **Formats pris en charge** | `JPEG`, `PNG`, `WebP`, `HEIC` / `HEIF` | `400:INVALID_IMAGE_FORMAT` |
| **Taille maximale du payload** | **`8 MB`** d'octets d'image bruts décodés | `413:IMAGE_TOO_LARGE` |
| **Gestion de la résolution** | Les images `<= 1536 px` sur le côté le plus long sont conservées telles quelles afin de ne pas flouter les fins détails de moiré, de trame et de raccord ; les photos plus grandes sont automatiquement réduites à `<= 1536 px` | Gérée automatiquement |
| **Délai de téléchargement par URL** | Limite stricte de **10 secondes** couvrant la connexion, les en-têtes et le corps complet de la réponse (0 redirection) | `400:image_fetch_failed` |

### Bonnes pratiques d'expérience de capture

Une capture de haute qualité limite les faux rejets tout en maintenant un taux élevé de détection de la fraude :

- **Remplissez 65 à 85 % du cadre** avec le document, posé sur une surface plane, mate et contrastée (évitez une feuille blanche derrière une carte blanche).
- **Gardez les 4 coins dans le cadre** : un cadrage trop serré déclenche `DOCUMENT_CROPPED` et masque les indices d'épaisseur des bords nécessaires à la détection des copies imprimées.
- **Utilisez un éclairage uniforme et diffus** : évitez le flash direct sur la zone du portrait ou de l'hologramme.
- **Évitez la compression des messageries** — envoyez directement les JPEG d'origine de l'appareil photo plutôt que des copies recompressées par WhatsApp/Telegram, qui floutent les microtextures.
- **Ne demandez jamais aux utilisateurs de photographier une capture d'écran ou un PDF affiché sur un moniteur** : la détection de relecture d'écran est justement calibrée pour repérer ce cas.

---

## 2. Avertissements de qualité indicatifs et options d'ignorance

Outre les quatre contrôles antifraude, la Vivacité des documents évalue deux critères de qualité de capture :

| Code d'avertissement | Signification | Option de suppression |
| :--- | :--- | :--- |
| `DOCUMENT_CROPPED` | Un ou plusieurs coins ou bords de la pièce d'identité semblent coupés ou cadrés de trop près | `ignoreDocumentCroppedValidation: true` |
| `COLORLESS_DOCUMENT` | L'image semble monochrome ou en niveaux de gris (fréquent avec les photocopies en noir et blanc ou les numérisations peu saturées) | `ignoreColourLessValidation: true` |
| `FORENSIC_REPORT_UNAVAILABLE` | `includeForensicReport: true` a été demandé et la décision de vivacité a abouti, mais l'étape du rapport d'analyse forensique a échoué sans bloquer la requête | S. O. (à titre informatif) |

> **INFO: Les avertissements sont indicatifs**
`DOCUMENT_CROPPED` et `COLORLESS_DOCUMENT` apparaissent dans `aggregateWarnings` et dans les tableaux d'avertissements de chaque pipeline, **et ne font pas à eux seuls passer `isLive` à `false`**. Utilisez-les pour proposer discrètement une nouvelle capture dans votre interface ou signaler les cas limites aux réviseurs.

---

## 3. Tarification par document et par plan

La Vivacité des documents a **un prix unique par document**, qui couvre les quatre pipelines de validation. Chaque pipeline activé coûte un quart de ce prix (`chargesCount` = `1` à `4`). Le prix s'adapte automatiquement à votre plan Verifik Smart actif :

| Forfait | Prix / document | 1 contrôle | 2 contrôles | 3 contrôles | Les 4 contrôles |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Paiement à l'usage (tarif public)** | `$0.24` | `$0.06` | `$0.12` | `$0.18` | `$0.24` |
| **SmartBasic** *(mensuel / annuel)* | `$0.19` | `$0.0475` | `$0.095` | `$0.1425` | `$0.19` |
| **SmartPlus** *(mensuel / annuel)* | `$0.14` | `$0.035` | `$0.07` | `$0.105` | `$0.14` |
| **SmartBusiness** *(mensuel / annuel)* | `$0.09` | `$0.0225` | `$0.045` | `$0.0675` | `$0.09` |
| **SmartEnterprise** *(mensuel / annuel)* | `$0.04` | `$0.01` | `$0.02` | `$0.03` | `$0.04` |

### Règles de facturation

- **`includeForensicReport: true` n'entraîne pas de frais distincts** : vous payez les pipelines que vous activez.
- **Contrôle préalable du solde** : avant l'évaluation, l'API vérifie que les crédits de votre compte (et le plafond budgétaire de la sous-équipe, le cas échéant) couvrent le prix d'un document complet, même si vous activez moins de pipelines. Seuls les pipelines activés vous sont facturés. Si le solde est insuffisant, la requête est immédiatement rejetée avec `409:insufficient_credits` (`$0` débité).
- **Crédits restitués lorsque le contrôle ne peut pas être exécuté** : si Verifik ne parvient pas à interroger la source principale (par exemple en cas de `503` ou de dépassement du délai de 25 s), ou si la requête est rejetée avant d'atteindre la source (`400`, `409`, `413`, `422`), les crédits sont restitués et l'appel coûte donc `$0`. Une fois le contrôle demandé à la source, les crédits sont débités.
- **Au moins un pipeline est requis** : appeler l'endpoint avec les quatre booléens `validate*` à `false` renvoie `409:At least one validation must be selected`.

---

## 4. Mode sandbox (tests d'intégration sans frais)

Lorsque votre compte ou votre jeton fonctionne en **mode sandbox** (`sandboxMode` / `mode: "sandbox"`), `POST /v2/document-liveness` renvoie directement une réponse déterministe :

- **`$0.00` de crédits débités** : aucun solde requis et aucune écriture créée dans le registre des crédits.
- **Aucune écriture en base de données ni dans le stockage d'objets** : aucun document `DocumentLiveness` enregistré et aucune image téléversée.
- **Contrat d'API entièrement respecté** : renvoie des scores `200 OK` réalistes, les calibrages, `chargesCount`, `decisionConfidence`, `rawResponse.sandbox: true` et une charge utile `forensicAnalysis` structurée complète lorsque `includeForensicReport: true` est transmis.
- Valide toujours les paramètres requis (`image`, au moins un indicateur `validate*` et le format d'URL autorisé lorsqu'une URL HTTP/HTTPS est fournie), afin que vos tests CI détectent les vrais bugs d'intégration.

---

## 5. Latence, limites d'échec rapide et stratégie de nouvelle tentative

La Vivacité des documents applique des limites de temps réelles strictes, afin qu'un service en amont dégradé ne bloque jamais votre écran de paiement ou d'onboarding :

| Mesure / limite | Valeur | Comportement |
| :--- | :--- | :--- |
| **Latence habituelle (décision seule)** | `~0.5–1.5 s` | Tous les pipelines activés sont évalués en une seule requête |
| **Latence habituelle (avec rapport forensique)** | `~5.0–6.5 s` | Appel de décision suivi d'une analyse forensique structurée |
| **Limite de récupération de l'URL d'image** | Interruption ferme à `10 s` | Couvre la connexion, les en-têtes et les corps de réponse transmis au compte-gouttes |
| **Délai maximal du contrôle de bout en bout** | Plafond strict de `25 s` | Reste bien en deçà des délais d'expiration des proxys périphériques ; échoue proprement avec `503:document_liveness_unavailable` |
| **Protection en cas de déconnexion du client** | Interruption immédiate | Si votre client ferme la connexion HTTP avant la fin, l'enregistrement et le débit de crédits n'ont pas lieu |

### Politique de nouvelle tentative recommandée côté client

- **Réessayez** en cas de `503` (`document_liveness_unavailable`) avec un délai exponentiel et une variation aléatoire (par ex. 1 à 2 tentatives après 1 s / 3 s). Les appels en échec n'étant jamais facturés, réessayer après un `503` ne risque pas d'entraîner une double facturation.
- **Ne réessayez pas** en cas de `400`, `401`, `403`, `409`, `413` ou `422` : corrigez d'abord les données envoyées, la taille de l'image, le jeton ou le solde de crédits.
- Réglez le délai d'expiration de votre client HTTP sur au moins **`15 s`** pour les contrôles standard et **`30 s`** avec `includeForensicReport: true`.

---

## 6. Confidentialité, conservation des données et stockage des images

- **`saveImage: false` (par défaut)** : l'image du document est analysée uniquement en mémoire et n'est **jamais téléversée** vers le stockage d'objets.
- **`saveImage: true`** : l'image est téléversée vers un stockage d'objets privé **uniquement après la réussite de l'évaluation** (ce qui évite de laisser des données personnelles orphelines en cas d'erreur), selon la politique de [conservation des données](/verifik-fr/smartenroll/data-retention) de votre compte.
- **URL présignées privées** : les valeurs `imageUrl` stockées sont fournies sous forme d'URL présignées à durée limitée par `GET /v2/document-liveness` et `GET /v2/document-liveness/{id}`.
- **Droit à l'effacement** : appeler [`DELETE /v2/document-liveness/{id}`](/verifik-fr/resources/delete-a-document-liveness) supprime à la fois l'enregistrement en base de données et l'image stockée.
- **Isolation par client et par rôle (RBAC)** : les enregistrements sont strictement limités au client propriétaire (ou à l'`appRegistration` du flux actif). Les membres du personnel doivent disposer de l'autorisation `document-liveness` / SmartEnroll / SmartCheck pour exécuter des contrôles.

---

## 7. Utiliser la Vivacité des documents avec des agents IA (MCP)

Le serveur MCP hébergé de Verifik (`https://mcp.verifik.co/mcp`, avec authentification OAuth 2.1 ou Bearer) et le paquet local (`npx -y @verifik/mcp`) proposent des outils dédiés à la Vivacité des documents, avec validation complète du schéma et tarifs propres au compte :

- **`verifik_document_liveness`** : exécute la Vivacité des documents avec le `screenReplayCalibration` canonique, des calibrages par pipeline (`printedCopyCalibration`, `portraitSubstitutionCalibration`, `digitalManipulationCalibration`), des indicateurs de qualité (`ignoreDocumentCroppedValidation`, `ignoreColourLessValidation`), `saveImage`, `includeForensicReport` en option et `documentValidationId` pour relancer le contrôle sur un enregistrement SmartScan existant.
- **`verifik_list_document_liveness`**, **`verifik_get_document_liveness`** et **`verifik_delete_document_liveness`** : listez l'historique des contrôles, examinez les scores détaillés et l'analyse forensique, ou supprimez définitivement un enregistrement (`confirm: true`).
- Appelez d'abord gratuitement `verifik_account_status` et `verifik_get_feature` (`code: "document-liveness"`) pour confirmer le prix par document de votre plan actif et obtenir une approbation humaine avant d'exécuter des appels réels.

Consultez le [guide de configuration IA et MCP](/verifik-fr/ai/mcp) pour connecter Antigravity, Cursor, Claude Code, VS Code ou Zed.
