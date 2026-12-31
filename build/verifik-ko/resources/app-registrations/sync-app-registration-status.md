# 앱 등록 상태 동기화

> 앱 등록 절차의 상태와 단계를 업데이트합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/app-registrations/sync-app-registration-status/

### Endpoint

**PUT** `https://api.verifik.co/v2/app-registrations/{id}/sync`

App Registration Sync 엔드포인트는 앱 등록 절차의 상태와 단계를 업데이트합니다. 특정 조건이나 기준이 충족되었을 때 등록 상태를 동기화하는 데 유용합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 동기화할 앱 등록 레코드의 고유 식별자입니다. 앱 등록을 생성할 때 반환된 _id입니다 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `step` | `string` | Yes | — | 업데이트할 단계를 지정합니다. 유효한 값: skipKYC, instructions, signUpForm, basicInformation, document, liveness, form, end |
| `status` | `string` | Yes | — | 등록의 새 상태입니다. 유효한 값은 단계에 따라 다릅니다. skipKYC: COMPLETED_WITHOUT_KYC. instructions, signUpForm, basicInformation, document, liveness, form: ONGOING. end: COMPLETED, FAILED 또는 NEEDS_MANUAL_VERIFICATION |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "step": "end",
  "status": "COMPLETED"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "firstName": "John",
    "lastName": "Doe",
    "fullName": "John Doe",
    "step": "signUpForm",
    "steps": {
      "signUpForm": "mandatory",
      "basicInformation": "skip",
      "document": "mandatory",
      "liveness": "mandatory",
      "form": "skip"
    },
    "appRegistrationId": "507f1f77bcf86cd799439011",
    "status": "ONGOING"
  }
}
```

#### 409

```json
{
  "code": "Conflict",
  "message": "signUpForm_validation_not_passed"
}
```

#### 404

```json
{
  "code": "AppRegistration_not_found",
  "message": "404:AppRegistration_not_found"
}
```

#### 500

```json
{
  "code": "step_not_supported",
  "message": "500:step_not_supported"
}
```

> **WARNING**
`Sync`를 실행할 때 사용할 JWT 토큰은 `App Registration` 생성 시 제공됩니다. 이 요청을 인증하려면 [앱 등록](/verifik-ko/resources/app-registrations/create-an-app-registration)을 생성할 때 반환된 토큰을 사용해야 합니다.

### 단계 옵션 및 상태 조합

#### `skipKYC` 단계

**상태:** `COMPLETED_WITHOUT_KYC`

**설명:** KYC 검증 건너뛰기

**처리 내용:**
- 가입 양식 요구 사항 검증
- KYC 단계가 필수가 아니면 상태를 ONGOING으로 업데이트합니다
- HubSpot 연동으로 데이터를 전송합니다
- 토큰이 포함된 가입 양식 응답을 반환합니다

**참고:** 이 단계는 프로젝트 플로우 설정에서 KYC 단계(basicInformation, document, form, liveness)가 모두 "mandatory"로 설정되어 있지 않을 때만 작동합니다.

> **WARNING**
**중요**: `skipKYC` 단계는 사용자가 시스템에 로그인하는 데 필요한 인증 토큰을 제공하므로 `onboarding` 유형 플로우에서 매우 중요합니다. 사용자는 이 토큰으로 애플리케이션에 접근합니다.

#### `instructions` 단계

**상태:** `ONGOING`

**설명:** 안내 단계 계속 진행

**처리 내용:**
- 상태를 ONGOING으로 업데이트합니다
- 플로우의 다음 단계로 이동합니다

#### `signUpForm` 단계

**상태:** `ONGOING`

**설명:** 가입 양식 단계 계속 진행

**처리 내용:**
- 가입 양식 요구 사항 검증
- 상태를 ONGOING으로 업데이트합니다
- 토큰이 포함된 가입 양식 응답을 반환합니다

#### `basicInformation` 단계

**상태:** `ONGOING`

**설명:** 기본 정보 단계 계속 진행

**처리 내용:**
- 상태를 ONGOING으로 업데이트합니다
- 플로우의 다음 단계로 이동합니다

#### `document` 단계

**상태:** `ONGOING`

**설명:** 문서 검증 단계 계속 진행

**처리 내용:**
- 상태를 ONGOING으로 업데이트합니다
- 토큰이 포함된 가입 양식 응답을 반환합니다

#### `liveness` 단계

**상태:** `ONGOING`

**설명:** 라이브니스 검증 단계 계속 진행

**처리 내용:**
- 상태를 ONGOING으로 업데이트합니다
- 토큰이 포함된 라이브니스 응답을 반환합니다

#### `form` 단계

**상태:** `ONGOING`

**설명:** 양식 작성 단계 계속 진행

**처리 내용:**
- 상태를 ONGOING으로 업데이트합니다
- 플로우의 다음 단계로 이동합니다

#### `end` 단계 ⭐ **온보딩 플로우에 필수**

**상태:** `COMPLETED`, `FAILED` 또는 `NEEDS_MANUAL_VERIFICATION`

**설명:** 등록을 성공적으로 완료

**처리 내용:**
- **모든 필수 필드와 검증 항목을 확인합니다**
- **상태를 COMPLETED, FAILED 또는 NEEDS_MANUAL_VERIFICATION으로 업데이트합니다**
- **사용자 로그인용 인증 토큰을 반환합니다**
- 완료 데이터를 HubSpot 연동으로 전송합니다
- 웹훅 이벤트 발생

> **WARNING**
**중요**: `end` 단계는 사용자가 시스템에 로그인하는 데 필요한 인증 토큰을 제공하므로 `onboarding` 유형 플로우에서 매우 중요합니다. 이 단계를 완료하지 않으면 사용자는 계정에 접근할 수 없습니다.

### 참고

- **호스팅된 재개 URL이 아닙니다**: 이 엔드포인트는 활성 세션 **내에서** 단계와 상태를 업데이트합니다. `https://access.verifik.co/verify/{projectId}?token=...`을 발급하지 않습니다. 사용자를 호스팅된 SmartEnroll로 다시 보내려면 [앱 등록 링크 재전송](/verifik-ko/resources/app-registrations/resend-an-app-registration-link)을 사용하세요.
- **토큰 생성**: `end` 단계는 사용자 인증용 토큰 생성을 보장하는 유일한 단계입니다
- **검증 요건**: 단계마다 충족해야 하는 특정 검증 요건이 있을 수 있습니다
- **KYC 건너뛰기 로직**: 필수 검증 단계가 설정되어 있지 않은 경우에만 KYC를 건너뛸 수 있습니다
- **웹훅 연동**: 프로젝트 플로우에 설정된 경우 모든 상태 변경 시 웹훅 이벤트가 발생합니다
- **상태 흐름 제어**:
  - `ONGOING` - 등록 절차를 다음 단계로 진행합니다
  - `COMPLETED` - 등록을 완료하고 전체 접근 권한을 제공합니다
  - `FAILED` - 등록을 실패로 표시하지만 액세스 토큰은 제공
  - `NEEDS_MANUAL_VERIFICATION` - 완료 전 담당자 검토 필요

### 일반적인 사용 사례

- **등록 완료**: 사용자 등록을 완료하려면 `end` 단계를 `COMPLETED` 상태와 함께 사용하세요
- **검증 건너뛰기**: 적절한 경우 `skipKYC` 단계를 사용해 검증 요건을 생략하세요
- **수동 검토**: 검토 대상으로 표시된 등록에는 `end` 단계를 `NEEDS_MANUAL_VERIFICATION` 상태와 함께 사용하세요
- **단계 진행**: 중간 단계를 사용해 사용자가 등록 플로우를 거치도록 하세요

이 엔드포인트는 앱 등록 절차를 폭넓게 제어할 수 있게 하여 사용자 진행 관리, 예외 상황 처리, 온보딩 플로우의 올바른 인증 토큰 생성을 지원합니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
PUT https://api.verifik.co/v2/app-registrations/{id}/sync
```

- 경로 매개변수: `id`
- 본문 매개변수: `step`, `status`
