---
id: index
title: SDKs SmartAccess
description: SDK TypeScript officiel sans dépendance et intégrations de frameworks pour SmartAccess OIDC + PKCE, JWKS ES256, Passkeys WebAuthn, authentification Step-Up 5 facteurs, sessions et MFA TOTP
slug: /access/sdks
---

# SDKs SmartAccess (`@verifik/access*`)

Intégrez l'authentification sans mot de passe SmartAccess, les Passkeys FIDO2/WebAuthn, l'authentification Step-Up à 5 facteurs liée à l'action, la gestion autonome des sessions et la MFA TOTP RFC 6238 grâce à nos packages npm modulaires.

## Matrice comparative des packages

| Paquet | Environnement et prérequis | Capacités principales | Guide |
| --- | --- | --- | --- |
| [`@verifik/access`](/verifik-fr/access/sdks/core) | Navigateur, Node.js >= 18, Edge (`0` dépendance runtime) | `VerifikAccessClient`, OIDC + PKCE (`S256`), JWKS ES256 hors ligne, Passkeys + `conditionalGet`, Step-Up 5 méthodes + `launchStepUp`, Sessions, MFA TOTP, `validateOrigin` | [SDK Core →](/verifik-fr/access/sdks/core) |
| [`@verifik/access-react`](/verifik-fr/access/sdks/react) | React `>= 18.0.0` (18 / 19) | `VerifikAccessProvider`, `useVerifikAuth()`, `useStepUp()`, `usePasskeys()`, `useSessions()`, `SignInButton`, `StepUpGuard` | [SDK React →](/verifik-fr/access/sdks/react) |
| [`@verifik/access-nextjs`](/verifik-fr/access/sdks/nextjs) | Next.js `>= 14.0.0`, App Router et Edge | BFF `createVerifikAuthHandlers`, Edge `createVerifikMiddleware`, `getServerSession`, `requireStepUp`, cookies chiffrés `__Host-` AES-GCM, contrôles CSRF | [SDK Next.js →](/verifik-fr/access/sdks/nextjs) |
| [`@verifik/access-angular`](/verifik-fr/access/sdks/angular) | Angular `>= 17.0.0`, composants autonomes et Signals | `provideVerifikAccess`, `VERIFIK_ACCESS_CONFIG`, `VerifikAccessService` basé sur Signals, `verifikAuthGuard`, `verifikStepUpGuard`, `verifikAuthInterceptor` | [SDK Angular →](/verifik-fr/access/sdks/angular) |

---

## Points forts sécurité et taille de bundle

- **Cœur ~9,2 Ko minifié + gzippé :** `@verifik/access` est livré avec **zéro dépendance d'exécution** (`9 194` octets en bundle ESM gzippé), s'appuyant sur Web Crypto standard (`crypto.subtle` ECDSA P-256) et `fetch` sur navigateur, Node.js 18+ et Edge.
- **OIDC + PKCE (`S256`) conforme aux standards :** Cycle automatique `state`, `nonce` et `code_verifier` `S256`, plus vérification hors ligne de signature JWKS **ES256** (`P-256`) pour les jetons `id_token` et les preuves `verifik.step_up+jwt`.
- **Hygiène stricte des origines et redirections :** `validateOrigin` et `isSafeRedirectUrl` bloquent l'usurpation d'origine `postMessage` et les redirections ouvertes ; `@verifik/access-nextjs` scelle les sessions dans des cookies AES-GCM `__Host-` `HttpOnly; SameSite=Lax; Secure` avec contrôle CSRF `Origin` / `Sec-Fetch-Site` ; `@verifik/access-angular` n'ajoute l'en-tête Bearer qu'aux chemins relatifs `/` et aux `apiOrigins` validées.
- **Prêt pour WebAuthn Level 3 et Signal API :** Prend en charge `PublicKeyCredential.getClientCapabilities()` (`conditionalGet`), `parseRequestOptionsFromJSON` / `parseCreationOptionsFromJSON` avec repli Base64URL, et la synchronisation automatique des gestionnaires de mots de passe via `signalUnknownCredential` / `signalAllAcceptedCredentials` avec le `rpId` renvoyé par le serveur.

---

## Installation rapide

### Core TypeScript / JavaScript (`@verifik/access`)

```bash
npm install @verifik/access
```

### React (`@verifik/access-react`)

```bash
npm install @verifik/access @verifik/access-react
```

### Next.js App Router et Edge (`@verifik/access-nextjs`)

```bash
npm install @verifik/access @verifik/access-nextjs
```

### Angular 17+ Standalone (`@verifik/access-angular`)

```bash
npm install @verifik/access @verifik/access-angular
```

---

## Choisissez votre guide SDK

- **[Core SDK (`@verifik/access`)](/verifik-fr/access/sdks/core)** — Initialisation du client, OIDC + PKCE (`S256`), JWKS ES256 hors ligne, Passkeys, Step-Up 5 méthodes, sessions libre-service et MFA TOTP, `validateOrigin`, `VerifikAccessError` et adaptateurs `StorageAdapter`.
- **[React SDK (`@verifik/access-react`)](/verifik-fr/access/sdks/react)** — Fournisseur de contexte, hooks auth/step-up/passkey/sessions, `SignInButton` et `StepUpGuard`.
- **[Next.js SDK (`@verifik/access-nextjs`)](/verifik-fr/access/sdks/nextjs)** — Gestionnaires de routes BFF, Edge Middleware, assistants de session serveur, cookies scellés AES-GCM `__Host-` et protection CSRF/open-redirect.
- **[Angular SDK (`@verifik/access-angular`)](/verifik-fr/access/sdks/angular)** — `provideVerifikAccess`, `VerifikAccessService` basé sur Signals, gardes fonctionnels auth et step-up, et `verifikAuthInterceptor` restreint par origine.

Vous cherchez les endpoints REST bas niveau ou d'autres langages ? Consultez [Access API](/verifik-fr/access), [OIDC et JWKS ES256](/verifik-fr/access/oidc-and-jwks), [API d'authentification Step-Up GA](/verifik-fr/access/step-up-authentication) et [Portail de sécurité hébergé](/verifik-fr/access/security-portal).
