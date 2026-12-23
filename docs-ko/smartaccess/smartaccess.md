---
id: smartaccess
title: SmartAccess
description: 플랫폼 접근을 안전하고 효율적으로 관리하는 노코드 비밀번호 없는 인증 솔루션
slug: /smartaccess
---

# SmartAccess

**SmartAccess**는 사용자에게 안전하고 매끄러운 비밀번호 없는(Passwordless) 로그인을 제공하기 위해 설계된 노코드(No-Code) 인증 솔루션입니다. 기업은 이메일, 전화번호, 생체인식 검증 등 다양한 인증 수단을 손쉽게 제공하여 사용자 친화적이면서도 안전한 인증 경험을 구현할 수 있으며, 복잡한 코딩이나 인프라 구축 없이도 이러한 인증 방식을 플랫폼에 통합할 수 있습니다.

<img src="/img/smartaccess/smartaccess-overview.png" alt="SmartAccess 개요" />

## 주요 기능

### 1. 비밀번호 없는 인증 (Passwordless Authentication)

SmartAccess는 보안성과 사용자 경험을 모두 높이기 위해 다양한 비밀번호 없는 인증 수단을 지원합니다.

* **이메일 인증:** 이메일 주소를 입력하면 해당 이메일로 일회용 비밀번호(OTP)를 전송하여 최종 사용자를 인증합니다.
* **전화번호 인증:** 전화번호를 입력하면 SMS 또는 WhatsApp을 통해 일회용 비밀번호(OTP)를 전송하여 최종 사용자를 인증합니다.
* **FIDO2 / WebAuthn 패스키(Passkeys):** 하드웨어 기반 Face ID, Touch ID, Windows Hello 및 보안 키 인증(`acr: "aal2"`)을 지원합니다.
* **실제 매직 링크(Magic Links):** 선택적 동일 브라우저 쿠키 바인딩과 설정 가능한 유효 시간(TTL)을 지원하는 일회용 암호화 이메일 로그인 링크입니다.
* **RFC 6238 TOTP 인증 앱 MFA:** 선택 또는 필수 2단계 인증 앱(Google Authenticator, 1Password, Authy)과 일회용 복구 코드 10개, 운영자 MFA 초기화 기능을 제공합니다.
* **생체인식 인증:** 얼굴 인식(FR)과 라이브니스 탐지(LD)를 결합하여 사용자가 신원을 안전하게 검증하고 실제 사람임을 증명할 수 있습니다.

### 표준 기반 인증 엔진 및 개발자 가이드

SmartAccess는 즉시 사용할 수 있는 완전한 표준 기반 신원 계층과 모듈형 SDK를 포함하고 있습니다.

* **[SmartAccess SDK (`@verifik/access*`)](/verifik-ko/access/sdks):** [Core JS/TS (`/access/sdks/core`)](/verifik-ko/access/sdks/core), [React (`/access/sdks/react`)](/verifik-ko/access/sdks/react), [Next.js (`/access/sdks/nextjs`)](/verifik-ko/access/sdks/nextjs), [Angular (`/access/sdks/angular`)](/verifik-ko/access/sdks/angular)용 공식 패키지입니다.
* **[콘솔 설정 마법사 및 플레이그라운드](/verifik-ko/access/console-setup-and-playground):** 선택적 DPO 입력, 원클릭 `/smart-access-callback` 테스트, Step-Up 플레이그라운드, 확장된 로그인 기록 검사기를 통해 30초 이내에 시작할 수 있습니다.
* **[OAuth 2.0 / OIDC 공급자 및 ES256 JWKS](/verifik-ko/access/oidc-and-jwks):** 표준 디스커버리(`/.well-known/openid-configuration`), 순환형 ES256 키(`/.well-known/jwks.json`), Authorization Code + PKCE(`S256`), 자동 재사용 탐지 기능이 포함된 리프레시 토큰 순환을 제공합니다.
* **[패스키, 매직 링크 및 TOTP MFA](/verifik-ko/access/passkeys-magic-links-mfa):** WebAuthn 패스키, 매직 링크 및 AAL2 TOTP MFA 강제 적용을 위한 엔드투엔드 API입니다.
* **[호스팅 보안 포털 및 셀프 서비스 API](/verifik-ko/access/security-portal):** 최종 사용자가 직접 세션, 패스키, TOTP MFA를 관리할 수 있는 `/account/security` 포털입니다.
* **[GA Step-Up 인증 API](/verifik-ko/access/step-up-authentication)** 및 **[Step-Up 인증 수단](/verifik-ko/access/step-up-methods):** 5가지 수단(`passkey`, `totp`, `face_liveness`, `human_id`, `kyc`)을 지원하는 작업 바인딩 AAL2 챌린지입니다.
* **[통합 인증 사용자, 세션 및 서명된 웹훅](/verifik-ko/access/users-sessions-webhooks):** 차단/차단 해제 및 GDPR 삭제가 가능한 프로젝트별 사용자 디렉터리, 설정 가능한 세션 정책, HMAC-SHA256 서명된 `auth.*` 웹훅을 제공합니다.

