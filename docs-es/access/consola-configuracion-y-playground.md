---
id: consola-configuracion-y-playground
title: Asistente de Configuración en Consola y Playground
description: Lanza un proyecto SmartAccess en menos de 30 segundos con campos DPO opcionales, selector unificado HumanAuthn, Callback de Prueba en Un Clic, Playground Interactivo Step-Up e Inspector de Registros de Login
slug: /acceso/consola-configuracion-y-playground
---

# Asistente de Configuración en Consola y Playground

La [Consola Verifik SmartAccess](https://ai.verifik.co/smart-access/projects) agiliza la configuración inicial, las pruebas interactivas de Step-Up y la auditoría de inicios de sesión para que los desarrolladores pasen de cero a pruebas en vivo en menos de 30 segundos.

---

## 1. Asistente de Configuración en 30 Segundos

### Paso 0 — Configuración Básica Rápida (DPO Opcional)

Crear un nuevo proyecto SmartAccess solo requiere **Nombre del Proyecto** y países permitidos:

- **Sección Desplegable Compliance / DPO (Optional):** Los campos del Oficial de Protección de Datos (`dataProtection.name`, `email`, `address`) viven dentro de una sección desplegable `<details>` (**Compliance / DPO (Optional)**) sin validaciones `required` que bloqueen el Paso 0.
- **Preservación en Borrador y Edición:** La sección permanece colapsada por defecto en proyectos nuevos y se expande automáticamente al editar un proyecto existente que ya tenga datos de DPO guardados.

### Paso 1 — Cuadrícula Unificada de Métodos de Inicio de Sesión

Activa cualquier combinación de factores de autenticación en una sola cuadrícula de la Etapa 1 antes de ajustar umbrales de vida (`livenessMinScore`, `compareMinScore`) y políticas MFA:

- **Phone OTP** (`SMS` / `WhatsApp`)
- **Email OTP**
- **Magic Links**
- **Passkeys (FIDO2 / WebAuthn)**
- **Biometric Liveness**
- **HumanAuthn (Zero-Knowledge HumanID)** (`loginSettings.allowDirectHumanIdInput`) — integrado directamente en la cuadrícula principal de métodos de login y en la vista previa en vivo.

---

## 2. Callback de Prueba Verifik en Un Clic

Junto a **Redirect URL** (`integrations.redirectUrl`) y **OAuth Redirect URIs** (`projectFlow.oauth.redirectUris`), tanto en el Asistente de Configuración (Paso 2) como en **Detalle del Proyecto → Integrations / OIDC**, haz clic en **Use Verifik Test Callback**:

- Rellena `${origin}/smart-access-callback` (por ejemplo `https://verifik.app/smart-access-callback`) como URL de redirección posterior al inicio de sesión y la agrega a `oauth.redirectUris` si aún no está presente, mostrando confirmación inmediata en línea.
- Al abrir la ruta de callback alojada, esta inspecciona el `code`/`state` de OIDC o tokens de inicio de sesión devueltos y muestra una tarjeta dedicada **Step-Up Proof Received** con botón de copia en un clic y los claims JWT decodificados cada vez que regresa con `?step_up_proof=...&challenge_id=...`.

---

## 3. Playground Interactivo Step-Up

Dentro de **Detalle del Proyecto → Security**, prueba de extremo a extremo la [Autenticación Step-Up](/verifik-es/acceso/autenticacion-step-up) sin escribir código de prueba en backend:

1. **Selecciona Sujeto y Acción:** Elige un `AuthUser` existente (o ingresa `email` / `authUserId`), selecciona un `actionType` predefinido (`wire_transfer`, `change_email`, `delete_account`, `export_keys` o personalizado) y edita el JSON de `actionMetadata`.
2. **Elige Métodos Permitidos:** Marca cualquier combinación de los 5 factores soportados (`totp`, `passkey`, `face_liveness`, `human_id`, `kyc`).
3. **Autoriza Callback de Prueba y Lanza:** Llama a `POST /v3/auth/step-up`, muestra `challengeId`, `actionHash` y expiración, y entrega un enlace para abrir o copiar hacia `https://access.verifik.co/step-up/:challengeId?returnUrl=...`.
4. **Verifica el Token de Prueba:** Pega el `verifik.step_up+jwt` devuelto desde `/smart-access-callback` en el panel **Verify Proof Token** para invocar `POST /v3/auth/step-up/verify` e inspeccionar el estado de verificación, `verifiedMethod`, `amr`, coincidencia de `actionHash` y claims decodificados.

---

## 4. Inspector Ampliado de Registros de Login

En **Detalle del Proyecto → Records**, cada evento `AppLogin` se renderiza en una tabla semántica adaptable (que colapsa en tarjetas apiladas en pantallas estrechas) junto a un inspector modal nativo `<dialog>` que muestra:

- **Dirección IP y Geolocalización**
- **Resumen de Dispositivo, User-Agent y Fingerprint Hash**
- **Insignia de Puntuación de Bot y Riesgo** (incluyendo políticas de riesgo disparadas y estado de Modo Ataque desde `accessControlLog`)
- **Método de Auth, `AMR` y Nivel `ACR`** (`aal1` / `aal2`)
- **Motivo de Fallo** para intentos de inicio de sesión bloqueados o rechazados

---

## Guías Relacionadas

- [Resumen de Access API](/verifik-es/acceso)
- [SDKs de SmartAccess (`@verifik/access*`)](/verifik-es/acceso/sdks)
- [API GA de Autenticación Step-Up](/verifik-es/acceso/autenticacion-step-up)
- [Portal de Seguridad Alojado](/verifik-es/acceso/portal-de-seguridad)
