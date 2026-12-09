# Verifik API 레퍼런스 개요

> Verifik REST API 전체 개요 — 호스팅된 SmartEnroll/SmartAccess 흐름, 240개 이상의 독립 검증 API, SmartBatch, SmartReports 및 관리 API.
> Canonical docs: https://docs.verifik.co/verifik-ko/api-reference/overview/

> **INFO: AI 및 문서 색인**
전체 문서 맵은 [`/llms.txt`](https://docs.verifik.co/llms.txt)에서 확인할 수 있으며, 유료 호출 전에 스키마와 크레딧 비용을 확인하려면 [Verifik MCP](/verifik-ko/ai/mcp) (`https://mcp.verifik.co/mcp`)를 연결하세요.

Verifik REST API는 **네 가지 방식**으로 통합할 수 있습니다. **호스팅 흐름**으로 사용자 KYC/인증 UI를 실행하고, **독립 API**로 문서·얼굴·신원·기업·차량·제재 목록을 서버 간 단일 호출로 검증하며, **SmartBatch 및 SmartReports**로 다단계 조회를 체이닝하고 점수 기반 PDF 보고서를 생성하고, **관리 API**로 프로젝트·웹훅·비용 센터·크레딧·데이터 삭제를 운영합니다.

모두 단일 Bearer 토큰(`Authorization: Bearer

    }
      title="독립 API"
      description="240개 이상의 국가별 공식 조회와 문서 위변조 방지(Document Liveness), iBeta Level 2 생체 인증, SmartScan OCR을 호출합니다."
      link="#standalone-apis"
      cta="독립 API 보기"
    />

    }
      title="SmartBatch & SmartReports"
      description="카탈로그 단계를 연결하고 async.verifik.co 대기열 및 HTML/PDF 보고서를 자동 생성합니다."
      link="#orchestration-and-dossiers"
      cta="배치 및 보고서 보기"
    />

    }
      title="관리, 결제 및 개인정보"
      description="프로젝트, 플로우, 웹훅, 비용 센터, 사용량/크레딧 및 GDPR 데이터 삭제를 API로 제어합니다."
      link="#management-billing-and-privacy"
      cta="관리 API 보기"
    />

---

## 기본 URL, 인증 및 응답 형식

| 영역 | 기본 URL | 인증 헤더 | 용도 |
| :--- | :--- | :--- | :--- |
| **기본 REST API** | `https://api.verifik.co` | `Authorization: Bearer ` | 호스팅 흐름, 국가별 조회, 생체 인증, OCR, 관리, 크레딧, 사용량 |
| **비동기 대기열 게이트웨이** | `https://async.verifik.co` | `Authorization: Bearer ` | 카탈로그 경로에 `type=queue`를 추가해 HTTP `202` 비동기 처리 |
| **Smart-Agent / 보고서 프록시** | `https://ai.verifik.co` | `Authorization: Bearer ` | 클라이언트 JWT로 `/v2/smart-reports/*` 및 `/v2/smart-batches/*` 호출 |
| **MCP 카탈로그 서버** | `https://mcp.verifik.co/mcp` | `Authorization: Bearer ` | 계정별 스키마 탐색 (`verifik_list_catalog`, `verifik_get_feature`) |

선택적 비용 할당 헤더: `x-cost-center: ` ([비용 센터](/verifik-ko/resources/cost-centers)).

```json
{
  "id": "REQ_ID",
  "data": { "...": "..." },
  "signature": {
    "dateTime": "December 9, 2026 11:30 AM",
    "message": "Certified by Verifik.co"
  }
}
```

| 상태 코드 | 의미 | 주요 원인 |
| :--- | :--- | :--- |
| `200` | 성공 | 동기 조회 완료 또는 리소스 반환 |
| `202` | 수락됨 | 대기열(`type=queue`) 또는 비동기 SmartBatch/SmartReport 시작 |
| `401` | 인증 실패 | Bearer 토큰 누락, 만료 또는 잘못된 토큰 |
| `403` | 권한 없음 | 기능 권한 누락, 정책 제한 또는 OTP 불일치 |
| `404` | 찾을 수 없음 | 공식 기관 기록 없음 또는 리소스 ID 없음 |
| `409` | 충돌 | 필수 파라미터 누락, 중복 가입, 동기 행 수 초과 |
| `429` | 요청 과다 | 속도 제한 또는 OTP 재전송 대기 시간 도달 (`Retry-After`) |
| `504` | 게이트웨이 시간 초과 | 외부 공공 기관 응답 지연 |

---

## 호스팅 흐름 (SmartEnroll & SmartAccess) {#hosted-flows}

1. **등록 생성** — `POST /v2/app-registrations`에 `project`, `projectFlow`, 연락처(`email` 또는 `phone` + `countryCode`)를 전달합니다.
2. **호스팅 UI 안내** — `data.link`(유효 120분)로 리디렉션하거나 [SmartEnroll Self-Hosted](/verifik-ko/smart-enroll-self-hosted)를 사용합니다.
3. **중단 시 안전 재개** — 동일 이메일/전화번호 재전송(`409`) 대신 `POST /v2/app-registrations/{id}/resend-link`로 30분 링크를 재발급합니다.
4. **결과 조회** — [웹훅](/verifik-ko/resources/webhooks)을 수신하거나 `GET /v2/app-registrations/{id}?populates[]=compareFaceVerification,documentValidation`을 조회합니다.

| 엔드포인트 | 메서드 | 설명 |
| :--- | :--- | :--- |
| [`/v2/app-registrations`](/verifik-ko/resources/app-registrations/create-an-app-registration) | `POST` | App Registration 생성 및 SmartEnroll 호스팅 링크 발급 |
| [`/v2/app-registrations/{id}`](/verifik-ko/resources/app-registrations/retrieve-an-app-registration) | `GET` | 상태 및 점수(`compareFaceVerification`, `documentValidation`) 조회 |
| [`/v2/app-registrations`](/verifik-ko/resources/app-registrations/list-all-app-registrations) | `GET` | 등록 목록 조회 및 필터링 |
| [`/v2/app-registrations/{id}/resend-link`](/verifik-ko/resources/app-registrations/resend-an-app-registration-link) | `POST` | 미완료 등록용 30분 재개 URL 발급 |
| [`/v2/app-registrations/{id}/sync`](/verifik-ko/resources/app-registrations/sync-app-registration-status) | `PUT` | 등록 상태 동기화 |
| [`/v3/auth/step-up`](/verifik-ko/access/step-up-authentication) | `POST` | ES256 JWKS 증명이 포함된 작업 바인딩 AAL2 챌린지 생성 |

---

## 독립 API (서버 간 호출) {#standalone-apis}

| 도메인 | 주요 엔드포인트 | 기능 |
| :--- | :--- | :--- |
| **문서 진위 (Document Liveness)** | [`POST /v2/document-liveness`](/verifik-ko/resources/create-a-document-liveness) | 화면 재촬영, 인쇄 사본, 사진 교체, 디지털 위변조 탐지 및 AI 포렌식 리포트 |
| **얼굴 생체 인증** | [`POST /v2/face-recognition/liveness`](/verifik-ko/biometrics/liveness) [`POST /v2/face-recognition/compare`](/verifik-ko/biometrics/compare) [`POST /v2/face-recognition/compare-with-liveness`](/verifik-ko/biometrics/compare-with-liveness) [`POST /v2/face-recognition/search`](/verifik-ko/biometrics/search) | iBeta Level 2 라이브니스, 1:1 비교, 1:N 얼굴 검색, ZK [HumanAuthn](/verifik-ko/biometrics/humanauthn) |
| **SmartScan OCR** | [`POST /v3/ocr/scan-studio`](/verifik-ko/ocr-engines/scan-studio) [`POST /v2/ocr/scan-gpt`](/verifik-ko/ocr-engines/scan-gpt) [`POST /v2/ocr/scan-prompt`](/verifik-ko/ocr-engines/scan-prompt) | 구조화된 문서 추출, 양면 신분증 스캔 및 프롬프트 기반 추출 |
| **OTP 메시징** | [`POST /v2/communication/email`](/verifik-ko/communication/email-otp) [`POST /v2/communication/sms`](/verifik-ko/communication/sms) [`POST /v2/communication/whatsapp`](/verifik-ko/communication/whatsapp) | 이메일, SMS, WhatsApp 일회용 인증 코드 발송 |

### 국가별 및 전문 검증 카탈로그 (240개 이상)

| 제품 영역 | 지원 범위 | 바로가기 |
| :--- | :--- | :--- |
| **신원 확인** | 국가 신분증, 외국인 등록(CE/PPT/PEP), 세무 ID, 전문 자격, IP·전화 조회 | [eKYC 가이드](/verifik-ko/identity/ekyc-identity-verification-guide) · [콜롬비아 ID](/verifik-ko/identity/colombia) |
| **기업 검증 (KYB)** | 법인 등기, DIAN, RUES, EU VIES, SIRENE, Companies House, GLEIF LEI | [KYB 가이드](/verifik-ko/business-validation/kyb-business-verification-guide) · [RUES v3](/verifik-ko/business-validation/rues-complete-v3) |
| **차량 검증** | 등록 정보, 번호판, VIN, 보험(SOAT), 정기 검사, 범칙금 및 리콜 | [차량 가이드](/verifik-ko/vehicle-validation/vehicle-data-verification-guide) |
| **운전면허** | 콜롬비아 RUNT(Premium/Basic), 칠레, 페루, 온타리오, 플로리다, 캔자스 | [운전면허](/verifik-ko/driver-validation) |
| **배경 조사 및 제재** | 범죄/경찰 기록, 국가별 PEP, OFAC, UN, Interpol, Europol 및 100+ 감시 목록 | [배경 조회](/verifik-ko/background-check) |
| **보건** | 아르헨티나(SISA), 브라질(CRM), 칠레(RNPI), 콜롬비아(RETHUS/ADRES/RUAF), 멕시코, 파나마(MINSA), HHS OIG | [보건 검증](/verifik-ko/health) |
| **선거 및 법률** | 콜롬비아·인도 EPIC 유권자 조회, 변호사·법원 사건·SIGEP·COPNIA | [선거 기록](/verifik-ko/voting-records) · [SmartCheck 카탈로그](/verifik-ko/smartcheck) |

---

## 오케스트레이션 및 보고서 (SmartBatch & SmartReports) {#orchestration-and-dossiers}

| 기능 | 주요 엔드포인트 | 용도 |
| :--- | :--- | :--- |
| **원샷 Headless 보고서** | [`POST /v2/smart-reports/run`](/verifik-ko/smart-reports/run-a-smart-report) | 프리셋 실행, `verificationScore` 계산, HTML/PDF 렌더링, 이메일 및 웹훅 전송 (`<= 5`행 동기 / `> 5`행 비동기) |
| **프리셋 및 구성** | `GET /v2/smart-batch-presets` · `POST /v2/batch-configurations` | 입력 스키마와 `estimatedCreditsPerRow` 무료 확인 ([SmartReports](/verifik-ko/smart-reports)) |
| **단건 비동기 큐** | `https://async.verifik.co/v2/...?type=queue` | 느린 조회를 `202`로 큐에 넣고 웹훅 수신 ([비동기 큐](/verifik-ko/smart-batch/async-queue)) |
| **대용량 배치** | `POST /v2/smart-batches` · `POST /v2/smart-batches/from-file` | 최대 20,000행 체이닝(`{{results.N.*}}`) 처리 ([SmartBatch](/verifik-ko/smart-batch)) |

---

## 관리, 결제 및 개인정보 API {#management-billing-and-privacy}

| 리소스 | 주요 엔드포인트 | 가이드 |
| :--- | :--- | :--- |
| **프로젝트 및 플로우** | `GET/POST /v3/projects` · `PUT /v3/project-flows/{id}` | [프로젝트 생성](/verifik-ko/resources/projects/projects-create) · [플로우 수정](/verifik-ko/resources/project-flows/project-flows-update) |
| **웹훅** | `POST /v2/webhooks` | [웹훅](/verifik-ko/resources/webhooks) · [웹훅 생성](/verifik-ko/resources/create-a-webhook) |
| **크레딧 및 계정** | `GET /v2/clients/me` · `GET /v2/credits` | [계정 정보](/verifik-ko/clients/account-information) · [크레딧](/verifik-ko/resources/list-all-credit-records) |
| **사용량 및 비용 센터** | `GET /v2/usage` (무료, 60 req/min) · `POST /v2/cost-centers` | [Usage API](/verifik-ko/resources/usage) · [비용 센터](/verifik-ko/resources/cost-centers) |
| **팀 및 접근 제어** | 하위 팀, 국가별 격리 및 권한 | [팀 및 접근 관리](/verifik-ko/team-and-access/overview-and-roles) |
| **데이터 보존 및 삭제** | `GET /v2/data-retention/policy` · `PUT /v2/client-settings/data` · `DELETE /v2/app-registrations/{id}/data` | [데이터 보존 개요](/verifik-ko/resources/data-retention/data-retention-overview) |

---

## 비교 및 하이브리드 아키텍처

| | 호스팅 흐름 (`SmartEnroll` / `SmartAccess`) | 독립 API | `SmartBatch` & `SmartReports` |
| :--- | :--- | :--- | :--- |
| **구현 난이도** | 낮음 — 링크 + 웹훅 | 낮음~중간 — 직접 HTTP 호출 | 낮음~중간 — 프리셋 또는 구성 |
| **최종 사용자 UI** | 있음 — 호스팅 또는 셀프 호스팅 | 없음 — 서버 간 호출 | 없음 — 백엔드 / 포털 |
| **다단계 체이닝** | 있음 — Project Flow 설정 | 요청당 1개 기능 | 있음 — 단계 체이닝(`{{results.N.*}}`) + 점수 + PDF |
| **실행 방식** | 비동기 (사용자 완료 + 웹훅) | 동기 (또는 `async.verifik.co`로 `202`) | 동기(`<= 5`행) 또는 비동기(`> 5`행) |

**함께 사용할 수 있나요?** 네. 신규 가입에는 **SmartEnroll**, 부정 방지와 중복 검사에는 **Document Liveness**와 **Face Search**, 규정 준수 PDF 보고서에는 **SmartReports**, 비용·개인정보 통제에는 **Usage API**와 **Data Retention API**를 조합할 수 있습니다.

> **NOTE: 전용 인증 문서**
비밀번호 없는 로그인, OIDC/JWKS, Passkey, Step-Up 인증은 [Access API](/verifik-ko/access)에서 확인할 수 있습니다.

---

## 시작하기

    }
      title="인증 및 토큰"
      description="이메일/전화 로그인으로 Bearer JWT를 발급하거나 Smart-Agent에서 API 키를 생성하세요."
      link="/verifik-ko/authentication/api-key-access-via-email"
      cta="토큰 발급"
    />

    }
      title="SmartCheck 카탈로그"
      description="51개 국가와 240개 이상의 신원, 기업, 차량, 제재 엔드포인트를 필터링하세요."
      link="/verifik-ko/smartcheck"
      cta="SmartCheck 탐색"
    />

    }
      title="웹훅 설정"
      description="SmartEnroll, SmartBatch, SmartAccess의 HMAC 서명 이벤트를 실시간 수신하세요."
      link="/verifik-ko/resources/webhooks"
      cta="웹훅 설정"
    />

    }
      title="AI 및 MCP 연결"
      description="Cursor, Claude 또는 VS Code가 MCP로 스키마와 크레딧 비용을 안전하게 탐색하도록 연결하세요."
      link="/verifik-ko/ai/mcp"
      cta="MCP 연결"
    />
