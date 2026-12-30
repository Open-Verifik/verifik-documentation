---
id: smart-enroll-self-hosted
title: "SmartEnroll: Self Hosted"
sidebar_label: "SmartEnroll: 자체 호스팅"
description: "맞춤형 KYC 및 온보딩 플로우를 위한 SmartEnroll 기능의 프로그래밍 방식 접근"
slug: /smart-enroll-self-hosted
---

import { ClipboardList, Workflow, Palette, Link as LinkIcon, BarChart3, Shield } from 'lucide-react';
import CodeExamples from '@site/src/components/CodeExamples';
import ThemeToggle from '@site/src/components/ThemeToggle';

# SmartEnroll: Self-Hosted

**SmartEnroll API**는 SmartEnroll의 모든 기능에 프로그래밍 방식으로 접근하게 해 주며, 기존 시스템과 매끄럽게 연동되는 맞춤형 KYC 및 온보딩 플로우를 만들 수 있습니다. 사용자 경험을 더 세밀하게 제어하거나 기존 애플리케이션에 온보딩을 통합하려는 기업에 적합합니다.

## 개요

SmartEnroll API로 KYC(Know Your Customer) 프로젝트를 프로그래밍 방식으로 생성하고 관리할 수 있으며, SmartEnroll 인터페이스와 같은 강력한 검증 기능을 API로 완전히 제어할 수 있습니다. 버전 3은 간소화된 단계별 설정 절차를 도입하여 유연성과 제어력을 유지하면서 맞춤형 온보딩 플로우를 더 쉽게 만들 수 있습니다.

개인(개인 KYC)이든 기업(기업 KYB)이든 SmartEnroll API는 사용자 정보 수집, 문서 검증, 생체 확인, 기존 시스템 연동을 위한 체계적인 방식을 제공합니다.

## 주요 기능

<div className="features-grid">
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><ClipboardList size={20} style={{display: 'inline', marginRight: '8px'}} />Project Management</h3>
      </div>
      <div className="card__body">
        <p>Create and manage KYC projects with full control over configuration, branding, and verification steps.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Workflow size={20} style={{display: 'inline', marginRight: '8px'}} />Project Flows</h3>
      </div>
      <div className="card__body">
        <p>Configure verification flows with document scanning, biometric verification, and background checks.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Palette size={20} style={{display: 'inline', marginRight: '8px'}} />Custom Branding</h3>
      </div>
      <div className="card__body">
        <p>Fully customizable project branding to match your brand identity and user experience requirements.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><LinkIcon size={20} style={{display: 'inline', marginRight: '8px'}} />API Integration</h3>
      </div>
      <div className="card__body">
        <p>Seamless integration with your existing systems through RESTful APIs and webhook notifications.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><BarChart3 size={20} style={{display: 'inline', marginRight: '8px'}} />Real-time Updates</h3>
      </div>
      <div className="card__body">
        <p>Step-by-step project configuration with real-time updates and validation feedback.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Shield size={20} style={{display: 'inline', marginRight: '8px'}} />Security First</h3>
      </div>
      <div className="card__body">
        <p>Enterprise-grade security with JWT authentication and comprehensive data protection compliance.</p>
      </div>
    </div>
  </div>
</div>

---

## 시작하기

### 인증

모든 API 요청에는 유효한 JWT 토큰이 필요합니다. Authorization 헤더에 토큰을 포함하세요:

```http
Authorization: Bearer <your_jwt_token>
```

### 기본 URL

-   **프로덕션 및 샌드박스 모드**: `https://api.verifik.co`

:::tip 샌드박스 모드
별도의 스테이징 또는 샌드박스 호스트는 없습니다. 모든 SmartEnroll API 호출은 `https://api.verifik.co`로 보냅니다. 크레딧을 쓰지 않고 테스트하려면 Smart-Agent에서 계정의 **샌드박스 모드**를 켜세요. [MAU 측정 및 샌드박스 모드](/verifik-ko/access/usage-mau-and-sandbox)를 참조하세요.
:::

