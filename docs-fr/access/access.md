---
id: access
title: "API Access"
description: Authentification programmatique sans mot de passe par OTP e-mail, OTP téléphone (SMS/WhatsApp), Passkeys, liens magiques, HumanID Zero-Knowledge, outils Console DX et SDKs npm officiels
slug: /access
---

# API Access

L'**Access API** expose l'authentification SmartAccess par programmation afin que vous puissiez concevoir des écrans de connexion sur mesure, vérifier les sessions émises par les flux hébergés SmartAccess ou intégrer nos SDKs TypeScript et frameworks sans dépendance.

## URL de base et authentification

```text
https://api.verifik.co
```

Les endpoints publics d'initiation de connexion et de validation OTP/biométrique s'exécutent sur un **Project** et un **ProjectFlow** (`type: "login"`) configurés dans [Verifik SmartAccess](https://ai.verifik.co/smart-access/projects). Les endpoints protégés (vérification de session, API du portail libre-service et step-up déclenché côté serveur) nécessitent :

```text
Authorization: Bearer <your_token>
```

## Démarrage rapide et Console DX

Configurez visuellement votre projet sur [ai.verifik.co/smart-access/projects](https://ai.verifik.co/smart-access/projects) en moins de 30 secondes (sans DPO obligatoire à l'étape 0, activation unifiée **HumanID**, test callback `/smart-access-callback` en un clic, **Step-Up Playground interactif** et **inspecteur des journaux de connexion**) :

- **[Assistant de configuration Console et Playground](/verifik-fr/access/console-setup-and-playground)** — Présentation de l'assistant 30 secondes, du callback de test, du Step-Up Playground et de l'inspecteur `AppLogin`.
- **Créer un projet (API)** — [Créer un projet](/verifik-fr/resources/projects/projects-create)
- **Configurer un flux de connexion (`type: "login"`)** — [Mettre à jour un Project Flow](/verifik-fr/resources/project-flows/project-flows-update)
- **Configurer les webhooks** — [Intégration Webhook](/verifik-fr/resources/webhook-integration)
- **Explorer les App Logins** — [Présentation des App Logins](/verifik-fr/resources/app-logins)

### Guides et SDKs SmartAccess v3

- **[SDKs SmartAccess (`/access/sdks`)](/verifik-fr/access/sdks)** — Guides modulaires pour [`@verifik/access`](/verifik-fr/access/sdks/core), [`@verifik/access-react`](/verifik-fr/access/sdks/react), [`@verifik/access-nextjs`](/verifik-fr/access/sdks/nextjs) et [`@verifik/access-angular`](/verifik-fr/access/sdks/angular).
- **[OAuth 2.0 / OIDC et JWKS ES256](/verifik-fr/access/oidc-and-jwks)** — Authorization Code + PKCE (`S256`), JWKS ES256 tournants, rotation des jetons de rafraîchissement avec détection de réutilisation, UserInfo, Revoke, Introspect et déconnexion initiée par le RP.
- **[Passkeys, liens magiques et MFA TOTP](/verifik-fr/access/passkeys-magic-links-mfa)** — Passkeys FIDO2/WebAuthn, liens magiques à usage unique liés au même navigateur et MFA via application RFC 6238.
- **[Portail de sécurité hébergé et API libre-service](/verifik-fr/access/security-portal)** — Portail utilisateur hébergé `/account/security`, gestion autonome des Passkeys et AuthSessions, gestion TOTP et isolation par frontière de jeton utilisateur.
- **[Utilisateurs Auth, sessions et webhooks signés](/verifik-fr/access/users-sessions-webhooks)** — Annuaire `AuthUser` unifié, effacement RGPD, politiques `AuthSession` côté serveur et webhooks `auth.*` signés HMAC-SHA256 (`X-Verifik-Signature`).
- **[Protection anti-bots/fraude et Mode Attaque](/verifik-fr/access/bot-protection-and-attack-mode)** — Bouclier de risque à 6 politiques, liste noire persistante d'appareils et Mode Attaque en un clic (`1h / 6h / 24h`).
- **[API d'authentification Step-Up GA](/verifik-fr/access/step-up-authentication)** et **[Méthodes de vérification Step-Up](/verifik-fr/access/step-up-methods)** — Défis liés à l'action à sécurité intégrée (fail-closed) sur 5 facteurs (`passkey`, `totp`, `face_liveness`, `human_id`, `kyc`) avec jetons de preuve ES256 JWKS.
- **[Comptage MAU et Mode Sandbox](/verifik-fr/access/usage-mau-and-sandbox)** — Suivi mensuel dédupliqué des MAU (`GET /v3/auth/usage`) et fonctionnement du mode sandbox sur `api.verifik.co`.

---

## Enveloppe de réponse et sémantique d'erreur

Les réponses de l'API Verifik renvoient une enveloppe standard contenant `data`, `signature` et `id` :

```json
{
  "id": "VERIFIK_REQUEST_ID",
  "data": { "...": "..." },
  "signature": {
    "dateTime": "November 29, 2026 8:00 PM",
    "message": "Certified by Verifik.com"
  }
}
```

### Limitation de débit et protection contre la force brute

Les endpoints publics d'authentification appliquent des limites de débit par fenêtre glissante et un verrouillage après échecs OTP :

- **HTTP `402` (`insufficient_credits`)** : Les crédits du propriétaire du projet ne couvrent pas un code envoyé par e-mail, SMS ou WhatsApp. Rien n'est envoyé.
- **HTTP `403` (`otp_does_not_match`)** : Code OTP invalide soumis (tentatives 1 à 4).
- **HTTP `429` (`Too many requests. Try again later.`)** : Enregistrement de validation verrouillé (`status: "failed"`) et identifiant bloqué pendant 1 heure après 5 tentatives OTP erronées consécutives.
- **HTTP `429` (`otp_resend_cooldown`)** : Renvoi d'OTP e-mail demandé avant la fin du délai de carence de 60 secondes.
- **HTTP `429` (`RATE_LIMIT_EXCEEDED`)** : Seuil de requêtes dépassé ; consultez l'en-tête de réponse `Retry-After`.

---

## 1. Authentification par OTP e-mail

Tutoriel complet étape par étape : [Exemple d'accès par e-mail](/verifik-fr/resources/email-access-example).

### Envoyer un OTP e-mail

```http
POST https://api.verifik.co/v2/email-validations
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "type": "login",
  "validationMethod": "verificationCode",
  "language": "fr"
}
```

### Valider un OTP e-mail

```http
POST https://api.verifik.co/v2/email-validations/validate
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "otp": "123456"
}
```

En cas de succès, `data` renvoie `{ emailValidation, appLogin, token, showFaceLivenessRecommendation }`. Si `requireBiometricStepUp` est activé sur le flux, `data.stepUpRequired` vaut `true` et `data.token` est strictement limité à la finalisation du step-up biométrique via `POST /v2/biometric-validations/app-login`.

---

## 2. Authentification par OTP téléphone (SMS et WhatsApp)

### Envoyer un OTP téléphone

```http
POST https://api.verifik.co/v2/phone-validations
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "countryCode": "+1",
  "phone": "5550100",
  "type": "login",
  "validationMethod": "verificationCode",
  "phoneGateway": "whatsapp",
  "language": "fr"
}
```

`phoneGateway` accepte `"sms"`, `"whatsapp"` ou `"both"` (selon la configuration de votre flux de projet).

### Valider un OTP téléphone

```http
POST https://api.verifik.co/v2/phone-validations/validate
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "countryCode": "+1",
  "phone": "5550100",
  "otp": "123456"
}
```

---

## 3. Authentification biométrique par vivacité faciale

:::caution Retiré
La connexion par visage sans HumanID est retirée et remplacée par la [connexion avec HumanID](#human-id-login). La configuration de SmartAccess ne la propose plus : ne créez pas de nouvelles intégrations avec elle. L'API ne l'accepte encore que dans les projets où elle est activée. Dans les autres, la création de la session de vivacité répond `404` (`Project_not_found_or_featured_disabled`). Le facteur `face_liveness` de l'[authentification Step-Up](/verifik-fr/access/step-up-authentication) n'est pas concerné.
:::

La connexion par vivacité faciale effectue une détection passive de vivacité et une reconnaissance faciale 1:N sur les collections liées au projet.

### Étape 1 : Créer une session de vivacité

- **Connexion biométrique autonome (publique) :** `POST https://api.verifik.co/v2/biometric-validations`
- **Step-up biométrique après OTP (nécessite le JWT step-up/login) :** `POST https://api.verifik.co/v2/biometric-validations/app-login` — [Créer une validation biométrique App Login](/verifik-fr/resources/create-an-app-login-biometric-validation)

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "type": "login"
}
```

Renvoie un `token` de session de vivacité de courte durée utilisé à l'étape 2.

### Étape 2 : Valider le selfie en direct

`POST https://api.verifik.co/v2/biometric-validations/validate` (avec `Authorization: Bearer <liveness_session_token>`) — [Valider une validation biométrique App Login](/verifik-fr/resources/validate-an-app-login-biometric-validation).

```json
{
  "image": "<BASE64_SELFIE_IMAGE>",
  "os": "WEB"
}
```

---

## 4. Connexion HumanID Zero-Knowledge (biométrie cryptographique 1:1) {#human-id-login}

Lorsque votre projet SmartAccess a une source HumanID liée et active, les utilisateurs peuvent se connecter via un déchiffrement de preuve biométrique 1:1 sans stockage central de modèles biométriques. La source est un projet **SmartEnroll** pour les personnes avec HumanID activé, qui compte dès que **Connexion avec HumanID** est activée dans votre projet SmartAccess, ou un projet **HumanAuthn**. Un projet en mode démo ne peut pas être la source. Consultez [comment la choisir](/verifik-fr/access/console-setup-and-playground#human-id-source). Un projet sans cette source, ou dont la connexion HumanID est désactivée, répond `403` (`human_id_login_not_configured`) sur les endpoints de connexion HumanID.

### Amorçage optionnel de session pré-authentification

```http
POST https://api.verifik.co/v2/app-logins/human-id/session
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_SMARTACCESS_PROJECT_ID",
  "identifier": "alex@example.com"
}
```

Renvoie un `sessionCode` à usage unique valable 5 minutes pour le transfert vers l'application hôte.

### S'authentifier avec la preuve HumanID + selfie en direct

```http
POST https://api.verifik.co/v2/app-logins/human-id
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_SMARTACCESS_PROJECT_ID",
  "faceBase64": "<BASE64_SELFIE_IMAGE>",
  "identifier": "alex@example.com"
}
```

Pour les flux sans stockage (`storage: "none"`) avec `allowDirectHumanIdInput: true`, fournissez `humanId` ou `qrImageBase64` (ou `sessionCode` issu de `/human-id/session`) à la place de `identifier`.

### Erreurs de connexion HumanID

- **HTTP `401` (`biometric_validation_failed`)**: Le HumanID n'a pas pu être ouvert avec ce selfie, ou aucune inscription correspondante n'a été trouvée. Non facturé.
- **HTTP `402` (`insufficient_credits`)**: Les crédits du propriétaire du projet ne couvrent pas la connexion.
- **HTTP `403` (`human_id_login_not_configured`)**: Le projet n'a pas de source HumanID liée et active, ou la connexion HumanID est désactivée.
- **HTTP `403` (`registration_not_completed`)**: L'inscription correspondante n'est pas terminée.
- **HTTP `403` (`human_id_contact_not_verified`)**: L'inscription correspondante n'a ni e-mail ni téléphone que la personne a confirmé avec un code qui lui a été envoyé. Un code confirmé en mode démo, une valeur simplement collectée ou une valeur modifiée ensuite par votre équipe ne comptent pas.
- **HTTP `429` (`human_id_check_limit_reached`)**: En mode par vérification, la personne a atteint 10 vérifications facturées en une heure.

---

## 5. Vérifier une session AppLogin active

Vérifiez toujours le `token` renvoyé sur votre backend avant d'accorder l'accès utilisateur :

```bash
curl -X GET "https://api.verifik.co/v2/app-logins/session" \
  -H "Authorization: Bearer <APP_LOGIN_TOKEN>"
```

Renvoie l'enregistrement complet `AppLogin`, la provenance (`sourceType`, `sourceProject`, `appRegistration`) et les détails de validation liés. Les jetons avec `stepUpPending: true` (`status: "pending_biometric"`) sont rejetés avec `403:biometric_step_up_required` tant que le step-up biométrique n'est pas finalisé.
