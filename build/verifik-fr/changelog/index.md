# Journal des modifications API et MCP

> Chronologie des nouveautés Verifik — API de vérification, Document Liveness, Biométrie, SmartReports, SmartAccess OIDC/Passkeys, Verifik MCP et couverture internationale.

> Canonical docs: https://docs.verifik.co/verifik-fr/changelog/
const palettes = {
    api: { accent: "#3b82f6", bg: "rgba(59, 130, 246, 0.14)", border: "rgba(59, 130, 246, 0.34)" },
    biometrics: { accent: "#10b981", bg: "rgba(16, 185, 129, 0.14)", border: "rgba(16, 185, 129, 0.34)" },
    liveness: { accent: "#8b5cf6", bg: "rgba(139, 92, 246, 0.15)", border: "rgba(139, 92, 246, 0.36)" },
    mcp: { accent: "#f59e0b", bg: "rgba(245, 158, 11, 0.14)", border: "rgba(245, 158, 11, 0.36)" },
    coverage: { accent: "#0ea5e9", bg: "rgba(14, 165, 233, 0.14)", border: "rgba(14, 165, 233, 0.34)" },
  };
  const p = palettes[kind] || palettes.api;
  return (

      {children}

  );
};

# Journal des modifications API et MCP

Suivez les nouveaux endpoints de vérification, les avancées anti-usurpation biométrique, l'orchestration SmartReports et les outils pour agents IA déployés sur la plateforme Verifik.

Les dates correspondent à la première publication de chaque page dans cette documentation.

---

## Décembre 2026 — Documentation native agents IA, Skills et laboratoire de calibration

MCP
Document Liveness
API

- **Infrastructure de documentation native IA** : Publication de [`skill.md`](/skill.md), [`llms.txt`](/llms.txt), [`openapi.json`](/openapi.json) et des [Agent Skills](/verifik-fr/ai/skills/) modulaires pour que les agents IA lisent des miroirs Markdown propres et des schémas exacts sans bruit HTML.
- **Simulateur interactif Document Liveness** : Lancement du [Laboratoire de calibration Document Liveness](/verifik-fr/demos/) dans le navigateur pour tester les seuils `SOFT` / `REGULAR` / `HARD` et les réponses forensiques IA avant tout appel en production.
- **Prompts MCP ciblés par pays** : Ajout de boutons de copie de prompts MCP en un clic pour 51 pays et 2 portées régionales/mondiales dans [SmartCheck](/verifik-fr/smartcheck/).

---

## Décembre 2026 — Document Liveness v2 et rapport forensique IA

Document Liveness
Biométrie
API

- **Quatre pipelines anti-usurpation indépendants** : `POST /v2/document-liveness` (documenté depuis novembre 2025) couvre **relecture d'écran**, **photocopie imprimée**, **substitution de portrait** et **manipulation numérique** en une seule requête ([Créer une validation Document Liveness](/verifik-fr/resources/create-a-document-liveness/)).
- **Calibration par pipeline (`SOFT` / `REGULAR` / `HARD`)** : Seuils configurables indépendamment (`0.35` / `0.50` / `0.70`) et contrôles d'avertissement de recadrage et de niveaux de gris (`ignoreDocumentCroppedValidation`, `ignoreColourLessValidation`).
- **`includeForensicReport` optionnel** : Activez l'objet structuré `forensicAnalysis` (`summary`, `suspiciousRegions`, `visualIndicators`, `recommendation`) sans frais supplémentaires ; vous payez les pipelines activés.
- **Crédits restitués si la source ne répond pas** : si Verifik ne peut pas interroger la source principale (erreurs de validation, `503`, timeouts), les crédits sont restitués et l'appel coûte `0 $`. Une fois la vérification demandée à la source, les crédits sont facturés.

---

## Décembre 2026 — Serveur MCP public (`mcp.verifik.co`) et `@verifik/mcp`

MCP
API

- **MCP Streamable HTTP hébergé** : Lancement de `https://mcp.verifik.co/mcp` avec isolation par jeton Bearer par requête pour Claude Code, Cursor, VS Code et clients MCP personnalisés ([Guide IA et MCP](/verifik-fr/ai/mcp/)).
- **Package stdio local (`@verifik/mcp`)** : Exécutez `npx -y @verifik/mcp` en local avec découverte automatique du catalogue au démarrage.
- **Outils de découverte gratuits** : Introduction de `verifik_list_catalog` et `verifik_get_feature` afin que les agents inspectent paramètres, types de documents autorisés et coûts en crédits avant de demander une approbation humaine.

---

## Décembre 2026 — Couverture 51 pays

Couverture pays

- **Couverture mondiale et LATAM** : Extension de la documentation à **51 pays et territoires** plus **2 portées régionales/mondiales (LATAM et Global)** répartis sur **240+ pages de vérification** en Identité, Entreprises (KYB), Véhicules, Conducteurs, Antécédents, Santé, Juridique et Élections ([Catalogue SmartCheck](/verifik-fr/smartcheck/)).

---

## Novembre 2026 — Fournisseur OIDC SmartAccess, Passkeys FIDO2 et MFA TOTP

API
Biométrie

- **OAuth 2.0 / OIDC standard** : Ajout de `/.well-known/openid-configuration`, clés JWKS ES256 tournantes (`/.well-known/jwks.json`), Authorization Code + PKCE (`S256`) et rotation des refresh tokens ([OIDC et JWKS](/verifik-fr/access/oidc-and-jwks/)).
- **Passkeys FIDO2 / WebAuthn et TOTP RFC 6238** : Ajout de Passkeys matérielles Face ID / Touch ID / Windows Hello (`acr: "aal2"`), liens magiques à usage unique et MFA TOTP avec 10 codes de récupération ([Passkeys, liens magiques et MFA TOTP](/verifik-fr/access/passkeys-magic-links-mfa/)).
- **Répertoire d'utilisateurs unifié et webhooks signés** : API de cycle de vie utilisateur par projet, effacement RGPD, politiques de session et webhooks `auth.*` signés HMAC-SHA256 ([Utilisateurs, sessions et webhooks](/verifik-fr/access/users-sessions-webhooks/)).

---

## Novembre 2026 — API SmartReports Headless et moteur PDF Puppeteer

API
Couverture pays

- **Exécution tout-en-un (`POST /v2/smart-reports/run`)** : Exécutez des préréglages multi-étapes (`systemKey` ou `batchConfigurationId`), calculez `verificationScore`, générez des dossiers HTML/PDF via Puppeteer ou PDFKit, envoyez des e-mails et déclenchez des webhooks en un appel ([Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report/)).
- **Bascule synchrone-asynchrone automatique** : Les petits lots (`≤ 5` lignes) répondent en synchrone sous 90 s (`200 OK`), tandis que les lots plus volumineux basculent automatiquement en `202 Accepted` avec suivi et webhook.
- **Extension des registres professionnels de Colombie** : Ajout de la documentation dédiée pour CPAE, SST, génie chimique, licences électriques/mécaniques et la vigence de la cédula (Registraduría).

---

## Août 2026 — Guide des exigences d'image faciale

Biométrie

- **Guide d'exigences PAD facial iBeta Niveau 2** : Publication des règles détaillées de qualité de capture (`224×224` px, distance interpupillaire `≥ 80 px`, tolérance de pose `±30°`) et des codes de rejet ([Exigences d'image faciale](/verifik-fr/biometrics/face-image-requirements/)).