### 빠른 시작 예시

API로 모든 프로젝트를 나열하는 간단한 예시입니다:

<CodeExamples
url="/v3/projects"
method="GET"
query={{
  page: 1,
  limit: 10
}}
/>

### API 리소스

SmartEnroll API는 두 가지 주요 리소스를 제공합니다:

#### 프로젝트

설정, 브랜딩, 검증 옵션을 완전히 제어하며 KYC 프로젝트를 관리하세요.

-   **[프로젝트 목록](/verifik-ko/resources/projects/list-all-projects)** - 모든 프로젝트 조회
-   **[프로젝트 조회](/verifik-ko/resources/projects/retrieve-a-project)** - 프로젝트 상세 정보 조회
-   **[프로젝트 생성](/verifik-ko/resources/projects/projects-create)** - 새 프로젝트 생성
-   **[프로젝트 업데이트](/verifik-ko/resources/projects/update-a-project)** - 프로젝트 설정 업데이트
-   **[프로젝트 삭제](/verifik-ko/resources/projects/projects-delete)** - 프로젝트 제거

#### 프로젝트 플로우

검증 플로우를 설정하고 프로젝트별 설정을 관리하세요.

-   **[프로젝트 플로우 업데이트](../resources/project-flows/project-flows-update)** - 검증 플로우 설정 업데이트
-   **[프로젝트 플로우 삭제](../resources/project-flows/project-flows-delete)** - 프로젝트 플로우 제거

---

## 응답 형식

모든 API 응답은 일관된 형식을 따릅니다:

### 성공 응답

```json
{
    "data": {
        // Response data
    },
    "total": 0,
    "limit": 0,
    "page": 0,
    "pages": 0
}
```

### 오류 응답

```json
{
    "message": "Error description",
    "code": "ERROR_CODE"
}
```

---

## 요청 한도

-   **프로젝트 작업**: 사용자당 분당 요청 100회
-   **프로젝트 플로우 작업**: 사용자당 분당 요청 50회
-   **문서 검증**: 사용자당 분당 20회 요청
-   **생체 인증**: 사용자당 분당 10회 요청
-   **신원 조회**: 사용자당 분당 요청 5회

---

## KYC 프로젝트 만들기

SmartEnroll 버전 3은 개인 KYC(Know Your Customer) 프로젝트를 만들기 위한 체계적인 6단계 절차를 제공합니다. 각 단계는 이전 단계를 기반으로 하여 온보딩 플로우를 점진적으로 설정할 수 있습니다.

### 프로젝트 대상 이해하기

시작하기 전에 두 가지 프로젝트 유형을 이해하는 것이 중요합니다:

-   **개인 (KYC)** - 개인 사용자 온보딩용
-   **기업 (KYB)** - 기업과 법정 대리인 온보딩용 _(별도 문서에서 다룸)_

이 가이드는 **개인 KYC 프로젝트**를 다룹니다.

---

## 1단계: 기본 설정

첫 단계에서는 KYC 프로젝트의 기초를 마련합니다. 기본 프로젝트 정보, 규정 준수 세부 사항, 개인정보 보호 규정이 요구하는 데이터 보호 설정이 포함됩니다.

### 구성할 항목

-   **프로젝트 이름** - KYC 프로젝트를 설명하는 이름
-   **허용 국가** - 사용자가 온보딩을 완료할 수 있는 국가. 특정 국가 이름을 사용하거나 모든 국가를 허용하려면 `"All"`을 사용하세요. 이 목록은 문서 허용(3단계)과 별개입니다.
-   **연락처 이메일** - 프로젝트 관련 연락용 이메일 주소
-   **개인정보 및 약관 URL** - 개인정보 처리방침과 서비스 약관 링크
-   **데이터 보호 정보** - 데이터 보호 책임자 정보 (GDPR 준수에 필요)