### 2. 유연한 구성

SmartAccess를 통해 기업은 비즈니스 요구 사항에 맞게 인증 프로세스를 세밀하게 설정할 수 있습니다. 생체인식 검증을 위한 최소 라이브니스 및 검색 점수를 설정하고, 빠른 검색 또는 정밀 검색 옵션을 선택하며, 더욱 매끄러운 로그인 경험을 위해 최종 사용자에게 **생체인식 인증** 등록을 권장할 수 있습니다.

### 3. 데이터베이스 연동

기존 고객 데이터베이스를 SmartAccess와 연동하는 과정은 간단합니다. 기업은 API를 통해 데이터베이스를 연결하거나 CSV 파일을 사용하여 고객 데이터를 일괄 업로드할 수 있습니다. 또한 API 연결이 올바르게 구성되었는지 확인할 수 있는 테스트 기능도 제공합니다.

### 4. 브랜드 맞춤 설정 옵션

SmartAccess는 브랜드 요구 사항에 맞추어 화면을 자유롭게 꾸밀 수 있는 다양한 맞춤 설정 옵션을 제공합니다.

* **로고 및 이미지 업로드:** 회사의 로고와 관련 이미지를 업로드하여 프로젝트를 개성 있게 구성할 수 있습니다.
* **색상 커스터마이징:** 브랜드 아이덴티티에 어울리도록 인증 화면의 색상 테마를 조정할 수 있습니다.

### 5. 팀 관리

SmartAccess는 프로젝트 소유자가 플랫폼 내에서 팀원을 초대하고 역할을 할당할 수 있는 직관적인 팀 관리 시스템을 제공합니다. 이를 통해 적절한 담당자가 적절한 권한 수준으로 인증 프로세스를 관리하고 모니터링할 수 있습니다.

### 6. 실시간 미리보기

기업은 설정을 최종 게시하기 전에 최종 사용자에게 인증 프로세스가 어떻게 보일지 미리 확인하여, 모든 구성과 디자인 맞춤 설정이 기대에 부합하는지 검증할 수 있습니다.

## 요금 {#pricing}

**매월 로그인하는 처음 50,000명까지는 모든 요금제와 종량제(Pay-as-you-go)에서 무료입니다.** 패스키와 매직 링크 로그인에는 로그인당 요금이 없습니다. 이메일, SMS, WhatsApp 코드는 크레딧에서 결제됩니다. 실제로 인증된 본인이 로그인하고 있음을 증명해야 할 때 **HumanID**를 추가하고, 활성 사용자 기준 또는 검증 건당 기준 중 결제 방식을 선택하세요.

| 요금제 | 무료 인원 / 월 | 50,000명 초과 1명당 | HumanID 활성 사용자당 / 월 | HumanID 검증 건당 | HumanID 할인 |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Pay-as-you-go** | 50,000 | `$0.02` | `$0.20` | `$0.10` | — |
| **SmartBasic** | 50,000 | `$0.015` (25% 할인) | `$0.19` | `$0.095` | 5% 할인 |
| **SmartPlus** | 50,000 | `$0.012` (40% 할인) | `$0.17` | `$0.085` | 15% 할인 |
| **SmartBusiness** | 50,000 | `$0.009` (55% 할인) | `$0.15` | `$0.075` | 25% 할인 |
| **SmartEnterprise** | 50,000 | `$0.005` (75% 할인) | `$0.14` | `$0.07` | 30% 할인 |

