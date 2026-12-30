---
id: angular
title: Angular SDK 开发包 (@verifik/access-angular)
sidebar_label: "Angular SDK (@verifik/access-angular)"
description: Angular 17+ 独立提供者、VERIFIK_ACCESS_CONFIG、基于 Signal 的 VerifikAccessService、函数式路由守卫以及来源受限拦截器 verifikAuthInterceptor
slug: /access/sdks/angular
---

# Angular SDK（`@verifik/access-angular`）

`@verifik/access-angular` 基于 [`@verifik/access`](/verifik-zh/access/sdks/core/) 为 Angular 17+ 提供独立依赖注入（Standalone DI）、只读 **Angular Signals**、函数式路由守卫（`CanActivateFn`）以及来源受限的 HTTP 拦截器。要求 `@angular/core`、`@angular/common` 与 `@angular/router`（`>= 17.0.0`）。

```bash
npm install @verifik/access @verifik/access-angular
```

---

## 导出 API 一览

| 导出项 | 说明 |
| --- | --- |
| `provideVerifikAccess(config)` | 在 `ApplicationConfig` 或 `TestBed` 中注册 `VERIFIK_ACCESS_CONFIG` 与 `VerifikAccessService` |
| `VERIFIK_ACCESS_CONFIG` | 持有 `VerifikAngularConfig` 的 `InjectionToken` |
| `VerifikAccessService` | 基于 Signal 的服务，提供 OIDC PKCE、阶跃认证、通行密钥与会话管理能力 |
| `verifikAuthGuard` | 函数式 `CanActivateFn`，检查 `service.isAuthenticated()`，未登录时带 `?returnUrl=` 重定向至 `loginRedirectRoute` |
| `verifikStepUpGuard(action, options?)` | 函数式守卫工厂，同时强制要求已登录且满足 `service.hasVerifiedStepUp(action, options.maxAgeSeconds)` |
| `verifikAuthInterceptor` | 函数式 `HttpInterceptorFn`，**仅**向可信的相对路径及经过校验的 `apiOrigins` / `allowedOrigins` 附加 `Authorization: Bearer <token>` |
| `isTrustedVerifikApiRequest(url, config)` | 支撑 `verifikAuthInterceptor` 的严格来源校验函数 |
| `runInVerifikInjectionContext(injector, fn)` | 在组件之外执行注入上下文作用域调用的辅助函数 |

---

## 1. 独立应用配置（Standalone App Configuration）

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

### 来源受限的 `verifikAuthInterceptor`

`verifikAuthInterceptor` 绝不会向任意第三方 URL 或伪造子域名附加 `Authorization: Bearer` 请求头：
- 当 `allowRelativeApiUrls !== false` 时，放行相对 `/` 路径（排除协议相对路径 `//` 与 `/\`）。
- 绝对 URL 必须通过 `validateOrigin()` 严格匹配 `apiOrigins` / `allowedOrigins`（默认为 `[config.baseUrl || "https://api.verifik.co"]`）。
- 已携带 `Authorization` 请求头的请求将保持原样，不作修改。

---

## 2. `VerifikAccessService` Signals 与方法

### 只读 Signals

- `user`（`VerifikUser | null`）
- `isAuthenticated`（`boolean`，计算信号）
- `isLoading`（`boolean`）
- `error`（`Error | null`）
- `stepUpGrants`（`Record<string, StepUpGrantRecord>`）
- `passkeys`（`PasskeyCredentialRecord[]`）
- `sessions`（`AuthSessionRecord[]`）

### 方法

- **认证与令牌：** `login(options?)`、`handleCallback(urlOrParams?, options?)`、`refreshSession()`、`logout(options?)`、`getAccessToken()`、`getAccessTokenSync()`、`setAccessToken(token, user?)`
- **阶跃认证：** `createStepUpChallenge(params, operatorToken?)`、`createSelfChallenge(actionType, options?, accessToken?)`、`startSelfStepUp(actionType, options?)`、`inspectStepUpChallenge(challengeId, accessToken?)`、`completeStepUpChallenge(challengeId, payload, accessToken?)`、`triggerStepUp(options)`、`hasVerifiedStepUp(action, maxAgeSeconds?)`、`recordStepUpGrant(grant)`（结果与 `StepUpGrantRecord` 包含 `sandbox?: boolean`，`403 step_up_required` 错误提供 `error.actionType`）
- **通行密钥：** `listPasskeys(query?, accessToken?)`、`registerPasskey(options?)`（支持 `stepUpProof`）、`authenticateWithPasskey(options?)`、`renamePasskey(id, deviceName, accessToken?)`、`deletePasskey(id, optionsOrAccessToken?, accessToken?)`（支持 `{ stepUpProof }`；删除后自动通过 `safeSignalAllAcceptedCredentials` 同步密码管理器）
- **会话管理：** `listSessions(query?, accessToken?)`、`revokeSession(sessionId, reason?, accessToken?)`、`revokeAllSessions(options?, accessToken?)`（支持 `{ stepUpProof }`）

```ts
// dashboard.component.ts
import { Component, inject } from "@angular/core";
import { VerifikAccessService } from "@verifik/access-angular";

@Component({
  selector: "app-dashboard",
  standalone: true,
  template: `
    @if (auth.isAuthenticated()) {
      <p>当前登录账号：{{ auth.user()?.email }}</p>
      <button type="button" (click)="approveTransfer()">批准银行转账</button>
      <button type="button" (click)="auth.logout({ redirect: true })">退出登录</button>
    } @else {
      <button type="button" (click)="auth.login()">使用 Verifik 登录</button>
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