### Example: Create a Basic Project

<CodeExamples
url="/projects"
method="POST"
body={{
    name: "Customer Onboarding - North America",
    allowedCountries: ["All"],
    contactEmail: "compliance@example.com",
    privacyUrl: "https://example.com/privacy",
    termsAndConditionsUrl: "https://example.com/terms",
    dataProtection: {
      name: "Jane Smith",
      email: "dpo@example.com",
      address: "123 Business Plaza",
      city: "New York",
      country: "United States",
      postalCode: "10001"
    },
    target: "personal"
  }}
/>

:::tip 데이터 보호 정보
`dataProtection` 필드는 GDPR 같은 개인정보 보호 규정 준수에 필요합니다. 데이터 보호 책임자 또는 개인정보 담당자의 정확한 정보를 제공하세요.
:::

---

## 2단계: 가입 양식

사용자가 온보딩을 시작할 때 수집할 정보를 설정합니다. 이 단계는 문서 검증 전의 초기 데이터 수집을 결정합니다.

### 구성할 항목

-   **전체 이름 수집** - 사용자의 전체 이름 수집 여부 (필수)
-   **이름 형식** - 하나의 필드 또는 이름/성 분리 필드로 수집
-   **이메일 수집** - 이메일 주소 수집 및 확인 여부
-   **이메일 게이트웨이** - 확인 이메일 발송 방법 (Mailgun 또는 없음)
-   **전화번호 수집** - 전화번호 수집 및 확인 여부
-   **전화 게이트웨이** - 인증 코드 발송 방법 (SMS, WhatsApp, 둘 다 또는 없음)
-   **추가 필드** - 비즈니스 요구에 맞는 사용자 지정 필드
-   **개인정보 및 약관 표시** - 동의 체크박스 표시 여부

### Example: Configure Sign-Up Form

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      signUpForm: {
        fullName: true,
        fullNameStyle: "together",
        email: true,
        emailGateway: "mailgun",
        phone: true,
        phoneGateway: "sms",
        allowAdditionalFields: false,
        additionalFields: [],
        showPrivacyNotice: true,
        showTermsAndConditions: true
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::info 이름 형식 옵션

-   **together** - 전체 이름을 하나의 필드로 입력 (예: "John Doe")
-   **separate** - 이름과 성을 별도 필드로 입력

지역 요건과 사용자 경험 선호에 따라 선택하세요.
:::

---

## 3단계: 문서 검증

사용자가 신분증을 검증하는 방식을 설정합니다. 이 단계는 KYC 준수와 신원 확인에 매우 중요합니다.

### 구성할 항목

-   **문서 단계 요건** - 문서 검증이 필수, 선택 또는 생략인지
-   **시도 제한** - 최대 업로드 횟수 (1~5)
-   **문서 유형** - 국가별로 허용할 문서 (정부 발급 신분증, 여권, 운전면허증)
-   **검증 방법** - 문서 검증 방식 (스캔, 업로드 또는 둘 다)
-   **고급 검증** - 정보 확인, 스크리닝, 범죄 이력 등 추가 확인

### 문서 카테고리

개인 KYC에서는 다음 문서 유형을 설정할 수 있습니다:

-   **government_id** - 정부 발급 신분증
-   **passport** - 국제 여권
-   **license** - 운전면허증

### Example: Configure Document Verification

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      steps: {
        document: "mandatory"
      },
      documents: {
        attemptLimit: 3,
        verificationMethods: ["scan", "upload"],
        documentTypes: [
          {
            country: "United States",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              },
              {
                active: true,
                documentCategory: "license",
                documentTemplates: []
              }
            ]
          },
          {
            country: "Canada",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              }
            ]
          }
        ],
        screening: false,
        informationVerification: false,
        criminalHistoryVerification: false
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::warning 국가별 문서 유형
문서 단계를 생략하지 않는 경우 각 국가에 활성 문서 설정이 하나 이상 있어야 합니다. 각국에서 흔히 쓰는 문서에 맞춰 설정하세요. `allowedCountries`의 `"All"`은 `documentTypes` 행을 자동으로 만들지 **않으므로** 국가 블록을 하나씩 추가하세요.
:::

