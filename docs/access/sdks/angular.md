---
id: angular
title: Angular SDK (@verifik/access-angular)
description: Angular 17+ standalone provider, VERIFIK_ACCESS_CONFIG, signal-based VerifikAccessService, functional route guards, and origin-restricted verifikAuthInterceptor
slug: /access/sdks/angular
---

# Angular SDK (`@verifik/access-angular`)

`@verifik/access-angular` provides standalone Angular 17+ dependency injection, readonly **Angular Signals**, functional route guards (`CanActivateFn`), and an origin-restricted HTTP interceptor powered by [`@verifik/access`](/access/sdks/core). Requires `@angular/core`, `@angular/common`, and `@angular/router` (`>= 17.0.0`).

```bash
npm install @verifik/access @verifik/access-angular
```

---

## Exported API

| Export | Description |
| --- | --- |
| `provideVerifikAccess(config)` | Registers `VERIFIK_ACCESS_CONFIG` and `VerifikAccessService` in `ApplicationConfig` or `TestBed` |
| `VERIFIK_ACCESS_CONFIG` | InjectionToken holding `VerifikAngularConfig` |
| `VerifikAccessService` | Signal-based service for OIDC PKCE, Step-Up Auth, Passkeys, and Sessions |
| `verifikAuthGuard` | Functional `CanActivateFn` checking `service.isAuthenticated()`, redirecting to `loginRedirectRoute` with `?returnUrl=` |
| `verifikStepUpGuard(action, options?)` | Functional guard factory enforcing both authentication and `service.hasVerifiedStepUp(action, options.maxAgeSeconds)` |
| `verifikAuthInterceptor` | Functional `HttpInterceptorFn` attaching `Authorization: Bearer <token>` **only** to trusted relative paths and validated `apiOrigins` / `allowedOrigins` |
| `isTrustedVerifikApiRequest(url, config)` | Origin-strict check backing `verifikAuthInterceptor` |
| `runInVerifikInjectionContext(injector, fn)` | Helper for running injection-scoped calls outside components |

---

## 1. Standalone App Configuration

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

### Origin-Restricted `verifikAuthInterceptor`

`verifikAuthInterceptor` never attaches `Authorization: Bearer` headers to arbitrary third-party URLs or spoofed subdomains:
- Relative `/` paths (excluding protocol-relative `//` and `/\`) are permitted when `allowRelativeApiUrls !== false`.
- Absolute URLs are validated with strict `validateOrigin()` against `apiOrigins` / `allowedOrigins` (defaulting to `[config.baseUrl || "https://api.verifik.co"]`).
- Requests that already carry an `Authorization` header are left untouched.

---

## 2. `VerifikAccessService` Signals & Methods

### Readonly Signals

- `user` (`VerifikUser | null`)
- `isAuthenticated` (`boolean`, computed)
- `isLoading` (`boolean`)
- `error` (`Error | null`)
- `stepUpGrants` (`Record<string, StepUpGrantRecord>`)
- `passkeys` (`PasskeyCredentialRecord[]`)
- `sessions` (`AuthSessionRecord[]`)

### Methods

- **Auth & Tokens:** `login(options?)`, `handleCallback(urlOrParams?, options?)`, `refreshSession()`, `logout(options?)`, `getAccessToken()`, `getAccessTokenSync()`, `setAccessToken(token, user?)`
- **Step-Up Auth:** `createStepUpChallenge(params, operatorToken?)`, `createSelfChallenge(actionType, options?, accessToken?)`, `startSelfStepUp(actionType, options?)`, `inspectStepUpChallenge(challengeId, accessToken?)`, `completeStepUpChallenge(challengeId, payload, accessToken?)`, `triggerStepUp(options)`, `hasVerifiedStepUp(action, maxAgeSeconds?)`, `recordStepUpGrant(grant)` (Step-Up results and `StepUpGrantRecord` surface `sandbox?: boolean`; `403 step_up_required` errors expose `error.actionType`)
- **Passkeys:** `listPasskeys(query?, accessToken?)`, `registerPasskey(options?)` (accepts `stepUpProof`), `authenticateWithPasskey(options?)`, `renamePasskey(id, deviceName, accessToken?)`, `deletePasskey(id, optionsOrAccessToken?, accessToken?)` (accepts `{ stepUpProof }`; automatically syncs password managers via `safeSignalAllAcceptedCredentials`)
- **Sessions:** `listSessions(query?, accessToken?)`, `revokeSession(sessionId, reason?, accessToken?)`, `revokeAllSessions(options?, accessToken?)` (accepts `{ stepUpProof }`)

```ts
// dashboard.component.ts
import { Component, inject } from "@angular/core";
import { VerifikAccessService } from "@verifik/access-angular";

@Component({
  selector: "app-dashboard",
  standalone: true,
  template: `
    @if (auth.isAuthenticated()) {
      <p>Signed in as {{ auth.user()?.email }}</p>
      <button type="button" (click)="approveTransfer()">Approve Wire Transfer</button>
      <button type="button" (click)="auth.logout({ redirect: true })">Sign out</button>
    } @else {
      <button type="button" (click)="auth.login()">Sign in with Verifik</button>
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
