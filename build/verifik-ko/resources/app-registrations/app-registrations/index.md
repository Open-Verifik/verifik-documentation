# 앱 등록

> 사용자 등록 세션 및 온보딩 플로우 관리

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/app-registrations/app-registrations/
### 개요

앱 등록(App Registrations)은 프로젝트 플로우에 설정한 **온보딩 및 확인 절차**를 사용자가 진행하는 Verifik 시스템 내의 개별 사용자 세션입니다. 신규 사용자 등록 시스템에서 사용자가 실제로 거치는 여정이라고 생각하면 됩니다.

### 앱 등록 작동 방식

각 앱 등록은 한 명의 사용자가 설정된 프로젝트 플로우를 통해 **계정을 만들고 신원을 확인**하려는 시도를 나타냅니다. 누군가 **시스템에 처음 등록**하려고 하면 Verifik이 앱 등록을 생성하여 확인 단계의 진행 상황을 추적합니다.

현재 앱 등록은 다음 용도로 설계되어 있습니다:

* **onboarding** - 신규 사용자의 등록 및 계정 생성

### 앱 등록에서 추적하는 항목

앱 등록은 신규 사용자 확인 절차를 종합적으로 추적합니다:

#### 사용자 진행 상황:
* 등록 양식 작성 완료
* 문서 확인 상태(신분증, 여권, 면허증)
* 생체 확인 결과(셀카 + 라이브니스)
* 기본 정보 수집 진행 상황
* 사용자 지정 양식 및 서명
* 범죄 경력 확인 결과

#### 보안 모니터링:
* 위험 신호 및 보안 문제
* 실패한 검증 시도
* 접근 제어 및 시도 추적
* 사기 탐지 및 예방

### API 엔드포인트

#### 앱 등록 생성
```
POST https://api.verifik.co/v2/app-registrations
```

#### 모든 앱 등록 목록
```
GET https://api.verifik.co/v2/app-registrations
```

#### 앱 등록 조회
```
GET https://api.verifik.co/v2/app-registrations/{id}
```

#### 앱 등록 상태 동기화
```
PUT https://api.verifik.co/v2/app-registrations/{id}/sync
```

#### 앱 등록 링크 재전송
```
POST https://api.verifik.co/v2/app-registrations/{id}/resend-link
```

사용자가 플로우 도중에 이탈한 경우 이 기능으로 새 SmartEnroll 호스팅 URL을 발급하세요. [미완료 등록 재개](/verifik-ko/smartenroll/resume)를 참조하세요.

### 앱 등록 객체 구조

```json
{
  "id": "reg_123456789",
  "userId": "user_123456789",
  "projectId": "proj_123456789",
  "flowId": "flow_123456789",
  "status": "completed",
  "steps": [
    {
      "type": "personal_info",
      "status": "completed",
      "timestamp": "2024-01-15T10:30:00Z"
    },
    {
      "type": "document_verification",
      "status": "completed",
      "timestamp": "2024-01-15T10:32:00Z"
    },
    {
      "type": "biometric_verification",
      "status": "completed",
      "timestamp": "2024-01-15T10:35:00Z"
    }
  ],
  "verificationResults": {
    "documentVerification": "passed",
    "biometricVerification": "passed",
    "livenessDetection": "passed"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "completedAt": "2024-01-15T10:35:00Z"
}
```

### 사용 사례

- **사용자 온보딩**: 신규 사용자 등록 및 확인 완료
- **신원 확인**: 여러 방법으로 사용자 신원 확인
- **규정 준수**: 사용자 확인에 대한 규제 요건 충족
- **사기 예방**: 부정 등록 탐지 및 방지
