---
id: index
title: SDKs de SmartAccess
description: SDK oficial en TypeScript sin dependencias e integraciones de frameworks para SmartAccess OIDC + PKCE, JWKS ES256, Passkeys WebAuthn, Step-Up Auth en 5 métodos, Sesiones y MFA TOTP
slug: /acceso/sdks
---

# SDKs de SmartAccess (`@verifik/access*`)

Integra autenticación sin contraseñas SmartAccess, Passkeys FIDO2/WebAuthn, Step-Up Auth vinculado a la acción en 5 métodos, gestión de sesiones en autoservicio y MFA TOTP RFC 6238 mediante nuestros paquetes modulares en npm.

## Matriz Comparativa de Paquetes

| Paquete | Entorno y Requisitos | Capacidades Principales | Guía |
| --- | --- | --- | --- |
| [`@verifik/access`](/verifik-es/acceso/sdks/core) | Navegador, Node.js `>= 18`, Edge (`0` dependencias en runtime) | `VerifikAccessClient`, OIDC + PKCE (`S256`), JWKS ES256 sin conexión, Passkeys + `conditionalGet`, Step-Up en 5 métodos + `launchStepUp`, Sesiones, MFA TOTP, `validateOrigin` | [SDK Core →](/verifik-es/acceso/sdks/core) |
| [`@verifik/access-react`](/verifik-es/acceso/sdks/react) | React `>= 18.0.0` (18 / 19) | `VerifikAccessProvider`, `useVerifikAuth()`, `useStepUp()`, `usePasskeys()`, `useSessions()`, `SignInButton`, `StepUpGuard` | [SDK React →](/verifik-es/acceso/sdks/react) |
| [`@verifik/access-nextjs`](/verifik-es/acceso/sdks/nextjs) | Next.js `>= 14.0.0` App Router y Edge | Handlers BFF `createVerifikAuthHandlers`, Middleware Edge `createVerifikMiddleware`, `getServerSession`, `requireStepUp`, cookies selladas AES-GCM `__Host-`, validación CSRF | [SDK Next.js →](/verifik-es/acceso/sdks/nextjs) |
| [`@verifik/access-angular`](/verifik-es/acceso/sdks/angular) | Angular `>= 17.0.0` Standalone y Signals | `provideVerifikAccess`, `VERIFIK_ACCESS_CONFIG`, `VerifikAccessService` con Signals, `verifikAuthGuard`, `verifikStepUpGuard`, `verifikAuthInterceptor` | [SDK Angular →](/verifik-es/acceso/sdks/angular) |

---

## Aspectos Clave de Seguridad y Tamaño

- **Núcleo de `~9.2 KB` Minificado + Gzip:** `@verifik/access` se distribuye con **cero dependencias en tiempo de ejecución** (`9,194` bytes gzip en ESM), usando Web Crypto estándar (`crypto.subtle` ECDSA P-256) y `fetch` en Navegador, Node.js 18+ y runtimes Edge.
- **OIDC + PKCE (`S256`) Basado en Estándares:** Ciclo automático de `state`, `nonce` y `code_verifier` `S256`, además de verificación de firma JWKS **ES256** (`P-256`) sin conexión para `id_token` y tokens de prueba `verifik.step_up+jwt`.
- **Higiene Estricta de Orígenes y Redirecciones:** `validateOrigin` y `isSafeRedirectUrl` integrados evitan suplantación de origen en `postMessage` y redirecciones abiertas; `@verifik/access-nextjs` sella sesiones en cookies `__Host-` `HttpOnly; SameSite=Lax; Secure` cifradas con AES-GCM y verificación CSRF `Origin` / `Sec-Fetch-Site`; `@verifik/access-angular` adjunta tokens Bearer solo a rutas relativas `/` y `apiOrigins` validados.
- **WebAuthn Nivel 3 + Signal API:** Soporta `PublicKeyCredential.getClientCapabilities()` (`conditionalGet`), `parseRequestOptionsFromJSON` / `parseCreationOptionsFromJSON` con respaldos Base64URL y sincronización automática de gestores de contraseñas mediante `signalUnknownCredential` / `signalAllAcceptedCredentials` usando el `rpId` devuelto por el servidor.

---

## Instalación Rápida

### TypeScript / JavaScript Base (`@verifik/access`)

```bash
npm install @verifik/access
```

### React (`@verifik/access-react`)

```bash
npm install @verifik/access @verifik/access-react
```

### Next.js App Router y Edge (`@verifik/access-nextjs`)

```bash
npm install @verifik/access @verifik/access-nextjs
```

### Angular 17+ Standalone (`@verifik/access-angular`)

```bash
npm install @verifik/access @verifik/access-angular
```

---

## Elige Tu Guía de SDK

- **[SDK Core (`@verifik/access`)](/verifik-es/acceso/sdks/core)** — Inicialización del cliente, OIDC + PKCE (`S256`), JWKS ES256 sin conexión, Passkeys, Step-Up Auth en 5 métodos, Sesiones y MFA TOTP de autoservicio, `validateOrigin`, `VerifikAccessError` y adaptadores `StorageAdapter`.
- **[SDK React (`@verifik/access-react`)](/verifik-es/acceso/sdks/react)** — Proveedor de contexto, hooks de autenticación/step-up/passkeys/sesiones, `SignInButton` y `StepUpGuard`.
- **[SDK Next.js (`@verifik/access-nextjs`)](/verifik-es/acceso/sdks/nextjs)** — Route Handlers BFF, Middleware Edge, helpers de sesión en servidor, cookies selladas AES-GCM `__Host-` y protección contra CSRF y redirecciones abiertas.
- **[SDK Angular (`@verifik/access-angular`)](/verifik-es/acceso/sdks/angular)** — `provideVerifikAccess`, `VerifikAccessService` basado en Signals, guards funcionales de autenticación y step-up e interceptor `verifikAuthInterceptor` acotado por origen.

¿Buscas endpoints REST de bajo nivel o integración en otros lenguajes? Consulta [Access API](/verifik-es/acceso), [OAuth 2.0 / OIDC y JWKS ES256](/verifik-es/acceso/oidc-y-jwks), [API GA de Autenticación Step-Up](/verifik-es/acceso/autenticacion-step-up) y [Portal de Seguridad Alojado](/verifik-es/acceso/portal-de-seguridad).