:::info 빈 카탈로그와 불완전한 구성의 차이
카탈로그가 비어 있다는 메시지는 해당 **국가 + 카테고리**에 승인된 프롬프트 템플릿(전역 `World` 템플릿 포함)이 없다는 뜻입니다. 예를 들어 **미국**은 `government_id` 템플릿이 없는 경우가 많지만 `license`에 여러 주의 운전면허가 있습니다. 설정 미완료 오류는 국가 행의 `country` 값이 비어 있거나 활성 카테고리에 유효한 템플릿이 없다는 의미입니다. 모든 행에서 국가를 선택하고 빈 카테고리는 비활성으로 두세요.
:::

:::tip 언어 및 OTP 이메일
프로젝트에 `defaultLanguage`(예: `"es"`)를 설정하면 `language`가 생략되었을 때 신규 등록자와 OTP 이메일에 해당 언어가 사용됩니다. API로 앱 등록이나 이메일 검증을 생성할 때 `language: "es"`를 명시적으로 전달할 수도 있습니다. 호스팅된 SmartEnroll SDK는 프로젝트 기본 언어를 사용한 뒤 OTP 요청에 등록자의 활성 UI 언어를 보냅니다. 이메일 템플릿 편집기에서 스페인어 문구를 수정하면 재정의 값만 저장됩니다.
:::

### 단계별 요구 사항

-   **mandatory** - 계속하려면 문서 검증을 완료해야 합니다
-   **optional** - 사용자가 문서 검증을 건너뛸 수 있습니다
-   **skip** - 문서 검증이 플로우에 포함되지 않습니다

---

## 4단계: 라이브니스 감지

온보딩 중 사용자가 실제로 있는지 확인하는 생체 인증을 설정합니다. 이 단계는 얼굴 인식과 라이브니스 감지로 사기를 예방합니다.

### 구성할 항목

-   **라이브니스 단계 요건** - 생체 인증이 필수, 선택 또는 생략인지
-   **시도 제한** - 라이브니스 검증 최대 시도 횟수 (1~5)
-   **라이브니스 점수** - 실제 사용자임을 확인하는 최소 점수 (0.52 - 0.90)
-   **비교 점수** - 얼굴과 문서 사진이 일치하는 최소 점수(`0.65`~`0.95`, 기본값 `0.85`). 인쇄된 신분증 사진(낡은 콜롬비아 cédula 및 다른 국가의 유사 문서)은 실시간 셀피와 비교할 때 점수가 낮은 경우가 많습니다. `0.65`는 오수락 위험 증가를 감수할 때 호스팅 버전에서 허용되는 최저값입니다.
-   **검색 모드** - 속도와 정확도의 균형 (FAST 또는 ACCURATE)

