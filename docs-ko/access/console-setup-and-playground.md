---
id: console-setup-and-playground
title: 콘솔 설정 마법사 및 플레이그라운드
description: 선택적 DPO 입력, 통합 HumanAuthn 토글, 원클릭 테스트 콜백, 인터랙티브 Step-Up 플레이그라운드, 확장된 로그인 기록 검사기를 활용해 30초 이내에 SmartAccess 프로젝트를 시작하세요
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

라이브니스 임계값(`livenessMinScore`, `compareMinScore`)과 MFA 정책을 조정하기 전에 단일 Stage 1 그리드에서 원하는 인증 수단 조합을 활성화할 수 있습니다.

- **Phone OTP** (`SMS` / `WhatsApp`)
- **Email OTP**
- **Magic Links**
- **Passkeys (FIDO2 / WebAuthn)**
- **Biometric Liveness**
- **HumanAuthn (Zero-Knowledge HumanID)** (`loginSettings.allowDirectHumanIdInput`) — 기본 로그인 방식 그리드와 실시간 Sign-In 미리보기에 직접 통합되어 있습니다.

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
