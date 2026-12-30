---
id: angular
title: Angular SDK (@verifik/access-angular)
sidebar_label: "Angular SDK (@verifik/access-angular)"
description: Angular 17+ 독립 실행형 공급자, VERIFIK_ACCESS_CONFIG, 시그널 기반 VerifikAccessService, 함수형 라우트 가드 및 출처 제한 verifikAuthInterceptor
slug: /access/sdks/angular
---

# Angular SDK (`@verifik/access-angular`)

`@verifik/access-angular`는 [`@verifik/access`](/verifik-ko/access/sdks/core)를 기반으로 독립 실행형(standalone) Angular 17+ 의존성 주입, 읽기 전용 **Angular Signals**, 함수형 라우트 가드(`CanActivateFn`) 및 출처 제한 HTTP 인터셉터를 제공합니다. `@angular/core`, `@angular/common`, `@angular/router` (`>= 17.0.0`)가 필요합니다.

```bash
npm install @verifik/access @verifik/access-angular
```

---

## 내보내지는 API

| 내보내기 | 설명 |
| --- | --- |
| `provideVerifikAccess(config)` | `ApplicationConfig` 또는 `TestBed`에 `VERIFIK_ACCESS_CONFIG`와 `VerifikAccessService`를 등록합니다 |
| `VERIFIK_ACCESS_CONFIG` | `VerifikAngularConfig`를 보유하는 InjectionToken입니다 |
| `VerifikAccessService` | OIDC PKCE, Step-Up 인증, 패스키 및 세션을 위한 시그널 기반 서비스입니다 |
| `verifikAuthGuard` | `service.isAuthenticated()`를 확인하고 미인증 시 `?returnUrl=`과 함께 `loginRedirectRoute`로 리디렉션하는 함수형 `CanActivateFn`입니다 |
| `verifikStepUpGuard(action, options?)` | 인증 여부와 `service.hasVerifiedStepUp(action, options.maxAgeSeconds)`를 모두 강제하는 함수형 가드 팩토리입니다 |
| `verifikAuthInterceptor` | 신뢰된 상대 경로와 검증된 `apiOrigins` / `allowedOrigins`에만 `Authorization: Bearer <token>`을 첨부하는 함수형 `HttpInterceptorFn`입니다 |
| `isTrustedVerifikApiRequest(url, config)` | `verifikAuthInterceptor`를 뒷받침하는 엄격한 출처 검증 함수입니다 |
| `runInVerifikInjectionContext(injector, fn)` | 컴포넌트 외부에서 주입 컨텍스트 범위의 호출을 실행하기 위한 헬퍼입니다 |

---

## 1. 독립 실행형 앱 구성 (Standalone App Configuration)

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

### 출처 제한 `verifikAuthInterceptor`

`verifikAuthInterceptor`는 임의의 서드파티 URL이나 스푸핑된 하위 도메인에 `Authorization: Bearer` 헤더를 절대 첨부하지 않습니다.
- `allowRelativeApiUrls !== false`인 경우 상대 `/` 경로(프로토콜 상대 `//` 및 `/\` 제외)가 허용됩니다.
- 절대 URL은 `apiOrigins` / `allowedOrigins`(기본값 `[config.baseUrl || "https://api.verifik.co"]`)에 대해 엄격한 `validateOrigin()`으로 검증됩니다.
- 이미 `Authorization` 헤더가 포함된 요청은 그대로 유지됩니다.

---

## 2. `VerifikAccessService` 시그널 및 메서드

### 읽기 전용 시그널

- `user` (`VerifikUser | null`)
- `isAuthenticated` (`boolean`, computed)
- `isLoading` (`boolean`)
- `error` (`Error | null`)
- `stepUpGrants` (`Record<string, StepUpGrantRecord>`)
- `passkeys` (`PasskeyCredentialRecord[]`)
- `sessions` (`AuthSessionRecord[]`)

### 메서드

- **인증 및 토큰:** `login(options?)`, `handleCallback(urlOrParams?, options?)`, `refreshSession()`, `logout(options?)`, `getAccessToken()`, `getAccessTokenSync()`, `setAccessToken(token, user?)`
- **Step-Up 인증:** `createStepUpChallenge(params, operatorToken?)`, `createSelfChallenge(actionType, options?, accessToken?)`, `startSelfStepUp(actionType, options?)`, `inspectStepUpChallenge(challengeId, accessToken?)`, `completeStepUpChallenge(challengeId, payload, accessToken?)`, `triggerStepUp(options)`, `hasVerifiedStepUp(action, maxAgeSeconds?)`, `recordStepUpGrant(grant)` (결과 및 `StepUpGrantRecord`는 `sandbox?: boolean`을 제공하며 `403 step_up_required` 오류는 `error.actionType`을 노출함)
- **패스키:** `listPasskeys(query?, accessToken?)`, `registerPasskey(options?)` (`stepUpProof` 지원), `authenticateWithPasskey(options?)`, `renamePasskey(id, deviceName, accessToken?)`, `deletePasskey(id, optionsOrAccessToken?, accessToken?)` (`{ stepUpProof }` 지원; `safeSignalAllAcceptedCredentials`를 통해 비밀번호 관리자를 자동 동기화)
- **세션:** `listSessions(query?, accessToken?)`, `revokeSession(sessionId, reason?, accessToken?)`, `revokeAllSessions(options?, accessToken?)` (`{ stepUpProof }` 지원)

```ts
// dashboard.component.ts
import { Component, inject } from "@angular/core";
import { VerifikAccessService } from "@verifik/access-angular";

@Component({
  selector: "app-dashboard",
  standalone: true,
  template: `
    @if (auth.isAuthenticated()) {
      <p>로그인된 계정: {{ auth.user()?.email }}</p>
      <button type="button" (click)="approveTransfer()">계좌 이체 승인</button>
      <button type="button" (click)="auth.logout({ redirect: true })">로그아웃</button>
    } @else {
      <button type="button" (click)="auth.login()">Verifik으로 로그인</button>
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
