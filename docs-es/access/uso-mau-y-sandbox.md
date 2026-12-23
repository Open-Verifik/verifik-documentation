---
id: uso-mau-y-sandbox
title: Medición MAU y Modo Sandbox
description: Rastrea Usuarios Activos Mensuales (MAU) deduplicados, consumo adicional de biometría/step-up y cómo funciona el modo sandbox en api.verifik.co
slug: /acceso/uso-mau-y-sandbox
---

# Medición MAU y Modo Sandbox

SmartAccess mide el consumo utilizando un motor escalable de **Usuarios Activos Mensuales (MAU)** deduplicados por `AuthUser._id` por mes UTC (`YYYY-MM`). La sección 2 explica qué hace, y qué no hace, el modo sandbox en `https://api.verifik.co`.

---

## 1. Medición MAU Deduplicada

- **Sin doble conteo:** Sin importar si un usuario final inicia sesión vía OTP por Correo, OTP por Teléfono, Magic Link, Passkey FIDO2, OIDC, Prueba de Vida Facial o HumanID Zero-Knowledge en el mismo mes de facturación, se cuenta como **1 único MAU** (`AuthActiveUserPeriod`).
- **Seguimiento de MAU Recurrentes:** SmartAccess registra por separado los **MAU Recurrentes** (`returningMau`, usuarios que regresan en un día calendario UTC posterior al de creación de su cuenta) junto al total de MAU únicos.
- **Contadores adicionales de Biometría y Step-Up:** Las autenticaciones con Prueba de Vida Facial / HumanID y las pruebas Step-Up GA se miden de forma transparente en `live.biometricAddOnUses` y `live.stepUpCompleted`.

### Consultar Resumen de Consumo

```http
GET https://api.verifik.co/v3/auth/usage?project=YOUR_PROJECT_ID&period=2026-11
Authorization: Bearer <OPERATOR_JWT>
```

**Respuesta:**

```json
{
  "data": {
    "period": "2026-11",
    "projectId": "YOUR_PROJECT_ID",
    "sandboxMode": false,
    "plan": {
      "name": "SmartAccess Free Tier (50k MAU)",
      "code": "smart_access_mau_free",
      "billingModel": "mau",
      "mauIncluded": 50000,
      "mauOveragePrice": 0.015,
      "biometricStepUpPrice": 0.07
    },
    "live": {
      "totalLogins": 42,
      "uniqueMau": 18,
      "returningMau": 11,
      "stepUpCompleted": 5,
      "biometricAddOnUses": 2,
      "overageMau": 0,
      "mauUtilizationPct": 0.04,
      "estimatedOverageUsd": 0.14
    },
    "humanId": {
      "activeUsers": 3,
      "checks": 0,
      "amount": 0.6
    },
    "sandbox": {
      "totalLogins": 14,
      "stepUpCompleted": 3,
      "biometricAddOnUses": 0
    }
  }
}
```

`humanId` informa el HumanID cobrado por los inicios de sesión de SmartAccess en el período: `activeUsers` cobrados por usuario activo, `checks` cobrados uno por uno y `amount` en créditos. Los tres son `0` cuando no se cobró nada.

---

## 2. Modo sandbox

### Inicios de sesión SmartAccess y Proyectos Demo (`project.demoMode`)

En `https://api.verifik.co`, los inicios de sesión y las pruebas Step-Up de SmartAccess siempre entregan códigos y enlaces reales y cuentan como MAU reales. El interruptor de sandbox de SmartAccess (`POST /v3/auth/usage/sandbox-mode`) no está disponible en la API pública: responde `403 sandbox_mode_not_available_in_production`. Los contadores `sandbox.*` de la respuesta de uso de arriba se quedan en `0`.

> **Proyectos Demo y Pruebas Step-Up `sandbox: true`:** Los proyectos configurados con `project.demoMode: true` en producción emiten **`sandbox: true`** en desafíos Step-Up, JWTs de prueba, respuestas de `verify` y webhooks `auth.step_up_completed`, y **omiten la comparación facial en vivo y las comprobaciones de vigencia KYC**. Los backends en producción deben exigir **`sandbox !== true`** (usando el valor por defecto `allowSandbox: false` en `@verifik/access` y `@verifik/access-nextjs`) para que nunca se acepten pruebas de demo/sandbox en acciones reales de producción.

### APIs de verificación

Para probar las APIs de verificación sin gastar créditos, pon tu cuenta en **modo sandbox** en `https://api.verifik.co`. No hay un host aparte.

- El modo sandbox es el indicador `sandboxMode` de la configuración de tu cuenta (`/v2/client-settings`). Solo el dueño de la cuenta o un miembro del equipo con permiso para gestionar llaves API puede cambiarlo. Tu token actual sigue el indicador desde la siguiente solicitud.
- Mientras está activo, los endpoints con soporte de sandbox devuelven datos sintéticos en vez de consultar la fuente oficial y **no se descuentan créditos**. La excepción son OCR Scan Studio, Scan Pro y Scan Agent, que se cobran normalmente.
- Números de prueba: `10000001` a `10000010` devuelven personas sintéticas fijas (por ejemplo, `10000001` es MARIA ELENA LOPEZ GARCIA en el endpoint de cédula de Colombia). `90040401` devuelve `404 Record not found.` y `90050001` devuelve `500 Server error.`. Algunos endpoints indican sus propios valores de prueba en su página.
- Desactiva el modo sandbox antes de salir a producción. Las solicitudes reales consultan las fuentes oficiales y se cobran.