또한 유료 요금제의 월 요금은 Verifik의 모든 제품에서 사용할 수 있는 크레딧으로 돌려받습니다. 요금제별 가격은 [Plans & Pricing](/plans-and-pricing#smartaccess-pricing)(영문)을 참조하세요.

### 한 명으로 계산되는 기준

* 한 사람은 로그인 횟수나 방식(이메일, 전화, 매직 링크, 패스키)과 관계없이 **프로젝트별로 달력 월(UTC)마다 한 번**만 계산됩니다.
* 무료 50,000명은 매월 계정 전체에 적용됩니다. 이를 초과한 추가 인원 1명당 단가는 요금제 단가이며, 사용량 페이지에 예상 금액이 표시됩니다.
* HumanID로 로그인한 사람은 50,000명에 포함되지 않습니다. HumanID 요금만 청구됩니다.
* 샌드박스 로그인은 계산되지 않습니다.

### HumanID: 활성 사용자 기준 또는 검증 건당 기준

| 과금 방식 | 지불 내용 | 적합한 경우 |
| --- | --- | --- |
| **활성 사용자 기준** (권장, 기본값) | 한 사람당 달력 월마다 한 번 청구되며, 해당 월의 HumanID 로그인은 무제한입니다. Pay-as-you-go에서 `$0.20`, SmartEnterprise에서는 `$0.14`까지 낮아집니다. | 한 사람이 한 달에 세 번 이상 HumanID로 로그인하는 경우 |
| **검증 건당 기준** | 성공한 HumanID 로그인마다 한 번 청구됩니다. Pay-as-you-go에서 `$0.10`, SmartEnterprise에서는 `$0.07`까지 낮아집니다. | 한 사람이 한 달에 한 번 이하로 HumanID로 로그인하는 경우 |

활성 사용자 1명의 요금은 항상 검증 2건의 요금과 정확히 같습니다. 한 달에 두 번 로그인하면 두 방식의 비용이 같고, **세 번째 로그인부터는 모든 요금제에서 활성 사용자 기준이 더 저렴합니다**.

| 한 사람의 월간 HumanID 로그인 횟수 | 활성 사용자 기준 | 검증 건당 기준 |
| ---: | ---: | ---: |
| 1 | `$0.20` | `$0.10` |
| 2 | `$0.20` | `$0.20` |
| 3 | `$0.20` | `$0.30` |
| 8 | `$0.20` | `$0.80` |

*Pay-as-you-go 요금 기준입니다. 모든 요금제에서 같은 비율이 적용됩니다.*

:::tip 예시
1,000명이 각각 한 달에 8번 HumanID로 로그인하면 Pay-as-you-go에서 활성 사용자 기준 **$200**, 검증 건당 기준 **$800**입니다. SmartBusiness에서는 같은 달의 비용이 활성 사용자 기준 **$150**입니다.
:::

### 과금 방식 선택(`humanIdBilling`)

각 프로젝트는 선택한 값을 `loginSettings.humanIdBilling`에 저장합니다. 프로젝트 설정의 **로그인 방식(Login Methods)** 단계에서 HumanID 방식 옆에서 설정하세요.

| 값 | 의미 |
| --- | --- |
| `"active_user"` | 기본값. 한 사람당 달력 월마다 한 번 청구. |
| `"per_check"` | 성공한 HumanID 로그인마다 한 번 청구. |

```json
{
  "loginSettings": {
    "allowDirectHumanIdInput": true,
    "humanIdBilling": "active_user"
  }
}
```

### 과금 규칙

* 활성 사용자는 HumanID 하나를 의미합니다. HumanID가 두 개인 사람은 활성 사용자 두 명으로 계산됩니다.
* HumanID 로그인 요금은 프로젝트를 소유한 계정의 크레딧에서 결제됩니다.
* 월은 UTC 달력을 따릅니다. 활성 사용자는 해당 월의 첫 HumanID 로그인 시 청구되며, 이후 달의 첫 HumanID 로그인 시에만 다시 청구됩니다.
* 같은 달에 HumanID API를 통해 이미 HumanID 활성 사용자로 청구된 사람은 다시 청구되지 않습니다.
* 샌드박스 및 데모 로그인은 청구되지 않습니다.
* 성공한 HumanID 로그인만 청구됩니다. 얼굴이 일치하지 않는 경우를 포함해 실패한 검증은 청구되지 않습니다.
* 계정의 크레딧이 HumanID 로그인 요금에 부족하면 요청은 `402 insufficient_credits`를 반환합니다. 활성 사용자 기준에서는 해당 월에 이미 결제된 사람은 계속 로그인할 수 있습니다. 유료 요금제는 잔액이 0에서 `$2` 아래까지 내려갈 수 있지만, Pay-as-you-go는 그럴 수 없습니다. 패스키와 매직 링크 로그인은 청구되지 않으며 계속 작동합니다. 이메일, SMS, WhatsApp 코드에도 크레딧이 필요합니다.

## 시작하기

### 1. 기본 구성 (Basic Configuration)

<img src="/img/smartaccess/basic-configuration.png" alt="기본 구성" />

**기본 구성** 단계에서는 SmartAccess 프로젝트의 토대를 마련합니다. 이 단계에서는 인증 프로세스 관리 방식과 사용자 경험을 결정하는 핵심 프로젝트 정보를 입력합니다.

* **프로젝트 이름(Project Name):** 고유하고 직관적인 프로젝트 이름을 지정합니다. 특히 SmartAccess를 통해 여러 프로젝트를 운영할 계획이라면 프로젝트를 쉽게 식별하고 관리할 수 있습니다.
* **허용 국가(Allowed Countries):** 프로젝트에서 지원할 국가를 지정할 수 있습니다. 다양한 국가 목록에서 선택하여 사용자가 위치한 지역의 규정과 표준에 맞게 인증 서비스를 맞춤 구성할 수 있으며, 글로벌 서비스를 운영하는 기업에 특히 유용합니다.
* **연락처 정보(선택 사항):** 데이터 보호 책임자(DPO)의 이름, 이메일, 주소를 입력하려면 접이식 **Compliance / DPO (Optional)** 섹션을 여세요. 새 프로젝트에서는 DPO 필드가 선택 사항이므로 30초 이내에 Step 0을 완료하고 규정 준수 세부 정보는 나중에 채울 수 있습니다.
* **개인정보 처리방침 및 이용약관 URL:** 기존 개인정보 처리방침 및 이용약관 페이지 링크를 연결할 수 있습니다. 사용자는 자신의 데이터가 어떻게 사용되는지 명확히 확인할 수 있으며, 법률 변경이나 회사 정책 변화에 맞춰 언제든 링크를 수정할 수 있습니다.

이 초기 설정을 통해 이후의 모든 단계가 프로젝트의 요구 사항과 규제 의무에 일관되게 부합하도록 기반을 다질 수 있습니다.

### 2. 로그인 방식 구성 (Configure Login Methods)

<img src="/img/smartaccess/login-methods.png" alt="로그인 방식 구성" />

**로그인 방식(Login Methods)** 단계에서는 사용자가 인증하는 방법을 정의합니다. SmartAccess는 비즈니스 요구 사항에 맞게 폭넓게 구성할 수 있는 옵션을 제공합니다.

* **이메일 인증:** 이메일 OTP 인증을 활성화/비활성화하고, 브랜드에 맞춰 언어별 OTP 이메일 템플릿(문구, 색상 또는 커스텀 HTML)을 맞춤 설정할 수 있습니다.
* **전화번호 인증:** SMS 및 WhatsApp을 통한 전화번호 기반 인증을 지원합니다. 사용자층에 따라 SMS, WhatsApp 또는 둘 다 선택할 수 있으며, 프로젝트 설정 시 WhatsApp에서 SMS로의 자동 폴백(fallback)을 지원합니다.
* **영지식 HumanID / HumanAuthn:** 통합 로그인 방식 그리드(`loginSettings.allowDirectHumanIdInput`)에서 **HumanAuthn (Zero-Knowledge HumanID)**을 직접 활성화하거나 HumanAuthn 프로젝트를 연결하여, 중앙 생체인식 템플릿을 저장하지 않고 1:1 암호화 얼굴 검증으로 사용자를 인증할 수 있습니다(`cloud`, `ipfs` 또는 무저장 `none` QR/증명 모드 지원). HumanID 로그인을 사용하려면 프로젝트에 활성 상태의 HumanID 소스가 연결되어 있어야 합니다.
* **HumanID 과금:** HumanID가 켜져 있으면 **활성 사용자 기준**(권장, 기본 선택) 또는 **검증 건당 기준**을 선택합니다. 선택한 값은 `loginSettings.humanIdBilling`에 저장됩니다. 두 방식을 비교하려면 [요금](#pricing)을 참조하세요.
* **생체인식 Step-Up:** `requireBiometricStepUp`을 활성화하면 이메일 또는 전화번호 OTP 이후 전체 세션이 열리기 전에 실시간 얼굴 라이브니스 검증을 요구할 수 있습니다.
* **연결된 SmartEnroll KYC/KYB 프로젝트:** 연결된 프로젝트 전반에서 완료된 SmartEnroll 온보딩 또는 기업 인증(KYB) 기록과 대조하여 신원을 직접 확인할 수 있습니다.

#### 생체인식 인증

<img src="/img/smartaccess/biometric-authentication.png" alt="생체인식 인증" />

* **생체인식 인증:** 얼굴 인식을 통해 사용자가 로그인할 수 있으며, 동작 방식을 세밀하게 제어할 수 있습니다.
  * **라이브니스 점수(Liveness Score):** 라이브니스 탐지 임계값을 사용자 지정합니다. 이 점수는 정지 이미지나 동영상이 아닌 실제 사람으로부터 생체 입력이 들어왔는지 검증하는 엄격도를 결정합니다.
  * **검색 점수(Search Score):** 얼굴 인식의 1:N 검색 정확도 기준을 설정합니다. 점수가 높을수록 보안성이 강화되고 일치 기준이 엄격해지며, 접근을 허용하기 위해 사용자와 더 높은 유사도를 요구합니다. 최적의 성능을 위한 권장 점수는 85%입니다.

<img src="/img/smartaccess/biometric-scores.png" alt="생체인식 점수 구성" />

또한 SmartAccess에는 사전에 생체 정보를 등록하지 않은 사용자가 프로젝트에 접근할 때마다 **얼굴 등록 권장(Recommend Face Registration)** 옵션이 포함되어 있어, 사용자가 가장 안전한 인증 수단에 지속적으로 등록하도록 안내할 수 있습니다.

### 3. 데이터베이스 연결 (Connect to Your Database)

<img src="/img/smartaccess/connect-database.png" alt="데이터베이스 연결" />

**데이터베이스 연결(Connect Database)** 단계는 SmartAccess를 기존 사용자 데이터와 통합하는 데 핵심적인 역할을 합니다. 다양한 데이터 소스에 프로젝트를 연결하여 원활하게 운영할 수 있습니다.

* **API 연동:** API를 통해 고객 데이터베이스를 SmartAccess와 연결합니다. API URL을 입력하고 조회할 데이터 유형(예: 이메일, 전화번호)을 지정하세요. 내장 테스트 기능을 통해 다양한 데이터 쿼리를 시뮬레이션하여 실제 운영 환경에 맞게 연동이 올바르게 구성되었는지 검증할 수 있습니다.
* **CSV 업로드:** CSV 파일을 통한 고객 데이터 일괄 업로드도 지원합니다. 기존 레거시 시스템에서 전환 중이거나 즉시 사용할 수 있는 API가 없는 기업에 적합하며, 업로드 즉시 시스템이 CSV 데이터를 처리하여 인증에 활용할 수 있습니다.

<img src="/img/smartaccess/csv-template.png" alt="CSV 템플릿 다운로드" />

**템플릿 다운로드/업로드:** 템플릿을 다운로드한 후 올바른 기준에 맞게 CSV 파일을 작성하고 업로드하여 최종 편집을 진행하세요.

<img src="/img/smartaccess/csv-upload.png" alt="CSV 업로드 프로세스" />

<img src="/img/smartaccess/csv-data.png" alt="CSV 데이터 처리" />

* **웹훅 구성(Webhook Configuration):** SmartAccess와 백엔드 간의 실시간 통신을 처리할 웹훅을 설정합니다. 로그인 성공, 실패 시도 등 모니터링할 특정 이벤트를 선택하고 알림 시스템과 연동하여 주요 보안 이벤트에 즉각 대응할 수 있습니다.

<img src="/img/smartaccess/webhook-configuration.png" alt="웹훅 구성" />

* **리디렉션 URL 및 원클릭 테스트 콜백:** 인증 후 사용자를 앱으로 돌려보낼 리디렉션 URL(및 OAuth Redirect URI)을 설정합니다. 즉시 테스트하려면 **Use Verifik Test Callback**을 클릭하여 클릭 한 번으로 `${origin}/smart-access-callback`(예: `https://verifik.app/smart-access-callback`)을 채울 수 있습니다.

<img src="/img/smartaccess/redirect-url.png" alt="리디렉션 URL 구성" />

### 4. 인터페이스 맞춤 설정 (Customize the Interface)

**맞춤 설정(Customize)** 단계에서는 SmartAccess 프로젝트의 외관을 브랜드 아이덴티티에 완벽히 일치하도록 다듬을 수 있습니다.

* **로고 업로드:** 회사 로고를 업로드하여 프로젝트 인터페이스를 맞춤 구성합니다. 로고는 모든 사용자 화면에 표시되어 브랜드 인지도를 높이며, 다양한 이미지 형식을 지원합니다.

<img src="/img/smartaccess/logo-upload.png" alt="로고 업로드" />

* **이미지 맞춤 설정:** 로고 외에도 추가 이미지를 업로드하여 인증 페이지의 시각적 완성도를 높이고, 맥락 정보나 제품 안내를 제공할 수 있습니다.

<img src="/img/smartaccess/image-customization.png" alt="이미지 맞춤 설정" />

* **색상 테마 및 시각적 프리셋:** 로고, 커버 이미지, 배경, 버튼, 제목 및 본문 색상을 사용자 지정 HEX 코드로 조정하고 6가지 호스팅 시각적 레이아웃 프리셋(`a`–`f`) 중에서 선택할 수 있습니다.

<img src="/img/smartaccess/color-scheme.png" alt="색상 테마 맞춤 설정" />

이 단계를 통해 보안성과 효율성뿐만 아니라 브랜드 일관성까지 갖춘 인증 화면을 구성할 수 있습니다.

### 5. 팀 관리 (Team Management)

**팀 관리(Team Management)** 단계에서는 프로젝트의 다양한 영역에 누가 접근하고 제어할 수 있는지 직관적으로 관리할 수 있습니다.

* **팀원 초대:** 프로젝트에 팀원을 손쉽게 초대하고, Admin, Viewer, Editor 등 각 팀원에게 필요한 권한만 부여하는 특정 역할을 할당할 수 있습니다.
* **역할 관리:** 세분화된 역할 할당 제어를 제공합니다. 예를 들어 프로젝트 현황만 모니터링하면 되는 사용자에게는 조회 권한을, 구성과 연동을 관리하는 담당자에게는 전체 관리 권한을 부여할 수 있습니다.
* **프로젝트 소유권:** 팀원 추가/제거 및 기본 프로젝트 설정 변경 등 최고 수준의 제어 권한을 가지는 프로젝트 소유자를 지정합니다.

<img src="/img/smartaccess/team-management.png" alt="팀 관리" />

### 6. 마무리 및 게시 (Finalize and Publish)

**마무리 및 게시(Finalize and Publish)** 단계에서는 모든 구성과 맞춤 설정을 최종 점검합니다. 최종 사용자 관점에서 프로젝트가 어떻게 보이고 동작하는지 확인할 수 있는 최종 미리보기 기능을 제공합니다.

* **프로젝트 미리보기:** 게시하기 전에 최종 사용자가 경험할 전체 인증 과정을 직접 시연해 보며 마지막 수정 사항을 점검할 수 있습니다.
* **게시:** 설정이 만족스러우면 **Publish** 버튼을 클릭해 프로젝트를 라이브 상태로 전환합니다. SmartAccess가 즉시 구성을 배포하여 사용자에게 인증 서비스를 제공하며, 필요 시 나중에 게시를 해제하고 추가 수정을 진행할 수 있습니다.
