---
id: bot-protection-and-attack-mode
title: Bot & Fraud Protection & Attack Mode
description: Configure SmartAccess 6-policy bot/fraud shield, persistent device blocklist, and One-Click Attack Mode
slug: /access/bot-protection-and-attack-mode
---

# Bot & Fraud Protection & Attack Mode

SmartAccess Phase 2 includes a configurable **6-Policy Auth Risk Shield**, persistent **Device Fingerprinting & Blocklist**, and **One-Click Attack Mode** to protect login, OTP, and magic-link endpoints against automated abuse and account takeover.

---

## 1. The 6 Security Policies

Each policy can be independently set to `"off"`, `"log"`, `"challenge"`, `"verify"` (step-up), or `"block"`:

| Policy | Key | Default Trigger |
| --- | --- | --- |
| **Bot Detection** | `policies.botDetection` | Normalized automation score `>= 0.8` (headless/WebDriver/software rasterizer/UA/telemetry signals) |
| **Credential Stuffing** | `policies.credentialStuffing` | `>= 10` distinct accounts attempted from the same IP or device within `15` minutes |
| **Brute Force Lockout** | `policies.bruteForce` | `>= 5` consecutive failed attempts → progressive lockouts (`15m → 1h → 24h`) + `auth.account_locked` signed webhook |
| **Disposable Email Blocking** | `policies.disposableEmail` | Blocks burner / temporary email domains (e.g., `mailinator.com`, `yopmail.com`, `10minutemail.com`) |
| **Risky Network Detection** | `policies.riskyNetwork` | Detects Tor exit nodes, VPNs, proxies, and cloud datacenter ASNs |
| **Impossible Travel** | `policies.impossibleTravel` | Flags logins `> 500 km` from the user's last known device location at `> 1,000 km/h` |

---

## 2. One-Click Attack Mode

Activate Attack Mode during an active credential-stuffing or OTP-pumping incident for **`1h`**, **`6h`**, or **`24h`** (auto-expires automatically):

- Requires **Passkeys / Biometrics / HumanID** (rejects OTP & magic-link requests with `403:attack_mode_active`)
- Pauses new sign-ups (`pauseNewSignups: true`)
- Blocks risky networks (`blockRiskyNetworks: true`)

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

## 3. Operator Protection & Device Blocklist API

| Endpoint | Method | Description |
| --- | --- | --- |
| `/v3/auth/protection/:projectFlowId` | `GET` | Fetch current 6-policy config, Attack Mode state, and 24h stats |
| `/v3/auth/protection/:projectFlowId` | `PUT` | Update any subset of the 6 policies or thresholds |
| `/v3/auth/protection/:projectFlowId/attack-mode` | `POST` | Enable (`durationHours: 1 \| 6 \| 24`) or disable Attack Mode |
| `/v3/auth/protection/:projectFlowId/devices` | `GET` | List tracked `AuthDevice` fingerprints (`?status=blocked`, `?duplicatedOnly=true`) |
| `/v3/auth/protection/:projectFlowId/devices/:deviceId/block` | `POST` | Block a device fingerprint (`403:device_blocked` on future attempts) |
| `/v3/auth/protection/:projectFlowId/devices/:deviceId/unblock` | `POST` | Restore a blocked device to `trusted` |
| `/v3/auth/protection/:projectFlowId/events` | `GET` | Paginated `AuthRiskEvent` audit log (`?decision=block\|challenge\|verify\|log`) |

Every newly seen user device emits a signed **`auth.new_device`** webhook and automatically flags `duplicatedDevice: true` when multiple accounts share the same device fingerprint.
