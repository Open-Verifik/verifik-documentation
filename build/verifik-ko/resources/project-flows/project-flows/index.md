# 프로젝트 플로우

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/project-flows/project-flows/
### 개요

프로젝트 플로우는 사용자가 시스템에서 신원을 확인하는 방식을 정의하는 설계도입니다. 검증 과정에서 어떤 단계를 따르고, 어떤 정보를 수집하며, 얼마나 엄격하게 확인할지를 Verifik에 정확히 알려주는 사용 설명서라고 생각하면 됩니다.

### 프로젝트 플로우 작동 방식

모든 프로젝트 플로우는 전체 사용자 검증 여정을 정의하는 설정 템플릿입니다. 누군가 시스템을 사용하려고 하면 Verifik은 프로젝트 플로우를 단계별로 따라가며 보안 및 규정 준수 요건을 충족하는지 확인합니다.

현재 프로젝트 플로우는 다음 유형을 지원합니다:

* **onboarding** - 신규 사용자의 등록 및 계정 생성
* **login** - 기존 사용자가 시스템에 접근할 때 사용

### 프로젝트 플로우에서 구성하는 항목

프로젝트 플로우는 검증 절차의 모든 측면을 정의하는 종합 설정 시스템입니다:

#### 사용자 경험
* 표시할 양식과 순서
* 필수 정보와 선택 정보
* 사용자가 문서를 제출하는 방법
* 서명 필요 여부

#### 보안 설정
* 시스템에 접근할 수 있는 사용자(허용 목록/차단 목록)
* 신원 확인의 엄격도
* 수행할 보안 검사
* 의심스러운 활동 처리 방법

#### 연동 옵션
* 대조할 데이터베이스
* 사용할 외부 서비스
* 검증 실패 처리 방법
* 맞춤 비즈니스 로직 및 규칙

### API 엔드포인트

#### 프로젝트 플로우 생성
```
POST https://api.verifik.co/v2/project-flows
```

#### 모든 프로젝트 플로우 목록 조회
```
GET https://api.verifik.co/v2/project-flows
```

#### 프로젝트 플로우 조회
```
GET https://api.verifik.co/v2/project-flows/{flowId}
```

#### 프로젝트 플로우 업데이트
```
PUT https://api.verifik.co/v2/project-flows/{flowId}
```

### 프로젝트 플로우 객체 구조

```json
{
  "id": "flow_123456789",
  "name": "Standard Onboarding Flow",
  "type": "onboarding",
  "projectId": "proj_123456789",
  "steps": [
    {
      "type": "form",
      "name": "personal_info",
      "required": true,
      "fields": ["firstName", "lastName", "email", "phone"]
    },
    {
      "type": "document_verification",
      "name": "id_verification",
      "required": true,
      "documentTypes": ["passport", "drivers_license"]
    },
    {
      "type": "biometric_verification",
      "name": "selfie_verification",
      "required": true,
      "livenessDetection": true
    }
  ],
  "securitySettings": {
    "whitelistEnabled": false,
    "blacklistEnabled": true,
    "strictMode": true
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### 사용 사례

- **맞춤 온보딩**: 신규 사용자를 위한 구체적인 검증 단계를 정의합니다
- **규정 준수 요건**: 신원 확인에 대한 규제 요건을 충족합니다
- **위험 관리**: 사용자 유형에 따라 다양한 보안 수준을 설정합니다
- **연동 유연성**: 다양한 비즈니스 요구에 맞게 검증 플로우를 맞춤 설정합니다
