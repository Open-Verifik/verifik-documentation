---
id: consola-configuracion-y-playground
title: Asistente de Configuración en Consola y Playground
description: Lanza un proyecto SmartAccess en menos de 30 segundos con campos DPO opcionales, selector unificado HumanID, Callback de Prueba en Un Clic, Playground Interactivo Step-Up e Inspector de Registros de Login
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

Activa cualquier combinación de métodos de inicio de sesión en una sola cuadrícula de la Etapa 1 antes de definir las políticas de MFA:

- **Phone OTP** (`SMS` / `WhatsApp`)
- **Email OTP**
- **Magic Links**
- **Passkeys (FIDO2 / WebAuthn)**
- **Inicio de sesión con HumanID** (`loginSettings.humanId`): la opción de rostro y prueba de vida. Necesita un proyecto que emita los HumanID. Consulta [de dónde vienen los HumanID](#human-id-source).

### Inicio de sesión con HumanID: elige de dónde vienen los HumanID {#human-id-source}

El inicio de sesión con HumanID es la opción de rostro y prueba de vida de SmartAccess. Las personas reciben su HumanID cuando se registran, así que tu proyecto de SmartAccess necesita saber qué proyecto las registra.

1. En los métodos de inicio de sesión, activa **Inicio de sesión con HumanID**.
2. En **De dónde vienen los HumanID**, elige el proyecto de SmartEnroll que registra a tus personas. Solo los HumanID de ese proyecto pueden iniciar sesión.
3. Si aún no tienes un proyecto de SmartEnroll, selecciona **Crear un proyecto de SmartEnroll**. Se abre en una pestaña nueva. Luego vuelve y selecciona **Actualizar lista**.

El proyecto de SmartEnroll debe ser para personas, no para empresas, y además debe:

- Estar publicado.
- Tener HumanID activado.
- Pedir un correo o un teléfono en el registro y enviarle un código por correo, SMS o WhatsApp. Sin un código nadie demuestra que el contacto es suyo, así que no sirve para decidir quién inicia sesión.
- No estar en modo demo. El modo demo acepta un código de prueba fijo, así que no sirve para decidir quién inicia sesión.

La configuración no continúa hasta que el proyecto elegido cumpla todas estas condiciones.

:::caution
Cuando vinculas un proyecto de SmartEnroll, sus nuevos HumanID solo se pueden abrir mediante el inicio de sesión de Verifik. Si abres los HumanID de ese proyecto por tu cuenta mediante la API, no lo vincules aquí.
:::

#### Configurarlo por API

Guarda la opción y el vínculo en el flujo del proyecto de SmartAccess:

```json
{
  "loginSettings": {
    "humanId": true,
    "humanIdBilling": "active_user"
  },
  "security": {
    "linkedProjects": [
      { "project": "YOUR_SMARTENROLL_PROJECT_ID", "flowType": "onboarding", "target": "personal" }
    ]
  }
}
```

| `loginSettings.humanId` | Significado |
| --- | --- |
| `true` | El inicio de sesión con HumanID está activado. El flujo no puede estar activo sin una fuente utilizable. |
| `false` | El inicio de sesión con HumanID está desactivado, aunque haya una fuente vinculada. |
| Sin definir | Un proyecto de SmartEnroll vinculado no cuenta como fuente. El inicio de sesión con HumanID solo funciona con un proyecto de HumanAuthn vinculado. |

- Un proyecto de **HumanAuthn** también puede ser la fuente (`flowType: "humanAuthn"`). Debe estar activo, pertenecer a la misma cuenta, tener una clave de verificador y no estar en modo demo.
- Un proyecto de SmartEnroll recibe su clave de verificador automáticamente al vincularlo con el inicio de sesión con HumanID activado. La clave nunca se muestra.
- Si guardas sin incluir `security.linkedProjects`, se conservan los vínculos ya almacenados.
- `loginSettings.allowDirectHumanIdInput` es una opción aparte. Decide si las personas pueden presentar su HumanID como imagen QR o texto en lugar de dar un correo o un teléfono.

Al guardar el flujo, la API puede responder:

- **HTTP `400` (`human_id_source_required`)**: El flujo está activo con el inicio de sesión con HumanID activado y no hay una fuente utilizable vinculada.
- **HTTP `400` (`human_id_source_contact_not_verified`)**: El proyecto de SmartEnroll vinculado no envía un código a un correo o un teléfono en el registro.
- **HTTP `400` (`human_id_source_demo_mode`)**: El proyecto vinculado está en modo demo. Desactiva el modo demo en ese proyecto.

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
