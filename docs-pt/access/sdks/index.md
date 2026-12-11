---
id: index
title: SDKs do SmartAccess
description: SDK TypeScript oficial sem dependências e integrações de framework para SmartAccess OIDC + PKCE, JWKS ES256, Passkeys WebAuthn, Step-Up Auth em 5 métodos, Sessões e MFA TOTP
slug: /access/sdks
---

# SDKs do SmartAccess (`@verifik/access*`)

Integre autenticação sem senha do SmartAccess, Passkeys FIDO2/WebAuthn, Step-Up Auth em 5 métodos vinculado à ação, gestão de sessões por autoatendimento e MFA TOTP RFC 6238 usando nossos pacotes npm modulares.

## Matriz comparativa de pacotes

| Pacote | Runtime e requisitos | Principais recursos | Guia |
| --- | --- | --- | --- |
| [`@verifik/access`](/verifik-pt/access/sdks/core/) | Navegador, Node.js `>= 18`, Edge (`0` dependências em runtime) | `VerifikAccessClient`, OIDC + PKCE (`S256`), JWKS ES256 offline, Passkeys + `conditionalGet`, Step-Up em 5 métodos + `launchStepUp`, Sessões, MFA TOTP, `validateOrigin` | [Core SDK →](/verifik-pt/access/sdks/core/) |
| [`@verifik/access-react`](/verifik-pt/access/sdks/react/) | React `>= 18.0.0` (18 / 19) | `VerifikAccessProvider`, `useVerifikAuth()`, `useStepUp()`, `usePasskeys()`, `useSessions()`, `SignInButton`, `StepUpGuard` | [React SDK →](/verifik-pt/access/sdks/react/) |
| [`@verifik/access-nextjs`](/verifik-pt/access/sdks/nextjs/) | Next.js `>= 14.0.0` App Router e Edge | BFF `createVerifikAuthHandlers`, Edge `createVerifikMiddleware`, `getServerSession`, `requireStepUp`, cookies selados AES-GCM `__Host-`, checagens CSRF | [Next.js SDK →](/verifik-pt/access/sdks/nextjs/) |
| [`@verifik/access-angular`](/verifik-pt/access/sdks/angular/) | Angular `>= 17.0.0` Standalone e Signals | `provideVerifikAccess`, `VERIFIK_ACCESS_CONFIG`, `VerifikAccessService` baseado em Signals, `verifikAuthGuard`, `verifikStepUpGuard`, `verifikAuthInterceptor` | [Angular SDK →](/verifik-pt/access/sdks/angular/) |

---

## Destaques de segurança e tamanho de pacote

- **Core com ~9,2 KB minificado + gzipped:** O `@verifik/access` é distribuído com **zero dependências em runtime** (`9.194` bytes no bundle ESM gzipped), utilizando Web Crypto padrão (`crypto.subtle` ECDSA P-256) e `fetch` em Navegadores, Node.js 18+ e runtimes Edge.
- **OIDC + PKCE (`S256`) em conformidade com os padrões:** Ciclo automático de `state`, `nonce` e `code_verifier` `S256`, além de verificação offline de assinatura JWKS **ES256** (`P-256`) para tokens `id_token` e provas `verifik.step_up+jwt`.
- **Higiene rigorosa de origem e redirecionamento:** `validateOrigin` e `isSafeRedirectUrl` integrados evitam falsificação de origem em `postMessage` e open redirects; `@verifik/access-nextjs` sela sessões em cookies AES-GCM `__Host-` `HttpOnly; SameSite=Lax; Secure` com verificação CSRF via `Origin` / `Sec-Fetch-Site`; `@verifik/access-angular` anexa tokens Bearer apenas a caminhos relativos `/` e `apiOrigins` validados.
- **Pronto para WebAuthn Nível 3 + Signal API:** Suporte a `PublicKeyCredential.getClientCapabilities()` (`conditionalGet`), `parseRequestOptionsFromJSON` / `parseCreationOptionsFromJSON` com fallbacks Base64URL e sincronização automática `signalUnknownCredential` / `signalAllAcceptedCredentials` com gerenciadores de senhas usando o `rpId` retornado pelo servidor.

---

## Instalação rápida

### Core TypeScript / JavaScript (`@verifik/access`)

```bash
npm install @verifik/access
```

### React (`@verifik/access-react`)

```bash
npm install @verifik/access @verifik/access-react
```

### Next.js App Router e Edge (`@verifik/access-nextjs`)

```bash
npm install @verifik/access @verifik/access-nextjs
```

### Angular 17+ Standalone (`@verifik/access-angular`)

```bash
npm install @verifik/access @verifik/access-angular
```

---

## Escolha o guia do seu SDK

- **[Core SDK (`@verifik/access`)](/verifik-pt/access/sdks/core/)** — Inicialização do cliente, OIDC + PKCE (`S256`), JWKS ES256 offline, Passkeys, Step-Up Auth em 5 métodos, Sessões e MFA TOTP por autoatendimento, `validateOrigin`, `VerifikAccessError` e stores `StorageAdapter`.
- **[React SDK (`@verifik/access-react`)](/verifik-pt/access/sdks/react/)** — Provedor de contexto, hooks de autenticação/step-up/passkeys/sessões, `SignInButton` e `StepUpGuard`.
- **[Next.js SDK (`@verifik/access-nextjs`)](/verifik-pt/access/sdks/nextjs/)** — Route Handlers BFF, Edge Middleware, helpers de sessão no servidor, cookies selados AES-GCM `__Host-` e proteção contra CSRF/open-redirect.
- **[Angular SDK (`@verifik/access-angular`)](/verifik-pt/access/sdks/angular/)** — `provideVerifikAccess`, `VerifikAccessService` com Signals, guards funcionais de autenticação e step-up e `verifikAuthInterceptor` restrito por origem.

Procurando endpoints REST de baixo nível ou outras linguagens além de JS? Consulte [Access API](/verifik-pt/access/), [OIDC e JWKS ES256](/verifik-pt/access/oidc-and-jwks/), [API GA de Autenticação Step-Up](/verifik-pt/access/step-up-authentication/) e [Portal de Segurança hospedado](/verifik-pt/access/security-portal/).
