---
id: console-setup-and-playground
title: 콘솔 설정 마법사 및 플레이그라운드
description: 선택적 DPO 입력, 통합 HumanID 토글, 원클릭 테스트 콜백, 인터랙티브 Step-Up 플레이그라운드, 확장된 로그인 기록 검사기를 활용해 30초 이내에 SmartAccess 프로젝트를 시작하세요
slug: /access/console-setup-and-playground
---

# 콘솔 설정 마법사 및 플레이그라운드

[Verifik SmartAccess 콘솔](https://ai.verifik.co/smart-access/projects)은 초기 구성, 인터랙티브 Step-Up 테스트, 인증 감사 조회를 간소화하여 개발자가 30초 이내에 구축부터 실시간 테스트까지 완료할 수 있도록 지원합니다.

---

## 1. 30초 설정 마법사

### Step 0 — 빠른 기본 구성 (선택적 DPO)

새 SmartAccess 프로젝트를 생성할 때 필수 항목은 **Project Name**과 허용 국가뿐입니다.

- **접이식 Compliance / DPO (Optional):** 데이터 보호 책임자(`dataProtection.name`, `email`, `address`) 필드는 접이식 `<details>` 섹션(**Compliance / DPO (Optional)**) 안에 배치되어 있으며, Step 0에서 `required` 유효성 검사로 차단되지 않습니다.
- **초안 및 편집 상태 보존:** 새 프로젝트에서는 기본적으로 접혀 있으며, 이미 저장된 DPO 정보가 있는 기존 프로젝트를 편집할 때는 자동으로 펼쳐집니다.

### Step 1 — 통합 로그인 방식 그리드

MFA 정책을 설정하기 전에 단일 Stage 1 그리드에서 원하는 로그인 방식 조합을 활성화할 수 있습니다.

- **Phone OTP** (`SMS` / `WhatsApp`)
- **Email OTP**
- **Magic Links**
- **Passkeys (FIDO2 / WebAuthn)**
- **HumanID 로그인** (`loginSettings.humanId`): 얼굴 및 라이브니스 옵션입니다. HumanID를 발급하는 프로젝트가 필요합니다. [HumanID 발급처 선택](#human-id-source)을 참고하세요.

### HumanID 로그인: HumanID 발급처 선택 {#human-id-source}

HumanID 로그인은 SmartAccess의 얼굴 및 라이브니스 옵션입니다. HumanID는 사용자가 등록할 때 발급되므로, SmartAccess 프로젝트에 사용자를 등록하는 프로젝트를 지정해야 합니다.

1. 로그인 방식에서 **HumanID 로그인**을 켭니다.
2. **HumanID 발급처**에서 사용자를 등록하는 SmartEnroll 프로젝트를 선택합니다. 해당 프로젝트의 HumanID만 로그인할 수 있습니다.
3. SmartEnroll 프로젝트가 아직 없으면 **SmartEnroll 프로젝트 만들기**를 선택합니다. 새 탭에서 열립니다. 만든 다음 돌아와서 **목록 새로 고침**을 선택합니다.

SmartEnroll 프로젝트는 기업용이 아닌 개인용이어야 하며, 다음 조건을 충족해야 합니다.

- 게시되어 있어야 합니다.
- HumanID가 켜져 있어야 합니다.
- 가입 시 이메일이나 전화번호를 요청하고 이메일, SMS 또는 WhatsApp으로 코드를 보내야 합니다. 코드가 없으면 연락처가 본인 소유인지 확인되지 않아 로그인 판단에 사용할 수 없습니다.
- 데모 모드가 아니어야 합니다. 데모 모드에서는 고정된 테스트 코드가 허용되므로 로그인 판단에 사용할 수 없습니다.

선택한 프로젝트가 이 조건을 모두 충족할 때까지 설정이 진행되지 않습니다.

:::caution
SmartEnroll 프로젝트를 연결하면 해당 프로젝트에서 새로 발급되는 HumanID는 Verifik 로그인으로만 열 수 있습니다. 해당 프로젝트의 HumanID를 API로 직접 여는 경우 여기에 연결하지 마세요.
:::

#### API로 설정하기

SmartAccess 프로젝트 플로우에 설정과 연결을 저장합니다.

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

| `loginSettings.humanId` | 의미 |
| --- | --- |
| `true` | HumanID 로그인이 켜져 있습니다. 사용 가능한 소스가 없으면 플로우를 활성화할 수 없습니다. |
| `false` | 소스가 연결되어 있어도 HumanID 로그인이 꺼져 있습니다. |
| 설정 안 함 | 연결된 SmartEnroll 프로젝트는 소스로 인정되지 않습니다. HumanID 로그인은 연결된 HumanAuthn 프로젝트가 있을 때만 작동합니다. |

- **HumanAuthn** 프로젝트도 소스로 사용할 수 있습니다(`flowType: "humanAuthn"`). 활성 상태이고, 같은 계정에 속하며, 검증자 키가 있고, 데모 모드가 아니어야 합니다.
- SmartEnroll 프로젝트의 검증자 키는 HumanID 로그인을 켠 상태로 연결할 때 자동으로 생성됩니다. 키는 표시되지 않습니다.
- `security.linkedProjects`를 포함하지 않고 저장하면 이미 저장된 연결이 유지됩니다.
- `loginSettings.allowDirectHumanIdInput`은 별도의 설정입니다. 이메일이나 전화번호 대신 QR 이미지나 텍스트로 HumanID를 제시할 수 있는지를 결정합니다.

플로우를 저장할 때 다음 오류가 반환될 수 있습니다.

- **HTTP `400` (`human_id_source_required`)**: HumanID 로그인이 켜진 활성 플로우에 사용 가능한 소스가 연결되어 있지 않습니다.
- **HTTP `400` (`human_id_source_contact_not_verified`)**: 연결된 SmartEnroll 프로젝트가 가입 시 이메일이나 전화번호로 코드를 보내지 않습니다.
- **HTTP `400` (`human_id_source_demo_mode`)**: 연결된 프로젝트가 데모 모드입니다. 해당 프로젝트의 데모 모드를 끄세요.

---

## 2. 원클릭 Verifik 테스트 콜백

설정 마법사(Step 2)와 **Project Detail → Integrations / OIDC** 모두에서 **Redirect URL**(`integrations.redirectUrl`) 및 **OAuth Redirect URIs**(`projectFlow.oauth.redirectUris`) 옆의 **Use Verifik Test Callback**을 클릭하세요.

- Post-Login Redirect URL에 `${origin}/smart-access-callback`(예: `https://verifik.app/smart-access-callback`)을 채우고, 아직 등록되어 있지 않으면 `oauth.redirectUris`에 추가한 뒤 즉각적인 인라인 상태 피드백을 표시합니다.
- 호스팅 콜백 경로를 열면 반환된 OIDC `code`/`state` 또는 로그인 토큰을 검사하며, `?step_up_proof=...&challenge_id=...`와 함께 돌아온 경우 원클릭 복사 버튼과 디코딩된 JWT 클레임이 포함된 전용 **Step-Up Proof Received** 카드를 렌더링합니다.

---

## 3. 인터랙티브 Step-Up 플레이그라운드

**Project Detail → Security** 내부에서 백엔드 보일러플레이트 코드를 작성하지 않고도 [Step-Up 인증](/verifik-ko/access/step-up-authentication)을 엔드투엔드로 테스트할 수 있습니다.

1. **주체 및 작업 선택:** 기존 `AuthUser`를 선택(또는 `email` / `authUserId` 입력)하고, 프리셋 `actionType`(`wire_transfer`, `change_email`, `delete_account`, `export_keys` 또는 커스텀)을 고른 뒤 `actionMetadata` JSON을 편집합니다.
2. **허용 수단 선택:** 지원되는 5가지 수단(`totp`, `passkey`, `face_liveness`, `human_id`, `kyc`) 중 원하는 조합을 토글합니다.
3. **테스트 콜백 승인 및 실행:** `POST /v3/auth/step-up`을 호출하고 `challengeId`, `actionHash`, 만료 시간을 표시하며, `https://access.verifik.co/step-up/:challengeId?returnUrl=...` 실행/복사 링크를 제공합니다.
4. **Proof 토큰 검증:** `/smart-access-callback`에서 반환된 `verifik.step_up+jwt`를 **Verify Proof Token** 패널에 붙여넣어 `POST /v3/auth/step-up/verify`를 호출하고 검증 상태, `verifiedMethod`, `amr`, `actionHash` 일치 여부 및 디코딩된 클레임을 확인합니다.

---

## 4. 확장된 로그인 기록 검사기

**Project Detail → Records**에서는 모든 `AppLogin` 이벤트가 반응형 시맨틱 테이블(좁은 화면에서는 스택 카드로 깔끔하게 전환됨)로 렌더링되며, 다음 항목을 표시하는 네이티브 `<dialog>` 상세 검사기를 제공합니다.

- **IP 주소 및 지리적 위치**
- **디바이스 요약, User-Agent 및 핑거프린트 해시**
- **봇 및 위험 점수 배지** (`accessControlLog`에서 트리거된 위험 정책 및 공격 모드 상태 포함)
- **인증 방식, `AMR` 및 `ACR` 수준** (`aal1` / `aal2`)
- 차단되거나 거부된 로그인 시도에 대한 **실패 사유**

---

## 관련 가이드

- [Access API 개요](/verifik-ko/access)
- [SmartAccess SDK (`@verifik/access*`)](/verifik-ko/access/sdks)
- [GA Step-Up 인증 API](/verifik-ko/access/step-up-authentication)
- [호스팅 보안 포털](/verifik-ko/access/security-portal)