### Example: Configure Liveness Detection

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      steps: {
        liveness: "mandatory"
      },
      liveness: {
        attemptLimit: 3,
        minScore: 0.65,
        searchMinScore: 0.80,
        searchMode: "FAST"
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::tip 라이브니스 점수

-   **minScore (0.65 권장)** - 낮은 점수는 저화질 카메라에서도 작동하지만 오탐이 늘 수 있습니다
-   **searchMinScore (0.80 권장)** - 높은 점수는 얼굴과 문서의 일치 정확도를 높이지만 더 좋은 이미지 품질이 필요합니다

권장값으로 시작한 뒤 보안 요건과 사용자 의견에 따라 조정하세요.
:::

### 검색 모드

-   **FAST** - 속도에 최적화되어 대부분의 사용 사례에 적합
-   **ACCURATE** - 느리지만 더 정확하며 높은 보안이 필요한 애플리케이션에 권장

---

## 5단계: 연동

KYC 프로젝트를 외부 시스템에 연결하고, 실시간 알림용 웹훅을 설정하고, 온보딩 후 리디렉션을 구성하세요.

### 구성할 항목

-   **리디렉션 URL** - 온보딩 완료 후 사용자를 보낼 위치 (필수)
-   **웹훅** - 실시간 온보딩 이벤트를 받는 엔드포인트
-   **블랙리스트 연동** - 외부 데이터베이스에 연결하여 등록 차단
-   **API 연동** - 데이터 검증을 위해 고객 데이터베이스와 연결

### Example: Configure Integrations

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      integrations: {
        redirectUrl: "https://example.com/onboarding-complete",
        webhook: "64b2c3d4e5f678901234567",
        source: "NONE",
        strategy: "none",
        apiUrl: "",
        apiTestType: "email",
        apiTestValue: ""
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::info 블랙리스트 연동
블랙리스트 기능으로 외부 데이터베이스를 연결할 수 있습니다. 이 데이터베이스에 있는 사용자는 온보딩을 완료할 수 없습니다. `source`를 "API" 또는 "CSV"로 설정하고 해당 연결 정보를 구성하세요.
:::

### 연동 소스

-   **NONE** - 외부 연동 없음
-   **API** - RESTful API 엔드포인트에 연결
-   **CSV** - CSV 파일 업로드 (출시 예정)

### 연동 전략

-   **none** - 모든 사용자의 등록 허용
-   **blacklist** - 외부 데이터베이스에 있는 사용자의 등록 차단

---

## 6단계: 사용자 인터페이스 맞춤 설정

브랜드 아이덴티티에 맞게 온보딩 플로우의 시각적 모습을 사용자 지정하세요. 선택 단계이지만 매끄러운 사용자 경험을 위해 권장합니다.

### 구성할 항목

-   **로고** - 회사 로고 (상단에 표시)
-   **배경색** - 기본 배경색
-   **버튼 색상** - 기본 버튼 색상
-   **버튼 텍스트 색상** - 버튼에 쓰이는 텍스트 색상
-   **제목 색상** - 제목과 머리글 색상
-   **텍스트 색상** - 본문 텍스트 색상
-   **이미지** - 배경 또는 장식 이미지
-   **이미지 배경색** - 이미지 영역의 배경색

### Example: Configure Branding

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    branding: {
      backgroundColor: "#ffffff",
      buttonColor: "#2563eb",
      buttonTextColor: "#ffffff",
      titleColor: "#1e293b",
      textColor: "#475569",
      imageBackgroundColor: "#f1f5f9",
      logo: "https://example.com/logo.png",
      image: "https://example.com/background.jpg"
    }
  }}
/>

:::tip 색상 가이드라인

-   접근성을 위해 텍스트와 배경의 대비를 높이세요
-   데스크톱과 모바일 기기에서 색 구성을 테스트하세요
-   버튼 색상이 배경과 뚜렷이 구분되게 하세요
-   색상을 고를 때 브랜드 가이드라인을 고려하세요
    :::

---

## 전체 프로젝트 예시

한 번의 요청으로 모든 설정이 완료된 KYC 프로젝트를 만드는 전체 예시입니다:

<CodeExamples
url="/projects"
method="POST"
body={{
    name: "Customer Onboarding - North America",
    allowedCountries: ["United States", "Canada"],
    contactEmail: "compliance@example.com",
    privacyUrl: "https://example.com/privacy",
    termsAndConditionsUrl: "https://example.com/terms",
    target: "personal",
    dataProtection: {
      name: "Jane Smith",
      email: "dpo@example.com",
      address: "123 Business Plaza",
      city: "New York",
      country: "United States",
      postalCode: "10001"
    },
    branding: {
      backgroundColor: "#ffffff",
      buttonColor: "#2563eb",
      buttonTextColor: "#ffffff",
      titleColor: "#1e293b",
      textColor: "#475569",
      imageBackgroundColor: "#f1f5f9",
      logo: "https://example.com/logo.png",
      image: ""
    },
    projectFlow: {
      target: "personal",
      type: "onboarding",
      status: "draft",
      version: 3,
      signUpForm: {
        fullName: true,
        fullNameStyle: "together",
        email: true,
        emailGateway: "mailgun",
        phone: true,
        phoneGateway: "sms",
        allowAdditionalFields: false,
        additionalFields: [],
        showPrivacyNotice: true,
        showTermsAndConditions: true
      },
      steps: {
        document: "mandatory",
        liveness: "mandatory"
      },
      documents: {
        attemptLimit: 3,
        verificationMethods: ["scan", "upload"],
        documentTypes: [
          {
            country: "United States",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              }
            ]
          }
        ],
        screening: false,
        informationVerification: false,
        criminalHistoryVerification: false
      },
      liveness: {
        attemptLimit: 3,
        minScore: 0.65,
        searchMinScore: 0.80,
        searchMode: "FAST"
      },
      integrations: {
        redirectUrl: "https://example.com/onboarding-complete",
        webhook: null,
        source: "NONE",
        strategy: "none",
        apiUrl: "",
        apiTestType: "email",
        apiTestValue: ""
      }
    },
    projectFlowType: "onboarding"
  }}
/>

---

## 프로젝트 수명 주기 관리

### 프로젝트 활성화

모든 단계를 설정한 뒤 프로젝트 상태를 변경하여 게시하세요:

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    status: "active",
    projectFlow: {
      status: "active"
    }
  }}
/>

### 프로젝트 상태 값

-   **draft** - 프로젝트 설정 중, 최종 사용자는 접근 불가
-   **active** - 프로젝트가 게시되어 사용자 등록을 받는 중
-   **paused** - 프로젝트가 일시 비활성화되어 새 등록을 받지 않음

:::warning 활성화 전 확인 사항
상태를 "active"로 설정하기 전에 모든 필수 단계가 올바르게 설정되고 테스트되었는지 확인하세요. 필수 단계가 없거나 잘못 설정되면 사용자가 온보딩을 완료할 수 없습니다.
:::

---

## 연동 패턴

### 점진적 구성

SmartEnroll 인터페이스의 절차에 맞춰 단계별로 프로젝트를 만드세요:

1. 기본 정보로 프로젝트 **생성**
2. 가입 양식 필드 **구성**
3. 문서 검증 **설정**
4. 라이브니스 감지 **활성화**
5. 연동과 웹훅 **연결**
6. 브랜딩과 외관 **사용자 지정**
7. 프로젝트 **활성화**

이 방식은 각 단계에서 더 나은 오류 처리와 검증을 제공합니다.

### 단일 요청 설정

모든 설정 정보가 준비되어 있다면 API 호출 한 번으로 프로젝트를 완성하세요. 다음에 적합합니다:

-   프로젝트 자동 생성
-   템플릿 기반 배포
-   다른 시스템에서 마이그레이션

:::tip 모범 사례
수동이나 사용자 인터페이스로 프로젝트를 만들 때는 점진적 방식을, 자동화와 템플릿에는 단일 요청 방식을 사용하세요.
:::

---

## 지원

기술 지원 및 API 문서 관련 도움이 필요한 경우:

-   **문서**: [개발자 포털](https://docs.verifik.co)을 방문하세요
-   **지원**: 지원팀에 문의하세요
-   **상태**: [API 상태 페이지](https://ai.verifik.co/smart-monitor/status-check)를 확인하세요

:::tip 도움 받기
지원팀에 문의할 때 프로젝트 ID, API 엔드포인트, 요청/응답 정보를 포함하면 더 빠른 도움을 받을 수 있습니다.
:::

:::warning 중요
프로덕션에 배포하기 전에 항상 개발 환경에서 연동을 철저히 테스트하세요.
:::
