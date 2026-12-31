---
id: usage-mau-and-sandbox
title: MAU 과금 측정 및 샌드박스 모드
description: 중복 제거된 월간 활성 사용자(MAU), 생체인식/Step-Up 부가 기능 사용량 추적 및 api.verifik.co에서의 샌드박스 모드 동작 방식을 확인하세요
slug: /access/usage-mau-and-sandbox
---

# MAU 과금 측정 및 샌드박스 모드

SmartAccess는 UTC 월(`YYYY-MM`) 기준으로 `AuthUser._id`를 키로 삼는 확장 가능한 중복 제거 **월간 활성 사용자(MAU)** 엔진을 통해 사용량을 측정합니다. 섹션 2에서는 `https://api.verifik.co`에서 샌드박스 모드가 수행하는 작업과 수행하지 않는 작업을 설명합니다.

---

## 1. 중복 제거 MAU 과금 측정

- **이중 과금 없음:** 동일한 과금 월 내에 최종 사용자가 이메일 OTP, 전화번호 OTP, 매직 링크, FIDO2 패스키, OIDC, 얼굴 라이브니스 또는 영지식 HumanID 중 여러 수단으로 로그인하더라도 **1명의 고유 MAU**(`AuthActiveUserPeriod`)로만 집계됩니다.
- **재방문 MAU 추적:** SmartAccess는 전체 고유 MAU와 함께 **재방문 MAU(Returning MAU)**(계정 생성 이후 다른 UTC 달력 날짜에 다시 방문한 사용자)를 별도로 추적합니다.
- **생체인식 및 Step-Up 부가 기능 카운터:** 얼굴 라이브니스 / HumanID 인증과 GA Step-Up 증명은 `live.biometricAddOnUses` 및 `live.stepUpCompleted`에 투명하게 집계됩니다.

### 사용량 요약 조회

```http
GET https://api.verifik.co/v3/auth/usage?project=YOUR_PROJECT_ID&period=2026-11
Authorization: Bearer <OPERATOR_JWT>
```

**응답:**

```json
{
  "data": {
    "period": "2026-11",
    "projectId": "YOUR_PROJECT_ID",
    "sandboxMode": false,
    "plan": {
      "name": "SmartAccess Free Tier (50k MAU)",
      "code": "smart_access_mau_free",
      "billingModel": "mau",
      "mauIncluded": 50000,
      "mauOveragePrice": 0.015,
      "biometricStepUpPrice": 0.07
    },
    "live": {
      "totalLogins": 42,
      "uniqueMau": 18,
      "returningMau": 11,
      "stepUpCompleted": 5,
      "biometricAddOnUses": 2,
      "overageMau": 0,
      "mauUtilizationPct": 0.04,
      "estimatedOverageUsd": 0.14
    },
    "humanId": {
      "activeUsers": 3,
      "checks": 0,
      "amount": 0.6
    },
    "sandbox": {
      "totalLogins": 14,
      "stepUpCompleted": 3,
      "biometricAddOnUses": 0
    }
  }
}
```

`humanId`는 해당 기간에 SmartAccess 로그인으로 청구된 HumanID를 나타냅니다. `activeUsers`는 활성 사용자 기준으로 청구된 인원, `checks`는 건당 청구된 검증 수, `amount`는 크레딧 금액입니다. 청구된 내역이 없으면 세 값 모두 `0`입니다.

---

## 2. 샌드박스 모드

### SmartAccess 로그인 및 데모 프로젝트 (`project.demoMode`)

`https://api.verifik.co`에서 SmartAccess 로그인과 Step-Up 증명은 항상 실제 코드와 링크를 발송하며 라이브 MAU에 집계됩니다. SmartAccess 샌드박스 토글(`POST /v3/auth/usage/sandbox-mode`)은 공개 API에서 사용할 수 없으며 `403 sandbox_mode_not_available_in_production`을 반환합니다. 따라서 위 사용량 응답의 `sandbox.*` 카운터는 `0`으로 유지됩니다.

> **데모 프로젝트 및 `sandbox: true` Step-Up 증명:** 프로덕션에서 `project.demoMode: true`로 설정된 데모 프로젝트는 Step-Up 챌린지, 증명 JWT, `verify` 응답 및 `auth.step_up_completed` 웹훅 페이로드에 <strong>`sandbox: true`</strong>를 반환하며 **실시간 얼굴 대조 및 KYC 유효 기간 검사를 건너뜁니다**. 프로덕션 백엔드는 라이브 프로덕션 작업에서 데모/샌드박스 증명이 수락되지 않도록 반드시 <strong>`sandbox !== true`</strong>를 강제해야 합니다(`@verifik/access` 및 `@verifik/access-nextjs`의 fail-closed 기본값 `allowSandbox: false`).

### 검증(Verification) API

크레딧을 차감하지 않고 검증 API를 테스트하려면 `https://api.verifik.co`에서 계정을 **샌드박스 모드**로 전환하세요. 별도의 호스트는 없습니다.

- 샌드박스 모드는 계정 설정(`/v2/client-settings`)의 `sandboxMode` 플래그입니다. 계정 소유자 또는 API 키 관리 권한이 있는 팀원만 변경할 수 있으며, 기존 토큰도 다음 요청부터 해당 플래그를 따릅니다.
- 활성화되어 있는 동안 샌드박스를 지원하는 엔드포인트는 공식 기관을 조회하는 대신 합성 데이터를 반환하며 **크레딧이 차감되지 않습니다**. 단, OCR Scan Studio, Scan Pro 및 Scan Agent는 예외적으로 정상 과금됩니다.
- 테스트 문서 번호: `10000001`~`10000010`은 고정된 합성 인물 데이터를 반환합니다(예: 콜롬비아 cédula 엔드포인트에서 `10000001`은 MARIA ELENA LOPEZ GARCIA). `90040401`은 `404 Record not found.`를, `90050001`은 `500 Server error.`를 반환합니다. 일부 엔드포인트는 해당 문서 페이지에 자체 테스트 값을 안내하고 있습니다.
- 실제 서비스로 전환하기 전에 반드시 샌드박스 모드를 끄세요. 라이브 요청은 공식 데이터 소스를 조회하며 정상 과금됩니다.
