---
id: bot-protection-and-attack-mode
title: 봇·부정행위 방지 및 공격 모드
description: SmartAccess 6가지 봇/부정행위 차단 정책, 영구 디바이스 차단 목록 및 원클릭 공격 모드를 구성하세요
slug: /access/bot-protection-and-attack-mode
---

# 봇·부정행위 방지 및 공격 모드

SmartAccess Phase 2에는 로그인, OTP 및 매직 링크 엔드포인트를 자동화된 남용과 계정 탈취로부터 보호하기 위해 구성 가능한 **6가지 인증 위험 차단 정책**, 영구 **디바이스 핑거프린팅 및 차단 목록**, <strong>원클릭 공격 모드(One-Click Attack Mode)</strong>가 포함되어 있습니다.

---

## 1. 6가지 보안 정책

각 정책은 개별적으로 `"off"`, `"log"`, `"challenge"`, `"verify"` (Step-Up), 또는 `"block"`으로 설정할 수 있습니다.

| 정책 | 키 | 기본 트리거 |
| --- | --- | --- |
| **봇 탐지 (Bot Detection)** | `policies.botDetection` | 정규화된 자동화 점수 `>= 0.8` (헤드리스/WebDriver/소프트웨어 래스터라이저/UA/텔레메트리 신호) |
| **크리덴셜 스터핑 (Credential Stuffing)** | `policies.credentialStuffing` | `15`분 이내에 동일한 IP 또는 디바이스에서 `>= 10`개의 서로 다른 계정에 시도 |
| **무차별 대입 잠금 (Brute Force Lockout)** | `policies.bruteForce` | `>= 5`회 연속 실패 시 단계적 잠금(`15m → 1h → 24h`) + `auth.account_locked` 서명된 웹훅 전송 |
| **일회용 이메일 차단 (Disposable Email Blocking)** | `policies.disposableEmail` | 임시/일회용 이메일 도메인 차단 (예: `mailinator.com`, `yopmail.com`, `10minutemail.com`) |
| **위험 네트워크 탐지 (Risky Network Detection)** | `policies.riskyNetwork` | Tor 출구 노드, VPN, 프록시 및 클라우드 데이터센터 ASN 탐지 |
| **불가능한 이동 (Impossible Travel)** | `policies.impossibleTravel` | 사용자의 마지막 알려진 디바이스 위치에서 `> 500 km` 거리를 `> 1,000 km/h` 속도로 이동한 로그인 플래그 지정 |

---

## 2. 원클릭 공격 모드 (One-Click Attack Mode)

실제 크리덴셜 스터핑 또는 OTP 남용(OTP-pumping) 사고가 발생했을 때 **`1h`**, **`6h`** 또는 **`24h`** 동안 공격 모드를 활성화하세요(시간 만료 시 자동 해제됨).

- **패스키 / 생체인식 / HumanID** 사용을 강제합니다(OTP 및 매직 링크 요청은 `403:attack_mode_active`로 거부).
- 신규 가입을 일시 중지합니다(`pauseNewSignups: true`).
- 위험 네트워크를 차단합니다(`blockRiskyNetworks: true`).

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

## 3. 운영자 보호 정책 및 디바이스 차단 목록 API

| 엔드포인트 | 메서드 | 설명 |
| --- | --- | --- |
| `/v3/auth/protection/:projectFlowId` | `GET` | 현재 6가지 정책 구성, 공격 모드 상태 및 24시간 통계 조회 |
| `/v3/auth/protection/:projectFlowId` | `PUT` | 6가지 정책 또는 임계값의 임의 하위 집합 업데이트 |
| `/v3/auth/protection/:projectFlowId/attack-mode` | `POST` | 공격 모드 활성화(`durationHours: 1 \| 6 \| 24`) 또는 비활성화 |
| `/v3/auth/protection/:projectFlowId/devices` | `GET` | 추적된 `AuthDevice` 핑거프린트 목록 조회(`?status=blocked`, `?duplicatedOnly=true`) |
| `/v3/auth/protection/:projectFlowId/devices/:deviceId/block` | `POST` | 디바이스 핑거프린트 차단(이후 시도에 대해 `403:device_blocked` 반환) |
| `/v3/auth/protection/:projectFlowId/devices/:deviceId/unblock` | `POST` | 차단된 디바이스를 `trusted` 상태로 복원 |
| `/v3/auth/protection/:projectFlowId/events` | `GET` | 페이지네이션된 `AuthRiskEvent` 감사 로그(`?decision=block\|challenge\|verify\|log`) |

새로 관찰된 모든 사용자 디바이스는 서명된 **`auth.new_device`** 웹훅을 발송하며, 여러 계정이 동일한 디바이스 핑거프린트를 공유할 경우 자동으로 `duplicatedDevice: true` 플래그를 지정합니다.
