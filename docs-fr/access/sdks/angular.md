---
id: angular
title: "SDK Angular (@verifik/access-angular)"
sidebar_label: "SDK Angular (@verifik/access-angular)"
description: Fournisseur autonome Angular 17+, VERIFIK_ACCESS_CONFIG, VerifikAccessService basé sur Signals, gardes de route fonctionnels et verifikAuthInterceptor restreint par origine
slug: /access/sdks/angular
---

# SDK Angular (`@verifik/access-angular`)

`@verifik/access-angular` fournit l'injection de dépendances autonome Angular 17+, des **Angular Signals** en lecture seule, des gardes de route fonctionnels (`CanActivateFn`) et un intercepteur HTTP restreint par origine basés sur [`@verifik/access`](/verifik-fr/access/sdks/core). Requiert `@angular/core`, `@angular/common` et `@angular/router` (`>= 17.0.0`).

```bash
npm install @verifik/access @verifik/access-angular
```

---

## API exportée

| Export | Description |
| --- | --- |
| `provideVerifikAccess(config)` | Enregistre `VERIFIK_ACCESS_CONFIG` et `VerifikAccessService` dans `ApplicationConfig` ou `TestBed` |
| `VERIFIK_ACCESS_CONFIG` | InjectionToken contenant `VerifikAngularConfig` |
| `VerifikAccessService` | Service basé sur Signals pour OIDC PKCE, Step-Up Auth, Passkeys et Sessions |
| `verifikAuthGuard` | `CanActivateFn` fonctionnel vérifiant `service.isAuthenticated()`, redirigeant vers `loginRedirectRoute` avec `?returnUrl=` |
| `verifikStepUpGuard(action, options?)` | Fabrique de garde fonctionnel exigeant l'authentification et `service.hasVerifiedStepUp(action, options.maxAgeSeconds)` |
| `verifikAuthInterceptor` | `HttpInterceptorFn` fonctionnel ajoutant `Authorization: Bearer <token>` **uniquement** vers les chemins relatifs de confiance et les `apiOrigins` / `allowedOrigins` validées |
| `isTrustedVerifikApiRequest(url, config)` | Contrôle strict d'origine utilisé par `verifikAuthInterceptor` |
| `runInVerifikInjectionContext(injector, fn)` | Assistant pour exécuter des appels liés à l'injecteur hors des composants |

---

## 1. Configuration d'application autonome (Standalone)

```ts
// app.config.ts
import { ApplicationConfig } from "@angular/core";
import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { provideRouter } from "@angular/router";
import {
  provideVerifikAccess,
  verifikAuthInterceptor,
  verifikAuthGuard,
  verifikStepUpGuard,
} from "@verifik/access-angular";

export const appConfig: ApplicationConfig = {
  providers: [
    provideVerifikAccess({
      baseUrl: "https://api.verifik.co",
      accessAppUrl: "https://access.verifik.co",
      clientId: "sa_client_YOUR_CLIENT_ID",
      redirectUri: "https://your-app.example.com/callback",
      apiOrigins: ["https://api.verifik.co", "https://backend.example.com"],
      loginRedirectRoute: "/login",
      stepUpRedirectRoute: "/step-up",
    }),
    provideHttpClient(withInterceptors([verifikAuthInterceptor])),
    provideRouter([
      {
        path: "dashboard",
        canActivate: [verifikAuthGuard],
        loadComponent: () => import("./dashboard.component"),
      },
      {
        path: "transfer",
        canActivate: [verifikStepUpGuard("wire_transfer", { maxAgeSeconds: 300 })],
        loadComponent: () => import("./transfer.component"),
      },
    ]),
  ],
};
```

### `verifikAuthInterceptor` restreint par origine

`verifikAuthInterceptor` n'attache jamais d'en-tête `Authorization: Bearer` à des URL tierces arbitraires ni à des sous-domaines usurpés :
- Les chemins relatifs `/` (à l'exclusion des chemins relatifs au protocole `//` et `/\`) sont autorisés lorsque `allowRelativeApiUrls !== false`.
- Les URL absolues sont validées via `validateOrigin()` strict par rapport à `apiOrigins` / `allowedOrigins` (`[config.baseUrl || "https://api.verifik.co"]` par défaut).
- Les requêtes possédant déjà un en-tête `Authorization` restent inchangées.

---

## 2. Signals et méthodes de `VerifikAccessService`

### Signals en lecture seule

- `user` (`VerifikUser | null`)
- `isAuthenticated` (`boolean`, calculé)
- `isLoading` (`boolean`)
- `error` (`Error | null`)
- `stepUpGrants` (`Record<string, StepUpGrantRecord>`)
- `passkeys` (`PasskeyCredentialRecord[]`)
- `sessions` (`AuthSessionRecord[]`)

### Méthodes

- **Auth et jetons :** `login(options?)`, `handleCallback(urlOrParams?, options?)`, `refreshSession()`, `logout(options?)`, `getAccessToken()`, `getAccessTokenSync()`, `setAccessToken(token, user?)`
- **Step-Up Auth :** `createStepUpChallenge(params, operatorToken?)`, `createSelfChallenge(actionType, options?, accessToken?)`, `startSelfStepUp(actionType, options?)`, `inspectStepUpChallenge(challengeId, accessToken?)`, `completeStepUpChallenge(challengeId, payload, accessToken?)`, `triggerStepUp(options)`, `hasVerifiedStepUp(action, maxAgeSeconds?)`, `recordStepUpGrant(grant)` (les résultats et `StepUpGrantRecord` exposent `sandbox?: boolean` ; les erreurs `403 step_up_required` exposent `error.actionType`)
- **Passkeys :** `listPasskeys(query?, accessToken?)`, `registerPasskey(options?)` (accepte `stepUpProof`), `authenticateWithPasskey(options?)`, `renamePasskey(id, deviceName, accessToken?)`, `deletePasskey(id, optionsOrAccessToken?, accessToken?)` (accepte `{ stepUpProof }` ; synchronise automatiquement les gestionnaires de mots de passe via `safeSignalAllAcceptedCredentials`)
- **Sessions :** `listSessions(query?, accessToken?)`, `revokeSession(sessionId, reason?, accessToken?)`, `revokeAllSessions(options?, accessToken?)` (accepte `{ stepUpProof }`)

```ts
// dashboard.component.ts
import { Component, inject } from "@angular/core";
import { VerifikAccessService } from "@verifik/access-angular";

@Component({
  selector: "app-dashboard",
  standalone: true,
  template: `
    @if (auth.isAuthenticated()) {
      <p>Connecté en tant que {{ auth.user()?.email }}</p>
      <button type="button" (click)="approveTransfer()">Approuver le virement</button>
      <button type="button" (click)="auth.logout({ redirect: true })">Se déconnecter</button>
    } @else {
      <button type="button" (click)="auth.login()">Se connecter avec Verifik</button>
    }
  `,
})
export class DashboardComponent {
  readonly auth = inject(VerifikAccessService);

  async approveTransfer() {
    await this.auth.triggerStepUp({
      challengeId: "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
      action: "wire_transfer",
      mode: "popup",
    });
  }
}
```
