---
id: bot-protection-and-attack-mode
title: Proteção contra bots, fraude e Attack Mode
description: Configure o escudo de proteção contra bots e fraude em 6 políticas do SmartAccess, lista de bloqueio persistente de dispositivos e Attack Mode em um clique
slug: /access/bot-protection-and-attack-mode
---

# Proteção contra bots, fraude e Attack Mode

O SmartAccess Fase 2 inclui um **Escudo de risco de autenticação em 6 políticas**, **impressão digital e lista de bloqueio persistente de dispositivos** e **Attack Mode em um clique** para proteger endpoints de login, OTP e magic link contra abuso automatizado e tomada de contas.

---

## 1. As 6 políticas de segurança

Cada política pode ser configurada independentemente como `"off"`, `"log"`, `"challenge"`, `"verify"` (step-up) ou `"block"`:

| Política | Chave | Gatilho padrão |
| --- | --- | --- |
| **Detecção de bots** | `policies.botDetection` | Pontuação normalizada de automação `>= 0.8` (sinais de navegador headless / WebDriver / rasterizador por software / UA / telemetria) |
| **Preenchimento de credenciais (credential stuffing)** | `policies.credentialStuffing` | `>= 10` contas distintas tentadas a partir do mesmo IP ou dispositivo em `15` minutos |
| **Bloqueio por força bruta** | `policies.bruteForce` | `>= 5` falhas consecutivas → bloqueios progressivos (`15m → 1h → 24h`) + webhook assinado `auth.account_locked` |
| **Bloqueio de e-mail descartável** | `policies.disposableEmail` | Bloqueia domínios de e-mail temporários/descartáveis (por exemplo, `mailinator.com`, `yopmail.com`, `10minutemail.com`) |
| **Detecção de rede de risco** | `policies.riskyNetwork` | Detecta nós de saída Tor, VPNs, proxies e ASNs de datacenters em nuvem |
| **Viagem impossível** | `policies.impossibleTravel` | Sinaliza logins a `> 500 km` da última localização conhecida do dispositivo a `> 1.000 km/h` |

---

## 2. Attack Mode em um clique

Ative o Attack Mode durante um incidente ativo de credential stuffing ou OTP pumping por **`1h`**, **`6h`** ou **`24h`** (expira automaticamente ao término do período):

- Exige **Passkeys / Biometria / HumanID** (rejeita requisições de OTP e magic link com `403:attack_mode_active`)
- Pausa novos cadastros (`pauseNewSignups: true`)
- Bloqueia redes de risco (`blockRiskyNetworks: true`)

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

## 3. API de proteção e lista de bloqueio de dispositivos (operador)

| Endpoint | Método | Descrição |
| --- | --- | --- |
| `/v3/auth/protection/:projectFlowId` | `GET` | Obtém a configuração atual das 6 políticas, o estado do Attack Mode e estatísticas de 24h |
| `/v3/auth/protection/:projectFlowId` | `PUT` | Atualiza qualquer subconjunto das 6 políticas ou limiares |
| `/v3/auth/protection/:projectFlowId/attack-mode` | `POST` | Ativa (`durationHours: 1 \| 6 \| 24`) ou desativa o Attack Mode |
| `/v3/auth/protection/:projectFlowId/devices` | `GET` | Lista impressões digitais `AuthDevice` rastreadas (`?status=blocked`, `?duplicatedOnly=true`) |
| `/v3/auth/protection/:projectFlowId/devices/:deviceId/block` | `POST` | Bloqueia uma impressão digital de dispositivo (`403:device_blocked` em tentativas futuras) |
| `/v3/auth/protection/:projectFlowId/devices/:deviceId/unblock` | `POST` | Restaura um dispositivo bloqueado para `trusted` |
| `/v3/auth/protection/:projectFlowId/events` | `GET` | Registro paginado de auditoria `AuthRiskEvent` (`?decision=block\|challenge\|verify\|log`) |

Todo novo dispositivo visto para um usuário emite um webhook assinado **`auth.new_device`** e marca automaticamente `duplicatedDevice: true` quando múltiplas contas compartilham a mesma impressão digital de dispositivo.
