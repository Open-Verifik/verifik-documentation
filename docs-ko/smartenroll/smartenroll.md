---
id: smartenroll
title: "SmartEnroll"
description: "안전하고 매끄러운 사용자 온보딩을 위한 노코드 솔루션"
slug: /smartenroll
---

import { Mail, Phone, ScanFace, FileText, Database, Palette } from 'lucide-react';

# SmartEnroll

**SmartEnroll**은 안전하고 매끄러운 사용자 온보딩을 위한 노코드 솔루션입니다. 복잡한 맞춤 UI 개발 없이 이메일, 전화번호, 생체 인증, 문서 검증, AML 스크리닝, 문서 변조 확인 등을 브랜드가 적용된 하나의 플로우로 결합할 수 있습니다.

:::tip 호스팅과 자체 호스팅 비교
이 가이드에서는 [Smart-Agent](https://ai.verifik.co/smart-enroll/projects)에서 **호스팅 SmartEnroll 플로우**를 설정합니다. 백엔드를 완전히 제어하거나 맞춤 프런트엔드 UI가 필요하면 [SmartEnroll API 컴패니언](/verifik-ko/smartenroll/smartenroll-api-companion)과 [SmartEnroll 셀프 호스팅](/verifik-ko/smart-enroll-self-hosted)을 참조하세요.
:::

## 개요

SmartEnroll은 최고 수준의 보안 표준을 유지하면서 사용자 온보딩을 간소화하는 종합 KYC(Know Your Customer) 솔루션입니다. 2단계의 **문서 라이브니스**와 통합된 **HumanID(HumanAuthn)** 영지식 생체 자격 증명을 포함한 전체 검증 도구를 제공하며, 대시보드, REST API 또는 [Verifik MCP](/verifik-ko/ai/mcp)로 사용자 지정할 수 있습니다.

:::info HumanID(HumanAuthn)가 이제 SmartEnroll에 통합되었습니다
**HumanAuthn**이 이제 SmartEnroll ProjectFlows에 직접 내장되었습니다(`projectFlow.humanAuthn`, `projectFlow.liveness.kycType`, `projectFlow.storage.provider: "ipfs" | "cloud" | "none"`). 활성화하면 SmartEnroll 플로우 완료 시 개인정보를 보호하는 **HumanID** 자격 증명이 자동 발급되며(`AppRegistration.zelfKey`에 연결되고 `onboarding_app_registration_completed`로 전송), 별도의 제품 플로우가 필요하지 않습니다.
:::

:::tip 2단계 자동 문서 라이브니스
`projectFlow.documents.documentLiveness`를 활성화하면 문서 촬영 중 4개 파이프라인의 제시 공격 감지(화면 재촬영, 인쇄 사본, 사진 교체, 디지털 조작)가 자동 실행됩니다. 실패하면 HTTP `409 document_liveness_failed`를 반환하기 전에 `onboarding_document_liveness_failed`를 전송하고, 통과하면 `documentLiveness` 분석 요약을 `DocumentValidation` 기록에 연결합니다.
:::

## 주요 기능

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Mail size={20} style={{display: 'inline', marginRight: '8px'}} />Email Verification</h3>
      </div>
      <div className="card__body">
        <p>Validate email addresses with OTP verification to ensure authentic user registration.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Phone size={20} style={{display: 'inline', marginRight: '8px'}} />Phone Verification</h3>
      </div>
      <div className="card__body">
        <p>Verify phone numbers via SMS and WhatsApp for secure user authentication.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><ScanFace size={20} style={{display: 'inline', marginRight: '8px'}} />Biometric Verification</h3>
      </div>
      <div className="card__body">
        <p>Advanced facial recognition and liveness detection for secure identity verification.</p>
      </div>
    </div>
  </div>
</div>

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><FileText size={20} style={{display: 'inline', marginRight: '8px'}} />Document Scanning &amp; Liveness</h3>
      </div>
      <div className="card__body">
        <p>Scan government-issued documents and detect screen replays, printed copies, portrait swaps, and digital edits with <a href="/verifik-ko/resources/document-liveness">Document Liveness</a>.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Database size={20} style={{display: 'inline', marginRight: '8px'}} />Database Screening</h3>
      </div>
      <div className="card__body">
        <p>Comprehensive background checks against government databases and blacklists.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Palette size={20} style={{display: 'inline', marginRight: '8px'}} />Custom Branding</h3>
      </div>
      <div className="card__body">
        <p>Fully customizable interface to match your brand identity and requirements.</p>
      </div>
    </div>
  </div>
</div>

---

## 설정 가이드

다음 7단계에 따라 SmartEnroll 프로젝트를 설정하세요:

### 1. 기본 구성

<img src="/img/smartenroll/smart-enroll-basic-setup.png" alt="기본 구성" />

#### 프로젝트 정보

이 섹션에서 프로젝트의 핵심 설정을 구성합니다. 각 필드에는 고유한 용도가 있습니다:

-   **프로젝트 이름**: 필수 필드입니다. Verifik 생태계 전반에서 프로젝트를 가리킬 때 사용됩니다.
-   **허용 국가**: KYC 과정이 적용될 국가를 지정합니다. 특정 국가를 선택하거나 모든 국가의 등록을 허용하려면 **All**(전 세계)을 선택하세요. 이 목록은 문서 허용(문서 단계에서 설정)과 별개입니다.
-   **이메일**: 프로젝트와 연결된 이메일 주소로, 프로젝트 관련 모든 연락의 창구입니다.
-   **개인정보 처리방침 (URL)**: 개인정보 처리방침 문서 링크를 제공하는 필수 필드로, 국내외 데이터 보호법 준수를 보장합니다.
-   **이용 약관 (URL)**: KYC 과정에서 최종 사용자에게 표시될 이용 약관의 URL을 입력하는 필드입니다.

#### 데이터 보호 책임자(DPO) 연락처 정보:

-   **책임자 이름**: 프로젝트의 법정 대리인 또는 지정된 데이터 보호 책임자의 이름.
-   **이메일**: 데이터 보호 및 컴플라이언스 담당자의 이메일 주소.
-   **주소**: 기본 주소 (선택 사항).
-   **국가, 도시, 우편번호**: 규제 목적으로 필요할 수 있는 데이터 보호 책임자의 위치 정보.

:::tip 핵심 참고 사항
이 설정 단계에서는 다음 단계로 넘어가기 전에 모든 법적 사항과 기본 설정이 갖춰졌는지 확인합니다.
:::

---

### 2. 가입 양식

<img src="/img/smartenroll/smart-enroll-signup.png" alt="가입 양식 구성" />

이 단계에서는 가입 과정에서 최종 사용자에게 수집할 필드를 설정합니다.

-   **전체 이름**: 이름 수집 방식을 유연하게 선택할 수 있습니다:
    -   이름과 성을 함께 입력 (하나의 입력 필드).
    -   이름과 성을 분리 (각각 별도의 입력 필드).
-   **이메일**: "Validate" 또는 "Don't validate"를 선택하여 이메일 주소 검증 여부를 정할 수 있습니다.
-   **전화번호**: 전화번호 확인 방법을 선택합니다:
    -   WhatsApp
    -   SMS
    -   둘 다 (WhatsApp 및 SMS)
    -   검증 안 함 (전화번호 확인 생략).
-   **이용 약관 표시**: 가입 과정에서 최종 사용자에게 이용 약관을 표시하는 설정.
-   **개인정보 처리방침 표시**: 이용 약관과 마찬가지로 가입 단계에서 개인정보 처리방침을 표시합니다.
-   **역할 및 회사**: 역할과 회사 정보 같은 추가 선택 필드를 요청할 수 있으며, 비즈니스 요구에 따라 켜거나 끕니다.

:::tip 핵심 참고 사항
이 단계는 데이터 수집에 유연성을 제공하면서 필요한 법적 동의(약관 및 개인정보 처리방침)가 사용자에게 표시되도록 합니다.
:::

---

### 3. 문서 스캔

<img src="/img/smartenroll/smart-enroll-documents.png" alt="문서 스캔 설정" />

이 단계에서는 신원 확인을 위한 문서 검증을 설정합니다.

-   **유효한 문서**: 플랫폼은 다양한 정부 발급 문서의 스캔과 검증을 지원합니다. KYC에서 허용할 문서 유형을 선택하세요. 일반적인 옵션:
    -   정부 발급 신분증
    -   여권
    -   운전면허증
-   **시도 제한 설정**: 절차가 잠기기 전까지 허용할 문서 스캔 실패 횟수를 3회에서 10회까지 정할 수 있습니다. 사기 시도를 통제하고 자원을 효율적으로 사용하는 데 중요합니다.

<img src="/img/smartenroll/smart-enroll-documents-verification-methods.png" alt="문서 검증 방법" />

-   **신분증 검증 방법**:
    -   **옵션 1**: 신분증의 디지털 사본 업로드.
    -   **옵션 2**: 기기 카메라로 실물 신분증을 스캔하여 실시간 검증.
-   **데이터베이스 심사**: 정부 데이터베이스를 대상으로 추가 확인을 수행할 수 있습니다. 다음을 추가할 수 있습니다:
    -   **정부 출처로 신분증 검증**: 추출된 정보를 공식 기록과 비교하여 문서의 진위를 확인합니다.
    -   **범죄 기록 확인**: 데이터베이스를 조회하여 범죄 기록 여부를 확인합니다.

:::tip 핵심 참고 사항
이 단계에서 외부 확인을 통한 추가 보안과 함께 문서 인증 방법을 설정합니다.
:::

:::info 허용 국가와 문서 국가의 차이
**허용 국가**(Basic setup)는 누가 등록할 수 있는지 제어합니다. **문서 국가**(이 단계)는 어떤 국가와 문서 카테고리를 허용할지 제어합니다. 모든 국가의 문서 설정을 자동으로 만드는 단일 스위치는 없으므로 국가 블록을 하나씩 추가하고 카탈로그 템플릿이 있는 카테고리만 활성화하세요.
:::

:::warning 빈 카탈로그는 카테고리별로 적용됩니다
“"No documents found for this country in the catalog"는 국가 전체가 아니라 **특정 카테고리**(Government ID, License 또는 Passport)에 적용됩니다. 예를 들어 **미국**은 Government ID 템플릿이 없어도 **License**에 여러 **주 운전면허증**이 있을 수 있습니다. 빈 카테고리는 비활성으로 두고 템플릿이 있으면 License(또는 Passport)를 활성화하세요. 국가 행이 불완전하거나 국가가 선택되지 않으면, 국가를 선택하고 유효한 활성 카테고리를 하나 이상 유지할 때까지 저장이 차단됩니다.
:::

---

### 4. 생체 등록

<img src="/img/smartenroll/smart-enroll-liveness.png" alt="생체 등록 구성" />

**생체 등록:** 온보딩 과정에서 사용자가 실제로 있는지 얼굴로 확인하는 생체 인증 단계입니다.

-   **시도 제한 설정**: 차단되기 전까지 라이브니스 감지에 실패할 수 있는 횟수를 3회에서 10회까지 지정합니다.
-   **라이브니스 점수:** 라이브니스 감지 임계값을 조정합니다. 이 점수는 입력된 생체 정보가 정지 이미지나 동영상이 아닌 실제 사람의 것인지 얼마나 엄격하게 확인할지 결정합니다. 기본 권장값은 50%이며 대부분의 기기에서 최적으로 작동합니다.
-   **비교 점수:** 최종 사용자의 얼굴과 제공된 문서를 비교(1:1)하는 정확도를 설정합니다. 점수가 높을수록 보안이 강화되고 일치 기준이 엄격해집니다. 호스팅 기본값이자 권장값은 **85%(`0.85`)** 입니다. 호스팅 SmartEnroll은 **`0.65`~`0.95`**, 직접 호출하는 얼굴 인식 API는 **`0.67`~`0.95`** 를 허용합니다. 인쇄된 신분증 사진은 바래거나 긁히거나 해상도가 낮은 경우가 많으며, 일부 콜롬비아 cédula는 특히 상태가 나쁘고 다른 국가에서도 같은 문제가 나타날 수 있습니다. 실시간 셀피와 인쇄 사진의 비교는 실시간 이미지끼리의 비교보다 점수가 낮습니다. **65%(`0.65`)** 쪽으로 낮추면 문서 사진 상태가 나쁜 실제 사용자의 잘못된 거부가 줄지만 오수락 위험이 커집니다. 실제 사용자가 실패하는 경우가 아니라면 `0.85`를 유지하세요.

:::warning 보안 안내
점수가 높을수록 보안이 강화되지만 잘못된 거부가 늘 수 있습니다. 사용자층으로 테스트하여 최적의 균형을 찾으세요. 얼굴 비교 API에서는 서버 측 `cropFace`가 지원되지 않으므로 얼굴 중심 이미지를 보내거나 클라이언트에서 자르세요.
:::

등록 후 프로그래밍 방식으로 점수를 읽는 방법(populate, 웹훅, 임계값)은 [SmartEnroll API 컴패니언](/verifik-ko/smartenroll/smartenroll-api-companion)을 참조하세요.

---

### 5. 데이터베이스 연결

이 단계는 KYC 과정을 외부 데이터베이스와 연동하거나 블랙리스트 같은 목록에 CSV 파일을 사용하는 데 중요합니다. 데이터의 크기, 유형, 업데이트 빈도에 따라 유연하게 선택할 수 있습니다.

#### 블랙리스트 관리: CSV 업로드 또는 API 연결

##### 1. 블랙리스트 업로드 (CSV)

<img src="/img/smartenroll/csv-blacklist.png" alt="CSV 블랙리스트 업로드" />

-   **CSV 사용 시점**:

    -   **고정되거나 작은 목록**: 자주 바뀌지 않는 작은 블랙리스트에 적합합니다. 예를 들어 알려진 사기범이나 차단된 단체 등 시간이 지나도 데이터가 바뀌지 않는 수백 건 정도의 목록입니다.
    -   **데이터베이스가 없거나 단순한 시스템**: 동적 데이터베이스가 없거나 복잡한 연동을 원하지 않는 경우 CSV 업로드가 쉬운 대안입니다. 소규모 기업이나 기술 자원이 제한된 조직에 특히 유용합니다.
    -   **오프라인 관리**: 인터넷 접속이 제한되거나 Excel 등 오프라인 도구로 목록을 직접 관리하는 경우, 상시 연결 없이 CSV 업로드로 주기적으로 업데이트할 수 있습니다.

-   **작동 방식**:

    -   **한 번에 최대 500개 항목**이 포함된 CSV 파일을 업로드할 수 있습니다. 이 항목은 시스템 접근을 차단할 개인이나 단체를 나타냅니다.
    -   업로드하면 플랫폼이 이 블랙리스트로 목록에 있는 모든 사람의 **접근을 제한**하여 KYC 완료를 막습니다.

-   **주요 이점**:
    -   **간편함**: API 설정이나 계속 업데이트되는 데이터베이스가 필요 없습니다. 필요할 때 CSV를 관리하고 업로드하세요.
    -   **적은 유지 관리**: 블랙리스트 변경이 잦지 않은 조직에 적합합니다.
    -   **비용 효율**: 데이터베이스를 동적으로 관리하기 위한 추가 인프라나 서비스에 투자할 필요가 없습니다.

##### 2. API 연결: 동적 블랙리스트 관리

<img src="/img/smartenroll/api-blacklist.png" alt="API 블랙리스트 연결" />

-   **API 사용 시점**:

    -   **자주 업데이트되는 동적 목록**: 끊임없이 바뀌거나 실시간 업데이트가 필요한 대규모 블랙리스트에 적합합니다. 대량의 고객 데이터를 다루거나 타사 시스템과 자동 동기화하여 항상 최신 상태를 유지하려는 조직이 해당됩니다.
    -   **중앙 집중식 데이터베이스**: 이미 중앙 데이터베이스가 있거나 실시간 검증을 위해 시스템을 연결하려는 경우, API 연동으로 KYC 과정에서 블랙리스트 데이터를 실시간으로 가져와 적용합니다.
    -   **여러 출처**: 여러 외부 출처나 데이터베이스에서 블랙리스트를 모아야 하는 경우 API로 매끄럽게 연동할 수 있습니다.

-   **작동 방식**:

    -   시스템이 블랙리스트 데이터를 동적으로 가져오는 데 사용할 **API 엔드포인트**를 제공합니다.
    -   사용자가 가입하거나 KYC를 완료하려 할 때마다 시스템이 API를 조회하여 블랙리스트에 있는지 확인합니다.
    -   API 연결로 블랙리스트의 변경 사항(추가 또는 삭제)이 수동 개입 없이 KYC 과정에 즉시 반영됩니다.

-   **주요 이점**:
    -   **실시간 업데이트**: 변경이나 새 항목이 발생하는 즉시 반영되어 블랙리스트가 항상 최신 상태로 유지됩니다.
    -   **효율성**: 대규모이거나 자주 바뀌는 블랙리스트를 관리할 때 수작업과 오류 가능성을 줄여 줍니다.
    -   **확장성**: 비즈니스가 성장함에 따라 더 큰 데이터를 수용하고 다른 시스템과 연동할 수 있어 복잡한 환경에 적합합니다.

#### 연동

<img src="/img/smartenroll/smart-enroll-integrations.png" alt="프로젝트 연결 구성" />

**웹훅 연동:**

-   새 항목이 추가되거나 블랙리스트에 있는 사람이 시스템 접근을 시도할 때마다 알림을 받도록 **웹훅**을 설정할 수도 있습니다. 실시간 알림과 모니터링 기능이 강화됩니다.

**리디렉션 URL:**

-   KYC 과정을 완료하면 사용자는 설정한 특정 URL로 이동합니다. 플로우에 맞게 대시보드, 추가 작업, 감사 페이지 등으로 지정할 수 있습니다.

---

### 6. 스타일 사용자 지정

<img src="/img/smartenroll/smart-enroll-user-interface.png" alt="스타일 맞춤 설정" />

이 섹션에서 KYC 플로우의 시각적 요소를 완전히 사용자 지정할 수 있습니다:

-   **로고**: KYC 과정 전체에 표시될 회사 로고를 업로드할 수 있습니다.
-   **이미지**: 더 개인화된 경험을 위해 KYC 플로우에 추가 이미지를 업로드할 수 있습니다.
-   **색상**: 브랜드 아이덴티티에 맞는 색 구성을 선택할 수 있습니다. 사용자 지정 항목:
    -   제목 색상
    -   텍스트 색상
    -   버튼 색상
    -   배경색
    -   오른쪽 배경색 (특정 UI 구성 요소용).
-   **검증 화면 디자인**: 페이지 디자인을 선택하세요. 최신 디자인은 **Pass**이며 버튼 색상에서 나머지 색상을 자동으로 정합니다. [화면 보기](/verifik-ko/smartenroll/new-screens).

:::tip 핵심 참고 사항
사용자 지정을 통해 Verifik 클라이언트 앱을 브랜드 가이드라인에 자연스럽게 맞출 수 있습니다.
:::

---

### 7. 직원 초대

<img src="/img/smartenroll/smart-enroll-invite-members.png" alt="직원 초대" />

-   **프로젝트 멤버**: 팀원을 초대하여 프로젝트에서 협업할 수 있습니다. 각 멤버에게 "editor" 같은 역할을 지정하여 프로젝트 내 권한을 부여합니다.
-   **멤버 초대**: 워크스페이스에서 새 멤버를 검색하고 프로젝트에 초대할 수 있습니다.

:::tip 핵심 참고 사항
이 기능은 팀 협업과 역할 관리로 프로젝트 효율을 높입니다.
:::

---

## 언어와 이메일

### 등록자 화면 언어

**Basic setup**에서 프로젝트의 **Default language**(예: 스페인어)를 설정하세요. 아직 언어를 선택하지 않은 신규 등록자에게는 SmartEnroll / SmartAccess가 해당 언어로 열립니다. 사용자는 언제든지 **언어 선택기**로 바꿀 수 있으며 선택은 브라우저에 저장됩니다.

Priority: saved browser preference → project default language → browser locale → English.

### OTP / Verifik 이메일 언어

이메일 템플릿 편집기에서 **Español**(또는 다른 언어)을 선택하면 **해당 언어의 문구를 사용자 지정**할 수 있습니다. 그 자체로 모든 이메일이 스페인어로 전송되지는 **않습니다**.

실제 OTP 이메일은 다음을 사용합니다:

1. 등록자 세션/API 요청의 `language` (SDK가 활성 UI 언어를 전송), 또는
2. `language`가 생략된 경우 프로젝트의 **Default language**, 또는
3. 최후의 수단으로 `en`.

결정된 언어가 `es`이면 시스템 기본 스페인어 문구가 사용되며, Español 탭의 사용자 지정은 선택 사항입니다. Español 탭의 **Send Test**로 미리 볼 수 있지만, 그 자체로 프로덕션 발송 언어가 바뀌지는 않습니다.

:::note 클라이언트 계정 언어
Verifik 관리자에서 클라이언트 계정 언어를 변경해도 SmartEnroll OTP 이메일 언어에는 영향을 주지 **않습니다**.
:::

---

## 미완료 등록 재개

사용자가 호스팅 SmartEnroll을 시작하고 끝내기 전에 떠나면 App Registration `_id`를 저장해 두었다가 `POST /v2/app-registrations/{id}/resend-link`를 호출하고 `data.link`로 이동시키세요. 만료된 생성 토큰을 재사용하거나 같은 이메일로 가입 양식을 다시 제출하지 마세요. **already registered**가 표시됩니다.

전체 가이드: [미완료 등록 재개](/verifik-ko/smartenroll/resume). API: [App Registration 링크 재전송](/verifik-ko/resources/app-registrations/resend-an-app-registration-link).

---

## 모범 사례

### 보안 권장 사항

1. **적절한 시도 제한 설정**: 보안 요건과 사용자 경험에 맞게 시도 제한을 설정하세요.
2. **권장 점수 사용**: 권장 생체 점수로 시작하고 테스트 결과에 따라 조정하세요.
3. **정기적인 블랙리스트 업데이트**: 보안 효과를 유지하도록 최신 상태로 관리하세요.
4. **웹훅 알림 모니터링**: 보안 이벤트에 신속히 대응하도록 웹훅 알림 모니터링을 구축하세요.

### 사용자 경험 팁

1. **명확한 안내**: 허용되는 문서를 사용자에게 명확히 안내하세요.
2. **모바일 최적화**: 많은 사용자가 휴대폰으로 온보딩을 완료하므로 모바일에서 잘 작동하는지 확인하세요.
3. **브랜드 일관성**: 사용자 지정 옵션으로 전 과정에서 브랜드 아이덴티티를 유지하세요.
4. **철저한 테스트**: 게시 전에 다양한 사용자 시나리오로 전체 플로우를 테스트하세요.

### 규정 준수 고려 사항

1. **데이터 보호**: 개인정보 처리방침과 약관이 포괄적이고 현지 규정을 준수하는지 확인하세요.
2. **문서화**: 감사를 위해 KYC 과정 설정 기록을 보관하세요.
3. **정기 검토**: 컴플라이언스를 유지하도록 KYC 과정을 주기적으로 검토하고 업데이트하세요.

---

## 지원

기술 지원과 구현 도움이 필요하면 지원팀에 문의하거나 개발자 포털을 방문하세요.

:::tip 유용한 팁
기본 설정으로 시작하고 플랫폼에 익숙해지면 검증 단계를 점차 추가하세요.
:::

:::warning 중요
프로덕션에 배포하기 전에 항상 샌드박스 환경에서 KYC 플로우를 철저히 테스트하세요.
:::
