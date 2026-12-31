---
id: angular
title: "SDK para Angular (@verifik/access-angular)"
sidebar_label: "SDK Angular (@verifik/access-angular)"
description: Provedor standalone Angular 17+, VERIFIK_ACCESS_CONFIG, VerifikAccessService baseado em Signals, guards funcionais de rota e verifikAuthInterceptor restrito por origem
slug: /access/sdks/angular
---

# SDK para Angular (`@verifik/access-angular`)

`@verifik/access-angular` oferece injeção de dependência standalone para Angular 17+, **Angular Signals** somente leitura, guards funcionais de rota (`CanActivateFn`) e um interceptor HTTP restrito por origem baseado em [`@verifik/access`](/verifik-pt/access/sdks/core/). Exige `@angular/core`, `@angular/common` e `@angular/router` (`>= 17.0.0`).

```bash
npm install @verifik/access @verifik/access-angular
```

---

## API exportada

| Exportação | Descrição |
| --- | --- |
| `provideVerifikAccess(config)` | Registra `VERIFIK_ACCESS_CONFIG` e `VerifikAccessService` em `ApplicationConfig` ou `TestBed` |
| `VERIFIK_ACCESS_CONFIG` | `InjectionToken` que armazena `VerifikAngularConfig` |
| `VerifikAccessService` | Serviço baseado em Signals para OIDC PKCE, Step-Up Auth, Passkeys e Sessões |
| `verifikAuthGuard` | `CanActivateFn` funcional que verifica `service.isAuthenticated()`, redirecionando para `loginRedirectRoute` com `?returnUrl=` |
| `verifikStepUpGuard(action, options?)` | Fábrica de guard funcional que exige autenticação e `service.hasVerifiedStepUp(action, options.maxAgeSeconds)` |
| `verifikAuthInterceptor` | `HttpInterceptorFn` funcional que anexa `Authorization: Bearer <token>` **apenas** a caminhos relativos confiáveis e `apiOrigins` / `allowedOrigins` validados |
| `isTrustedVerifikApiRequest(url, config)` | Verificação estrita de origem que sustenta `verifikAuthInterceptor` |
| `runInVerifikInjectionContext(injector, fn)` | Helper para executar chamadas com escopo de injeção fora de componentes |

---

## 1. Configuração da aplicação standalone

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

### `verifikAuthInterceptor` restrito por origem

O `verifikAuthInterceptor` nunca anexa cabeçalhos `Authorization: Bearer` a URLs arbitrárias de terceiros nem a subdomínios falsificados:
- Caminhos relativos `/` (excluindo protocol-relative `//` e `/\`) são permitidos quando `allowRelativeApiUrls !== false`.
- URLs absolutas são validadas com `validateOrigin()` estrito contra `apiOrigins` / `allowedOrigins` (tendo `[config.baseUrl || "https://api.verifik.co"]` como padrão).
- Requisições que já possuam cabeçalho `Authorization` permanecem intactas.

---

## 2. Signals e métodos de `VerifikAccessService`

### Signals somente leitura

- `user` (`VerifikUser | null`)
- `isAuthenticated` (`boolean`, calculado)
- `isLoading` (`boolean`)
- `error` (`Error | null`)
- `stepUpGrants` (`Record<string, StepUpGrantRecord>`)
- `passkeys` (`PasskeyCredentialRecord[]`)
- `sessions` (`AuthSessionRecord[]`)

### Métodos

- **Autenticação e tokens:** `login(options?)`, `handleCallback(urlOrParams?, options?)`, `refreshSession()`, `logout(options?)`, `getAccessToken()`, `getAccessTokenSync()`, `setAccessToken(token, user?)`
- **Step-Up Auth:** `createStepUpChallenge(params, operatorToken?)`, `createSelfChallenge(actionType, options?, accessToken?)`, `startSelfStepUp(actionType, options?)`, `inspectStepUpChallenge(challengeId, accessToken?)`, `completeStepUpChallenge(challengeId, payload, accessToken?)`, `triggerStepUp(options)`, `hasVerifiedStepUp(action, maxAgeSeconds?)`, `recordStepUpGrant(grant)` (resultados e `StepUpGrantRecord` expõem `sandbox?: boolean`; erros `403 step_up_required` expõem `error.actionType`)
- **Passkeys:** `listPasskeys(query?, accessToken?)`, `registerPasskey(options?)` (aceita `stepUpProof`), `authenticateWithPasskey(options?)`, `renamePasskey(id, deviceName, accessToken?)`, `deletePasskey(id, optionsOrAccessToken?, accessToken?)` (aceita `{ stepUpProof }`; sincroniza automaticamente gerenciadores de senhas via `safeSignalAllAcceptedCredentials`)
- **Sessões:** `listSessions(query?, accessToken?)`, `revokeSession(sessionId, reason?, accessToken?)`, `revokeAllSessions(options?, accessToken?)` (aceita `{ stepUpProof }`)

```ts
// dashboard.component.ts
import { Component, inject } from "@angular/core";
import { VerifikAccessService } from "@verifik/access-angular";

@Component({
  selector: "app-dashboard",
  standalone: true,
  template: `
    @if (auth.isAuthenticated()) {
      <p>Conectado como {{ auth.user()?.email }}</p>
      <button type="button" (click)="approveTransfer()">Aprovar transferência</button>
      <button type="button" (click)="auth.logout({ redirect: true })">Sair</button>
    } @else {
      <button type="button" (click)="auth.login()">Entrar com Verifik</button>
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
