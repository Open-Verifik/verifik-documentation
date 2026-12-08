---
id: uso-mau-y-sandbox
title: Medición MAU y Modo Sandbox sin Costo
description: Rastrea Usuarios Activos Mensuales (MAU) deduplicados, consumo adicional de biometría/step-up y Modo Sandbox sin costo en SmartAccess
slug: /acceso/uso-mau-y-sandbox
---

# Medición MAU y Modo Sandbox sin Costo

SmartAccess mide el consumo utilizando un motor escalable de **Usuarios Activos Mensuales (MAU)** deduplicados por `AuthUser._id` por mes UTC (`YYYY-MM`), junto con un **Modo Sandbox** sin costo para que los equipos puedan integrar y probar cada método de autenticación antes de salir a producción.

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
    "sandbox": {
      "totalLogins": 14,
      "stepUpCompleted": 3,
      "biometricAddOnUses": 0
    }
  }
}
```

---

## 2. Modo Sandbox sin Costo

El Modo Sandbox existe solo en el **entorno sandbox** (`https://sandbox-api.verifik.co`). La API de producción (`https://api.verifik.co`) nunca trata un espacio de trabajo como Sandbox: en producción siempre se entregan códigos y enlaces reales y se factura normalmente, y el endpoint de activación responde `403 sandbox_mode_not_available_in_production`.

Activa el Modo Sandbox en tu espacio de trabajo desde la tarjeta de Detalle de Proyecto SmartAccess o vía API (`ClientSettings.sandboxMode: true`):

```http
POST https://sandbox-api.verifik.co/v3/auth/usage/sandbox-mode
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "enabled": true
}
```

Cuando el **Modo Sandbox** está activo:

1. **Cero MAU facturables:** Los inicios de sesión y pruebas Step-Up incrementan únicamente los contadores `sandbox.*` y nunca incrementan `live.uniqueMau` ni `estimatedOverageUsd`.
2. **OTP fijo, sin entrega real:** El OTP por correo y el OTP por teléfono usan el OTP fijo configurado en el proyecto y nunca envían correo, SMS ni WhatsApp. Un proyecto sandbox sin OTP fijo configurado recibe `412 sandbox_otp_not_configured` (sin envío de respaldo). Los Magic Links no se envían por correo en Modo Sandbox (`sent: false`, `deliverySkipped: "sandbox_mode"`). Las respuestas se marcan con `sandbox: true` y nunca se devuelven OTPs ni URLs de verificación en las respuestas HTTP.
3. **Etiquetado explícito de Sandbox:** Los JWTs de sesión y JWTs de Prueba ES256 Step-Up emitidos incluyen `"sandbox": true` para que los servicios consumidores nunca confundan tokens de sandbox con sesiones reales de producción.
