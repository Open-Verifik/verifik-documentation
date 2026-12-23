---
id: acceso
title: Access API
description: Autenticación sin contraseñas programática con OTP de correo/teléfono, Passkeys, Magic Links, HumanID Zero-Knowledge, herramientas de consola y SDKs oficiales npm
slug: /acceso
---

# Access API

La **API de Access** expone la autenticación de SmartAccess de forma programática para que construyas experiencias de inicio de sesión personalizadas, verifiques sesiones emitidas por flujos alojados o integres mediante nuestros SDKs oficiales de TypeScript y frameworks.

## URL Base y Autenticación

```text
https://api.verifik.co
```

Los endpoints públicos de inicio de sesión y validación OTP/biométrica operan sobre un **Project** y **ProjectFlow** (`type: "login"`) configurados en [Verifik SmartAccess](https://ai.verifik.co/smart-access/projects). Los endpoints protegidos (verificación de sesión, portal de autoservicio y Step-Up desde servidor) requieren:

```text
Authorization: Bearer <your_token>
```

## Inicio Rápido y Experiencia en Consola

Configura tu proyecto visualmente en [ai.verifik.co/smart-access/projects](https://ai.verifik.co/smart-access/projects) en menos de 30 segundos (sin DPO obligatorio en el Paso 0, selector unificado de **HumanID**, Callback de Prueba `/smart-access-callback` en un clic, **Playground Interactivo Step-Up** e **Inspector de Registros de Login**):

- **[Asistente de Configuración en Consola y Playground](/verifik-es/acceso/consola-configuracion-y-playground)** — Recorrido por el asistente en 30 segundos, callback de prueba, Playground Step-Up e inspector de registros `AppLogin`.
- **Crear un Proyecto (API)** — [Crear Proyecto](/verifik-es/resources/proyectos/crear-un-proyecto)
- **Configurar un Flujo de Login (`type: "login"`)** — [Crear Flujo de Proyecto](/verifik-es/resources/project-flows/create-a-project-flow)
- **Configurar Webhooks** — [Integración de Webhook](/verifik-es/resources/integracion-webhook)
- **Explorar Inicios de Sesión de Aplicación** — [Inicios de Sesión de App](/verifik-es/resources/app-logins-inicios-de-sesion-de-app)

### Guías y SDKs de SmartAccess v3

- **[SDKs de SmartAccess (`/acceso/sdks`)](/verifik-es/acceso/sdks)** — Guías modulares para [`@verifik/access`](/verifik-es/acceso/sdks/core), [`@verifik/access-react`](/verifik-es/acceso/sdks/react), [`@verifik/access-nextjs`](/verifik-es/acceso/sdks/nextjs) y [`@verifik/access-angular`](/verifik-es/acceso/sdks/angular).
- **[OAuth 2.0 / OIDC y JWKS ES256](/verifik-es/acceso/oidc-y-jwks)** — Authorization Code + PKCE (`S256`), JWKS ES256 rotativo, rotación de refresh tokens con detección de reutilización, UserInfo, Revoke, Introspect y cierre de sesión iniciado por RP.
- **[Passkeys, Magic Links y MFA TOTP](/verifik-es/acceso/passkeys-magic-links-mfa)** — Passkeys FIDO2/WebAuthn, Magic Links de un solo uso vinculados al mismo navegador y MFA con app autenticadora RFC 6238.
- **[Portal de Seguridad Alojado y APIs de Autoservicio](/verifik-es/acceso/portal-de-seguridad)** — Portal alojado `/account/security` para usuario final, Passkeys y `AuthSession` de autoservicio, gestión TOTP y aislamiento por frontera de tokens de usuario final.
- **[Usuarios Auth, Sesiones y Webhooks Firmados](/verifik-es/acceso/usuarios-sesiones-webhooks)** — Directorio unificado `AuthUser`, borrado GDPR, políticas de `AuthSession` en servidor y webhooks `auth.*` firmados con HMAC-SHA256 (`X-Verifik-Signature`).
- **[Protección contra Bots, Fraude y Modo Ataque](/verifik-es/acceso/proteccion-bots-y-modo-ataque)** — Escudo de riesgo de 6 políticas, lista de bloqueo persistente de dispositivos y Modo Ataque en un clic (`1h / 6h / 24h`).
- **[API GA de Autenticación Step-Up](/verifik-es/acceso/autenticacion-step-up)** y **[Métodos de Verificación Step-Up](/verifik-es/acceso/metodos-step-up)** — Desafíos fail-closed vinculados a la acción en 5 factores (`passkey`, `totp`, `face_liveness`, `human_id`, `kyc`) con JWTs de prueba JWKS ES256.
- **[Medición MAU y Modo Sandbox](/verifik-es/acceso/uso-mau-y-sandbox)** — Medición mensual deduplicada de MAU (`GET /v3/auth/usage`) y cómo funciona el modo sandbox en `api.verifik.co`.

---

## Formato de Respuesta y Semántica de Errores

Las respuestas de la API de Verifik devuelven una envoltura estándar con `data`, `signature` e `id`:

```json
{
  "id": "VERIFIK_REQUEST_ID",
  "data": { "...": "..." },
  "signature": {
    "dateTime": "November 29, 2026 8:00 PM",
    "message": "Certified by Verifik.com"
  }
}
```

### Límites de Velocidad y Protección contra Fuerza Bruta

Los endpoints públicos de autenticación aplican límites de velocidad por ventana deslizante y bloqueos progresivos por intentos fallidos de OTP:

- **HTTP `402` (`insufficient_credits`)**: Los créditos del dueño del proyecto no cubren un código por correo, SMS o WhatsApp. No se envía nada.
- **HTTP `403` (`otp_does_not_match`)**: Código OTP inválido enviado (intentos 1–4).
- **HTTP `429` (`Too many requests. Try again later.`)**: Registro de validación bloqueado (`status: "failed"`) e identificador bloqueado por 1 hora tras 5 intentos OTP incorrectos consecutivos.
- **HTTP `429` (`otp_resend_cooldown`)**: Reenvío de OTP por correo solicitado antes de cumplir el enfriamiento de 60 segundos.
- **HTTP `429` (`RATE_LIMIT_EXCEEDED`)**: Umbral de tasa de solicitudes excedido; revisa el header de respuesta `Retry-After`.

---

## 1. Autenticación OTP por Correo

Tutorial completo paso a paso: [Ejemplo de Acceso por Correo](/verifik-es/resources/ejemplo-acceso-por-email).

### Enviar OTP por Correo

```http
POST https://api.verifik.co/v2/email-validations
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "type": "login",
  "validationMethod": "verificationCode",
  "language": "es"
}
```

### Validar OTP por Correo

```http
POST https://api.verifik.co/v2/email-validations/validate
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "otp": "123456"
}
```

En caso exitoso, `data` devuelve `{ emailValidation, appLogin, token, showFaceLivenessRecommendation }`. Si `requireBiometricStepUp` está activo en el flujo, `data.stepUpRequired` es `true` y `data.token` queda limitado exclusivamente a completar la verificación biométrica en `POST /v2/biometric-validations/app-login`.

---

## 2. Autenticación OTP por Teléfono (SMS y WhatsApp)

### Enviar OTP por Teléfono

```http
POST https://api.verifik.co/v2/phone-validations
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "countryCode": "+1",
  "phone": "5550100",
  "type": "login",
  "validationMethod": "verificationCode",
  "phoneGateway": "whatsapp",
  "language": "es"
}
```

`phoneGateway` acepta `"sms"`, `"whatsapp"` o `"both"` (según la configuración del flujo de tu proyecto).

### Validar OTP por Teléfono

```http
POST https://api.verifik.co/v2/phone-validations/validate
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "countryCode": "+1",
  "phone": "5550100",
  "otp": "123456"
}
```

---

## 3. Autenticación Biométrica por Prueba de Vida Facial

:::caution Retirado
El inicio de sesión con rostro sin HumanID está retirado y lo reemplaza el [inicio de sesión con HumanID](#human-id-login). La configuración de SmartAccess ya no lo ofrece, así que no crees integraciones nuevas con él. La API solo lo sigue aceptando en proyectos que lo tienen activado. En los demás, crear la sesión de prueba de vida responde `404` (`Project_not_found_or_featured_disabled`). El factor `face_liveness` de la [Autenticación Step-Up](/verifik-es/acceso/autenticacion-step-up) no cambia.
:::

El inicio de sesión con Face Liveness realiza detección de vida pasiva y reconocimiento facial 1:N en las colecciones vinculadas del proyecto.

### Paso 1: Crear Sesión de Prueba de Vida

- **Login biométrico independiente (público):** `POST https://api.verifik.co/v2/biometric-validations`
- **Step-up biométrico tras OTP (requiere JWT de step-up/login):** `POST https://api.verifik.co/v2/biometric-validations/app-login` — [Crear Validación Biométrica de Inicio de Sesión](/verifik-es/resources/crear-una-validacion-biometrica-inicio-sesion-aplicacion)

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "type": "login"
}
```

Devuelve un `token` de sesión de vida corta para el Paso 2.

### Paso 2: Validar Selfie en Vivo

`POST https://api.verifik.co/v2/biometric-validations/validate` (con `Authorization: Bearer <liveness_session_token>`) — [Validar Validación Biométrica de Inicio de Sesión](/verifik-es/resources/validar-una-validacion-biometrica-inicio-sesion-aplicacion).

```json
{
  "image": "<BASE64_SELFIE_IMAGE>",
  "os": "WEB"
}
```

---

## 4. Autenticación Zero-Knowledge HumanID (Biometría Criptográfica 1:1) {#human-id-login}

Cuando tu proyecto de SmartAccess tiene vinculada una fuente de HumanID activa, los usuarios pueden iniciar sesión con descifrado de prueba biométrica 1:1 sin almacenamiento centralizado de plantillas biométricas. La fuente es un proyecto de **SmartEnroll** para personas con HumanID activado, que cuenta cuando **Inicio de sesión con HumanID** está activado en tu proyecto de SmartAccess, o un proyecto de **HumanAuthn**. Un proyecto en modo demo no puede ser la fuente. Consulta [cómo elegirla](/verifik-es/acceso/consola-configuracion-y-playground#human-id-source). Un proyecto sin esa fuente, o con el inicio de sesión con HumanID desactivado, responde `403` (`human_id_login_not_configured`) en los endpoints de inicio de sesión con HumanID.

### Preparación Opcional de Sesión Pre-Auth

```http
POST https://api.verifik.co/v2/app-logins/human-id/session
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_SMARTACCESS_PROJECT_ID",
  "identifier": "alex@example.com"
}
```

Devuelve un `sessionCode` de un solo uso válido por 5 minutos para transferencias desde tu aplicación anfitriona.

### Autenticar con Prueba HumanID + Selfie en Vivo

```http
POST https://api.verifik.co/v2/app-logins/human-id
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_SMARTACCESS_PROJECT_ID",
  "faceBase64": "<BASE64_SELFIE_IMAGE>",
  "identifier": "alex@example.com"
}
```

Para flujos sin almacenamiento (`storage: "none"`) con `allowDirectHumanIdInput: true`, envía `humanId` o `qrImageBase64` (o el `sessionCode` devuelto por `/human-id/session`) en lugar de `identifier`.

### Errores del Inicio de Sesión con HumanID

- **HTTP `401` (`biometric_validation_failed`)**: El HumanID no se pudo abrir con esta selfie o no se encontró un registro que coincida. No se cobra.
- **HTTP `402` (`insufficient_credits`)**: Los créditos del dueño del proyecto no cubren el inicio de sesión.
- **HTTP `403` (`human_id_login_not_configured`)**: El proyecto no tiene una fuente de HumanID vinculada y activa, o el inicio de sesión con HumanID está desactivado.
- **HTTP `403` (`registration_not_completed`)**: El registro que coincide no está completado.
- **HTTP `403` (`human_id_contact_not_verified`)**: El registro que coincide no tiene un correo o un teléfono que la persona haya confirmado con un código enviado a ella. No cuentan un código confirmado en modo demo, un dato que solo se recopiló ni un dato que tu equipo cambió después.
- **HTTP `429` (`human_id_check_limit_reached`)**: En el modo por verificación, la persona llegó a 10 verificaciones cobradas en una hora.

---

## 5. Verificar una Sesión Activa de AppLogin

Verifica siempre el `token` devuelto en tu backend antes de otorgar acceso al usuario:

```bash
curl -X GET "https://api.verifik.co/v2/app-logins/session" \
  -H "Authorization: Bearer <APP_LOGIN_TOKEN>"
```

Devuelve el registro completo de `AppLogin`, su procedencia (`sourceType`, `sourceProject`, `appRegistration`) y los detalles de validación asociados. Los tokens con `stepUpPending: true` (`status: "pending_biometric"`) se rechazan con `403:biometric_step_up_required` hasta completar la verificación biométrica adicional.
