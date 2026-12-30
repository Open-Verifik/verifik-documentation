---
id: angular
title: SDK Angular (@verifik/access-angular)
sidebar_label: "SDK Angular (@verifik/access-angular)"
description: Proveedor standalone para Angular 17+, VERIFIK_ACCESS_CONFIG, VerifikAccessService basado en Signals, guards funcionales de rutas e interceptor verifikAuthInterceptor acotado por origen
slug: /acceso/sdks/angular
---

# SDK Angular (`@verifik/access-angular`)

`@verifik/access-angular` ofrece inyección de dependencias standalone para Angular 17+, **Angular Signals** de solo lectura, guards funcionales de rutas (`CanActivateFn`) y un interceptor HTTP acotado por origen impulsado por [`@verifik/access`](/verifik-es/acceso/sdks/core). Requiere `@angular/core`, `@angular/common` y `@angular/router` (`>= 17.0.0`).

```bash
npm install @verifik/access @verifik/access-angular
```

---

## API Exportada

| Exportación | Descripción |
| --- | --- |
| `provideVerifikAccess(config)` | Registra `VERIFIK_ACCESS_CONFIG` y `VerifikAccessService` en `ApplicationConfig` o `TestBed` |
| `VERIFIK_ACCESS_CONFIG` | InjectionToken que contiene `VerifikAngularConfig` |
| `VerifikAccessService` | Servicio basado en Signals para OIDC PKCE, Step-Up Auth, Passkeys y Sesiones |
| `verifikAuthGuard` | `CanActivateFn` funcional que verifica `service.isAuthenticated()`, redirigiendo a `loginRedirectRoute` con `?returnUrl=` |
| `verifikStepUpGuard(action, options?)` | Fábrica de guard funcional que exige autenticación y `service.hasVerifiedStepUp(action, options.maxAgeSeconds)` |
| `verifikAuthInterceptor` | `HttpInterceptorFn` funcional que adjunta `Authorization: Bearer <token>` **solo** a rutas relativas confiables y `apiOrigins` / `allowedOrigins` validados |
| `isTrustedVerifikApiRequest(url, config)` | Verificación estricta de origen que respalda a `verifikAuthInterceptor` |
| `runInVerifikInjectionContext(injector, fn)` | Helper para ejecutar llamadas en contexto de inyección fuera de componentes |

---

## 1. Configuración de Aplicación Standalone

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

### `verifikAuthInterceptor` Acotado por Origen

`verifikAuthInterceptor` nunca adjunta encabezados `Authorization: Bearer` a URLs arbitrarias de terceros ni a subdominios suplantados:
- Las rutas relativas `/` (excluyendo `//` relativo de protocolo y `/\`) se permiten cuando `allowRelativeApiUrls !== false`.
- Las URLs absolutas se validan estrictamente con `validateOrigin()` contra `apiOrigins` / `allowedOrigins` (por defecto `[config.baseUrl || "https://api.verifik.co"]`).
- Las solicitudes que ya incluyen un encabezado `Authorization` se dejan intactas.

---

## 2. Signals y Métodos de `VerifikAccessService`

### Signals de Solo Lectura

- `user` (`VerifikUser | null`)
- `isAuthenticated` (`boolean`, calculado)
- `isLoading` (`boolean`)
- `error` (`Error | null`)
- `stepUpGrants` (`Record<string, StepUpGrantRecord>`)
- `passkeys` (`PasskeyCredentialRecord[]`)
- `sessions` (`AuthSessionRecord[]`)

### Métodos

- **Auth y Tokens:** `login(options?)`, `handleCallback(urlOrParams?, options?)`, `refreshSession()`, `logout(options?)`, `getAccessToken()`, `getAccessTokenSync()`, `setAccessToken(token, user?)`
- **Step-Up Auth:** `createStepUpChallenge(params, operatorToken?)`, `createSelfChallenge(actionType, options?, accessToken?)`, `startSelfStepUp(actionType, options?)`, `inspectStepUpChallenge(challengeId, accessToken?)`, `completeStepUpChallenge(challengeId, payload, accessToken?)`, `triggerStepUp(options)`, `hasVerifiedStepUp(action, maxAgeSeconds?)`, `recordStepUpGrant(grant)` (los resultados y `StepUpGrantRecord` exponen `sandbox?: boolean`; los errores `403 step_up_required` exponen `error.actionType`)
- **Passkeys:** `listPasskeys(query?, accessToken?)`, `registerPasskey(options?)` (acepta `stepUpProof`), `authenticateWithPasskey(options?)`, `renamePasskey(id, deviceName, accessToken?)`, `deletePasskey(id, optionsOrAccessToken?, accessToken?)` (acepta `{ stepUpProof }`; sincroniza automáticamente gestores de contraseñas mediante `safeSignalAllAcceptedCredentials`)
- **Sesiones:** `listSessions(query?, accessToken?)`, `revokeSession(sessionId, reason?, accessToken?)`, `revokeAllSessions(options?, accessToken?)` (acepta `{ stepUpProof }`)

```ts
// dashboard.component.ts
import { Component, inject } from "@angular/core";
import { VerifikAccessService } from "@verifik/access-angular";

@Component({
  selector: "app-dashboard",
  standalone: true,
  template: `
    @if (auth.isAuthenticated()) {
      <p>Sesión iniciada como {{ auth.user()?.email }}</p>
      <button type="button" (click)="approveTransfer()">Aprobar Transferencia</button>
      <button type="button" (click)="auth.logout({ redirect: true })">Cerrar sesión</button>
    } @else {
      <button type="button" (click)="auth.login()">Iniciar sesión con Verifik</button>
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
