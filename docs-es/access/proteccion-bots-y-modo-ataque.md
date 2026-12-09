---
id: proteccion-bots-y-modo-ataque
title: Protección contra Bots, Fraude y Modo Ataque
description: Configura el escudo de riesgo Auth de 6 políticas de SmartAccess, lista de bloqueo persistente de dispositivos y Modo Ataque en un clic
slug: /acceso/proteccion-bots-y-modo-ataque
---

# Protección contra Bots, Fraude y Modo Ataque

SmartAccess Fase 2 incluye un **Escudo de Riesgo Auth de 6 Políticas** configurable, **Huella Digital y Lista de Bloqueo Persistente de Dispositivos** y **Modo Ataque en Un Clic** para proteger los endpoints de inicio de sesión, OTP y magic link contra abuso automatizado y robo de cuentas.

---

## 1. Las 6 Políticas de Seguridad

Cada política puede configurarse independientemente como `"off"`, `"log"`, `"challenge"`, `"verify"` (step-up) o `"block"`:

| Política | Clave | Disparador por Defecto |
| --- | --- | --- |
| **Detección de Bots** | `policies.botDetection` | Puntuación normalizada de automatización `>= 0.8` (señales headless/WebDriver/rasterizador de software/UA/telemetría) |
| **Credential Stuffing** | `policies.credentialStuffing` | `>= 10` cuentas distintas intentadas desde la misma IP o dispositivo en `15` minutos |
| **Bloqueo por Fuerza Bruta** | `policies.bruteForce` | `>= 5` intentos fallidos consecutivos → bloqueos progresivos (`15m → 1h → 24h`) + webhook firmado `auth.account_locked` |
| **Bloqueo de Correos Desechables** | `policies.disposableEmail` | Bloquea dominios de correo temporal o desechable (p. ej., `mailinator.com`, `yopmail.com`, `10minutemail.com`) |
| **Detección de Redes de Riesgo** | `policies.riskyNetwork` | Detecta nodos de salida Tor, VPNs, proxies y ASNs de centros de datos en la nube |
| **Viaje Imposible** | `policies.impossibleTravel` | Marca inicios de sesión a `> 500 km` de la última ubicación conocida del dispositivo del usuario a `> 1,000 km/h` |

---

## 2. Modo Ataque en Un Clic

Activa el Modo Ataque durante un incidente activo de credential stuffing o bombeo de OTP por **`1h`**, **`6h`** o **`24h`** (expira automáticamente):

- Exige **Passkeys / Biometría / HumanID** (rechaza solicitudes OTP y magic link con `403:attack_mode_active`)
- Pausa nuevos registros (`pauseNewSignups: true`)
- Bloquea redes de riesgo (`blockRiskyNetworks: true`)

```http
POST https://api.verifik.co/v3/auth/protection/:projectFlowId/attack-mode
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "enabled": true,
  "durationHours": 6
}
```

---

## 3. API de Protección y Lista de Bloqueo de Dispositivos (Operador)

| Endpoint | Método | Descripción |
| --- | --- | --- |
| `/v3/auth/protection/:projectFlowId` | `GET` | Obtiene la configuración actual de 6 políticas, estado de Modo Ataque y estadísticas de 24h |
| `/v3/auth/protection/:projectFlowId` | `PUT` | Actualiza cualquier subconjunto de las 6 políticas o umbrales |
| `/v3/auth/protection/:projectFlowId/attack-mode` | `POST` | Activa (`durationHours: 1 \| 6 \| 24`) o desactiva el Modo Ataque |
| `/v3/auth/protection/:projectFlowId/devices` | `GET` | Lista huellas de dispositivos `AuthDevice` rastreados (`?status=blocked`, `?duplicatedOnly=true`) |
| `/v3/auth/protection/:projectFlowId/devices/:deviceId/block` | `POST` | Bloquea una huella de dispositivo (`403:device_blocked` en intentos futuros) |
| `/v3/auth/protection/:projectFlowId/devices/:deviceId/unblock` | `POST` | Restaura un dispositivo bloqueado a `trusted` |
| `/v3/auth/protection/:projectFlowId/events` | `GET` | Registro de auditoría paginado `AuthRiskEvent` (`?decision=block\|challenge\|verify\|log`) |

Cada nuevo dispositivo de usuario detectado emite un webhook firmado **`auth.new_device`** y marca automáticamente `duplicatedDevice: true` cuando varias cuentas comparten la misma huella de dispositivo.
