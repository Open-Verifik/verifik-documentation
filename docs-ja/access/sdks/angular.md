---
id: angular
title: Angular SDK (@verifik/access-angular)
sidebar_label: "Angular SDK (@verifik/access-angular)"
description: Angular 17+ スタンドアロンプロバイダー、VERIFIK_ACCESS_CONFIG、Signal ベースの VerifikAccessService、関数型ルートガード、オリジン制限 verifikAuthInterceptor
slug: /access/sdks/angular
---

# Angular SDK (`@verifik/access-angular`)

`@verifik/access-angular` は [`@verifik/access`](/verifik-ja/access/sdks/core) を基盤とした、スタンドアロン Angular 17+ 依存性注入、読み取り専用の **Angular Signals**、関数型ルートガード（`CanActivateFn`）、およびオリジン制限 HTTP インターセプターを提供します。`@angular/core`、`@angular/common`、`@angular/router` (`>= 17.0.0`) が必要です。

```bash
npm install @verifik/access @verifik/access-angular
```

---

## エクスポートされる API

| エクスポート | 説明 |
| --- | --- |
| `provideVerifikAccess(config)` | `ApplicationConfig` または `TestBed` に `VERIFIK_ACCESS_CONFIG` と `VerifikAccessService` を登録します |
| `VERIFIK_ACCESS_CONFIG` | `VerifikAngularConfig` を保持する InjectionToken |
| `VerifikAccessService` | OIDC PKCE、Step-Up 認証、パスキー、セッション向けの Signal ベースサービス |
| `verifikAuthGuard` | `service.isAuthenticated()` を確認し、未認証時は `?returnUrl=` 付きで `loginRedirectRoute` へリダイレクトする関数型 `CanActivateFn` |
| `verifikStepUpGuard(action, options?)` | 認証状態と `service.hasVerifiedStepUp(action, options.maxAgeSeconds)` の双方を強制する関数型ガードファクトリー |
| `verifikAuthInterceptor` | 信頼された相対パスおよび検証済み `apiOrigins` / `allowedOrigins` **のみ** に `Authorization: Bearer <token>` を付与する関数型 `HttpInterceptorFn` |
| `isTrustedVerifikApiRequest(url, config)` | `verifikAuthInterceptor` を支える厳格なオリジン検証関数 |
| `runInVerifikInjectionContext(injector, fn)` | コンポーネント外でインジェクションコンテキスト付き処理を実行するためのヘルパー |

---

## 1. スタンドアロンアプリの設定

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

### オリジン制限付き `verifikAuthInterceptor`

`verifikAuthInterceptor` は、任意のサードパーティ URL やなりすましサブドメインへ `Authorization: Bearer` ヘッダーを決して送信しません。
- `allowRelativeApiUrls !== false` の場合、相対 `/` パス（プロトコル相対 `//` および `/\` を除く）が許可されます。
- 絶対 URL は `apiOrigins` / `allowedOrigins`（デフォルト `[config.baseUrl || "https://api.verifik.co"]`）に対して厳格な `validateOrigin()` で検証されます。
- すでに `Authorization` ヘッダーを持つリクエストは変更されません。

---

## 2. `VerifikAccessService` の Signal とメソッド

### 読み取り専用 Signals

- `user` (`VerifikUser | null`)
- `isAuthenticated` (`boolean`, computed)
- `isLoading` (`boolean`)
- `error` (`Error | null`)
- `stepUpGrants` (`Record<string, StepUpGrantRecord>`)
- `passkeys` (`PasskeyCredentialRecord[]`)
- `sessions` (`AuthSessionRecord[]`)

### メソッド

- **認証 & トークン:** `login(options?)`、`handleCallback(urlOrParams?, options?)`、`refreshSession()`、`logout(options?)`、`getAccessToken()`、`getAccessTokenSync()`、`setAccessToken(token, user?)`
- **Step-Up 認証:** `createStepUpChallenge(params, operatorToken?)`、`createSelfChallenge(actionType, options?, accessToken?)`、`startSelfStepUp(actionType, options?)`、`inspectStepUpChallenge(challengeId, accessToken?)`、`completeStepUpChallenge(challengeId, payload, accessToken?)`、`triggerStepUp(options)`、`hasVerifiedStepUp(action, maxAgeSeconds?)`、`recordStepUpGrant(grant)`（結果および `StepUpGrantRecord` は `sandbox?: boolean` を返し、`403 step_up_required` エラーは `error.actionType` を公開します）
- **パスキー:** `listPasskeys(query?, accessToken?)`、`registerPasskey(options?)`（`stepUpProof` 対応）、`authenticateWithPasskey(options?)`、`renamePasskey(id, deviceName, accessToken?)`、`deletePasskey(id, optionsOrAccessToken?, accessToken?)`（`{ stepUpProof }` 対応、`safeSignalAllAcceptedCredentials` によりパスワードマネージャーを自動同期）
- **セッション:** `listSessions(query?, accessToken?)`、`revokeSession(sessionId, reason?, accessToken?)`、`revokeAllSessions(options?, accessToken?)`（`{ stepUpProof }` 対応）

```ts
// dashboard.component.ts
import { Component, inject } from "@angular/core";
import { VerifikAccessService } from "@verifik/access-angular";

@Component({
  selector: "app-dashboard",
  standalone: true,
  template: `
    @if (auth.isAuthenticated()) {
      <p>サインイン中: {{ auth.user()?.email }}</p>
      <button type="button" (click)="approveTransfer()">振込を承認</button>
      <button type="button" (click)="auth.logout({ redirect: true })">サインアウト</button>
    } @else {
      <button type="button" (click)="auth.login()">Verifik でサインイン</button>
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
