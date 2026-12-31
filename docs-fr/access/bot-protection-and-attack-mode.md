---
id: bot-protection-and-attack-mode
title: Protection anti-bots/fraude et Mode Attaque
description: Configurez le bouclier anti-bots et anti-fraude à 6 politiques de SmartAccess, la liste noire persistante d'appareils et le Mode Attaque en un clic
slug: /access/bot-protection-and-attack-mode
---

# Protection anti-bots/fraude et Mode Attaque

SmartAccess Phase 2 intègre un **bouclier de risque d'authentification à 6 politiques**, une **prise d'empreinte et liste noire persistante d'appareils**, ainsi qu'un **Mode Attaque en un clic** pour protéger les endpoints de connexion, d'OTP et de liens magiques contre les abus automatisés et les prises de contrôle de comptes.

---

## 1. Les 6 politiques de sécurité

Chaque politique peut être configurée indépendamment sur `"off"`, `"log"`, `"challenge"`, `"verify"` (step-up) ou `"block"` :

| Politique | Clé | Déclencheur par défaut |
| --- | --- | --- |
| **Détection de bots** | `policies.botDetection` | Score d'automatisation normalisé `>= 0.8` (signaux headless/WebDriver/rastériseur logiciel/UA/télémétrie) |
| **Bourrage d'identifiants (credential stuffing)** | `policies.credentialStuffing` | `>= 10` comptes distincts ciblés depuis la même IP ou le même appareil en `15` minutes |
| **Verrouillage force brute** | `policies.bruteForce` | `>= 5` tentatives échouées consécutives → verrouillages progressifs (`15m → 1h → 24h`) + webhook signé `auth.account_locked` |
| **Blocage des e-mails jetables** | `policies.disposableEmail` | Bloque les domaines de messagerie temporaires (par ex. `mailinator.com`, `yopmail.com`, `10minutemail.com`) |
| **Détection de réseaux à risque** | `policies.riskyNetwork` | Détecte les nœuds de sortie Tor, VPN, proxys et ASN de datacenters cloud |
| **Déplacement impossible** | `policies.impossibleTravel` | Signale les connexions à `> 500 km` de la dernière localisation connue de l'appareil à `> 1 000 km/h` |

---

## 2. Mode Attaque en un clic

Activez le Mode Attaque lors d'une vague de credential stuffing ou d'OTP pumping pendant **`1h`**, **`6h`** ou **`24h`** (expiration automatique) :

- Exige **Passkeys / Biométrie / HumanID** (rejette les requêtes OTP et liens magiques avec `403:attack_mode_active`)
- Met en pause les nouvelles inscriptions (`pauseNewSignups: true`)
- Bloque les réseaux à risque (`blockRiskyNetworks: true`)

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

## 3. API opérateur de protection et liste noire d'appareils

| Endpoint | Méthode | Description |
| --- | --- | --- |
| `/v3/auth/protection/:projectFlowId` | `GET` | Récupère la configuration des 6 politiques, l'état du Mode Attaque et les statistiques sur 24 h |
| `/v3/auth/protection/:projectFlowId` | `PUT` | Met à jour n'importe quel sous-ensemble des 6 politiques ou seuils |
| `/v3/auth/protection/:projectFlowId/attack-mode` | `POST` | Active (`durationHours: 1 \| 6 \| 24`) ou désactive le Mode Attaque |
| `/v3/auth/protection/:projectFlowId/devices` | `GET` | Liste les empreintes `AuthDevice` suivies (`?status=blocked`, `?duplicatedOnly=true`) |
| `/v3/auth/protection/:projectFlowId/devices/:deviceId/block` | `POST` | Bloque une empreinte d'appareil (`403:device_blocked` aux prochaines tentatives) |
| `/v3/auth/protection/:projectFlowId/devices/:deviceId/unblock` | `POST` | Rétablit un appareil bloqué au statut `trusted` |
| `/v3/auth/protection/:projectFlowId/events` | `GET` | Journal d'audit paginé `AuthRiskEvent` (`?decision=block\|challenge\|verify\|log`) |

Tout nouvel appareil utilisateur émet un webhook signé **`auth.new_device`** et renseigne automatiquement `duplicatedDevice: true` lorsque plusieurs comptes partagent la même empreinte d'appareil.
