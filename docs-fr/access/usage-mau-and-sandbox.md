---
id: usage-mau-and-sandbox
title: Comptage MAU et Mode Sandbox
description: Suivez les utilisateurs actifs mensuels (MAU) dédupliqués, la consommation biométrique/step-up et le fonctionnement du mode sandbox sur api.verifik.co
slug: /access/usage-mau-and-sandbox
---

# Comptage MAU et Mode Sandbox

SmartAccess mesure l'utilisation via un moteur évolutif d'**utilisateurs actifs mensuels (MAU)** dédupliqués par `AuthUser._id` et par mois UTC (`YYYY-MM`). La section 2 explique précisément ce que fait — et ne fait pas — le mode sandbox sur `https://api.verifik.co`.

---

## 1. Comptage MAU dédupliqué

- **Aucun double comptage :** Qu'un utilisateur final se connecte par OTP e-mail, OTP téléphone, lien magique, Passkey FIDO2, OIDC, vivacité faciale ou HumanID Zero-Knowledge au cours du même mois de facturation, il est comptabilisé comme **1 MAU unique** (`AuthActiveUserPeriod`).
- **Suivi des MAU récurrents :** SmartAccess mesure séparément les **Returning MAU** (utilisateurs qui reviennent un jour calendaire UTC ultérieur après la création du compte) en plus du total de MAU uniques.
- **Compteurs additionnels biométrie et Step-Up :** Les authentifications par vivacité faciale / HumanID et les preuves Step-Up GA sont mesurées en toute transparence dans `live.biometricAddOnUses` et `live.stepUpCompleted`.

### Récupérer le résumé d'utilisation

```http
GET https://api.verifik.co/v3/auth/usage?project=YOUR_PROJECT_ID&period=2026-11
Authorization: Bearer <OPERATOR_JWT>
```

**Réponse :**

```json
{
  "data": {
    "period": "2026-11",
    "projectId": "YOUR_PROJECT_ID",
    "sandboxMode": false,
    "plan": {
      "name": "SmartAccess Free Tier (50k MAU)",
      "code": "smart_access_mau_free",
      "billingModel": "mau",
      "mauIncluded": 50000,
      "mauOveragePrice": 0.015,
      "biometricStepUpPrice": 0.07
    },
    "live": {
      "totalLogins": 42,
      "uniqueMau": 18,
      "returningMau": 11,
      "stepUpCompleted": 5,
      "biometricAddOnUses": 2,
      "overageMau": 0,
      "mauUtilizationPct": 0.04,
      "estimatedOverageUsd": 0.14
    },
    "humanId": {
      "activeUsers": 3,
      "checks": 0,
      "amount": 0.6
    },
    "sandbox": {
      "totalLogins": 14,
      "stepUpCompleted": 3,
      "biometricAddOnUses": 0
    }
  }
}
```

`humanId` indique le HumanID facturé par les connexions SmartAccess sur la période : `activeUsers` facturés par utilisateur actif, `checks` facturés à l'unité et `amount` en crédits. Les trois valent `0` lorsque rien n'a été facturé.

---

## 2. Mode Sandbox

### Connexions SmartAccess et projets de démonstration (`project.demoMode`)

Sur `https://api.verifik.co`, les connexions SmartAccess et les preuves Step-Up délivrent toujours de véritables codes et liens et comptent dans les MAU en direct. L'interrupteur sandbox SmartAccess (`POST /v3/auth/usage/sandbox-mode`) n'est pas disponible sur l'API publique : il renvoie `403 sandbox_mode_not_available_in_production`. Attendez-vous à ce que les compteurs `sandbox.*` de la réponse ci-dessus restent à `0`.

> **Projets démo et preuves Step-Up `sandbox: true` :** Les projets configurés avec `project.demoMode: true` en production émettent **`sandbox: true`** sur les défis Step-Up, les JWT de preuve, les réponses `verify` et les webhooks `auth.step_up_completed`, et **ignorent la correspondance faciale en direct et les contrôles de fraîcheur KYC**. Les backends de production doivent imposer **`sandbox !== true`** (via la valeur par défaut `allowSandbox: false` dans `@verifik/access` et `@verifik/access-nextjs`) afin de ne jamais accepter de preuves démo/sandbox pour des actions réelles en production.

### API de vérification

Pour tester les API de vérification sans consommer de crédits, passez votre compte en **mode sandbox** sur `https://api.verifik.co`. Il n'existe pas d'hôte distinct.

- Le mode sandbox correspond au drapeau `sandboxMode` dans les paramètres de votre compte (`/v2/client-settings`). Seul le propriétaire du compte ou un membre autorisé à gérer les clés API peut le modifier. Votre jeton existant suit cet état dès la requête suivante.
- Lorsqu'il est activé, les endpoints compatibles sandbox renvoient des données synthétiques au lieu d'interroger la source officielle, et **aucun crédit n'est déduit**. OCR Scan Studio, Scan Pro et Scan Agent font exception et restent facturés normalement.
- Numéros de documents de test : `10000001` à `10000010` renvoient des personnes synthétiques fixes (par exemple `10000001` correspond à MARIA ELENA LOPEZ GARCIA sur l'endpoint cédula Colombie). `90040401` renvoie `404 Record not found.` et `90050001` renvoie `500 Server error.`. Certains endpoints indiquent leurs propres valeurs de test sur leur page dédiée.
- Désactivez le mode sandbox avant la mise en production. Les requêtes en direct interrogent les sources officielles et sont facturées.
