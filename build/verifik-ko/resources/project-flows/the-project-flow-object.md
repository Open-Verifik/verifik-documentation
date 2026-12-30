# Project Flow 객체

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/project-flows/the-project-flow-object/
### 개요

Project Flow 객체는 Verifik 프로젝트의 플로우 설정을 나타냅니다. 프로젝트 플로우는 Verifik이 비밀번호 없는 인증과 라이브니스 감지 기술로 검증을 수행할 때 사용할 다양한 데이터 항목을 정의합니다.

### 속성

#### `project`
**유형:** string (참조 ID)
**필수:** 예

프로젝트는 프로젝트가 올바르게 생성될 때 만들어지는 `_id`입니다.

#### `type`
**유형:** String
**필수:** 예

유형은 이 프로젝트 플로우에서 생성할 서비스의 종류를 결정합니다. 가능한 값:
* `"login"` - 기존 사용자가 시스템에 접근할 때 사용
* `"onboarding"` - 신규 사용자가 등록하고 계정을 생성할 때 사용

#### `status`
**유형:** String
**필수:** 예

프로젝트 플로우의 현재 상태입니다. 가능한 값:
* `"draft"` - 프로젝트 플로우가 초안 상태임
* `"active"` - 프로젝트 플로우가 활성 상태이며 사용할 수 있음
* `"paused"` - 프로젝트 플로우가 일시 중지됨

"active" 상태의 프로젝트만 사용할 수 있습니다.

#### `version`
**유형:** Number
**필수:** 아니요

프로젝트 플로우의 버전 번호입니다. 기본값은 1입니다.

#### `name`
**유형:** String
**필수:** 예

식별을 위한 프로젝트 플로우의 이름입니다.

#### `description`
**유형:** String
**필수:** 아니요

프로젝트 플로우와 그 목적에 대한 설명입니다.

#### `configuration`
**유형:** Object
**필수:** 예

플로우별 설정을 담은 구성 객체:
* `emailVerification` - 이메일 검증 설정
* `phoneVerification` - 전화번호 검증 설정
* `biometricVerification` - 생체 인증 설정
* `documentVerification` - 문서 검증 설정
* `securityThresholds` - 보안 임계값 설정
* `searchModes` - 검색 모드 구성

#### `steps`
**유형:** Array
**필수:** 예

플로우 순서를 정의하는 단계 배열입니다:
* `stepType` - 단계 유형(예: "email", "phone", "biometric", "document")
* `order` - 플로우 내 단계의 순서
* `required` - 단계의 필수 여부
* `config` - 단계별 구성

#### `client`
**유형:** string (참조 ID)
**필수:** 예

이 프로젝트 플로우를 소유한 클라이언트에 대한 참조입니다.

#### `createdAt`
**유형:** Date
**필수:** 예

프로젝트 플로우가 생성된 시각입니다.

#### `updatedAt`
**유형:** Date
**필수:** 예

프로젝트 플로우가 마지막으로 업데이트된 시각입니다.

#### `documents`
**유형:** Object
**필수:** 아니요

문서 촬영 및 검증 설정입니다. `attemptLimit`, `verificationMethods`, `documentTypes`, `informationVerification`, `criminalHistoryVerification`, `screening`, `colombianBarcodeValidation`, **`documentLiveness`**(`{ enabled, validateScreenReplay, validatePrintedCopy, validatePortraitSubstitution, validateDigitalManipulation, screenReplayCalibration, printedCopyCalibration, portraitSubstitutionCalibration, digitalManipulationCalibration, includeForensicReport, saveImage }`)를 포함합니다.

#### `liveness`
**유형:** Object
**필수:** 아니요

생체 라이브니스 설정: `attemptLimit`(`1`~`5`), `minScore`(`0.52`~`0.9`), `searchMinScore`(`0.7`~`0.95`), `searchMode`(`"FAST" | "ACCURATE"`), **`kycType`**(표준 생체 KYC와 통합 HumanID 생체 캡처 중 선택).

#### `humanAuthn`
**유형:** Object
**필수:** 아니요

SmartEnroll 플로우에 통합된 **HumanID(HumanAuthn)** 구성:
* `enabled`(`Boolean`) — 온보딩 완료 시 영지식 HumanID 자격 증명 발급을 활성화합니다.
* `mode`(`String`) — 자격 증명 모드(예: `"human_id"`, `"zk_face_proof"`).
* `outputFormat`(`String`) — 출력 형식(예: `"qr_code"`, `"raw"`).
* `tolerance`(`String`) — 생체 복호화 허용 수준(`"REGULAR"`, `"SOFT"`, `"HARD"`).
* `publicDataKeys`(`String[]`) — HumanID 산출물에 공개 메타데이터로 포함되는 민감하지 않은 필드입니다.
* `livenessAtCreation`(`Boolean`) — HumanID 자격 증명을 생성하기 전에 생체 라이브니스를 필수로 적용합니다.

#### `storage`
**유형:** Object
**필수:** 아니요

생성된 HumanID 자격 증명의 저장 백엔드:
* `provider`(`"ipfs" | "cloud" | "none"`) — 암호화된 증명을 IPFS(`"ipfs"`) 또는 Verifik 관리형 클라우드 스토리지(`"cloud"`)에 저장하거나, 저장하지 않고 일시적으로만 반환합니다(`"none"`).

#### `onboardingSettings`
**유형:** Object
**필수:** 아니요

호스팅된 온보딩 UX 동작, KYC 건너뛰기 옵션, 재개 링크, 완료 후 리디렉션 설정입니다.

#### `emailTemplates`
**유형:** Object(언어 코드를 키로 하는 맵)
**필수:** 아니요

언어별 OTP 이메일 문구 재정의입니다(예: `en`, `es`). 각 항목에는 `subject`, `message`, `greeting` 같은 필드가 포함될 수 있습니다. 대시보드 이메일 템플릿 편집기에서 언어를 수정하면 해당 키 아래에 재정의가 저장되며, 기본 발송 언어가 설정되는 것은 **아닙니다**. 실제 OTP 이메일은 등록/이메일 검증 요청의 `language`를 사용합니다(호스팅된 SDK는 등록자의 UI 언어를 전송). 미리보기와 **테스트 전송**은 편집기에서 선택한 언어를 사용합니다.

#### `emailTemplateDesign`
**유형:** String
**필수:** 아니요

OTP 이메일 레이아웃 변형입니다(예: `standard` 또는 `custom`). 템플릿 필드의 렌더링 방식에 적용되며, 언어 선택은 여전히 요청의 `language`를 따릅니다.

### 객체 예시

```json
{
  "_id": "project_flow_123456789",
  "project": "project_123456789",
  "type": "onboarding",
  "status": "active",
  "version": 3,
  "name": "Complete Onboarding Flow",
  "description": "Full onboarding flow with email, phone, and biometric verification",
  "configuration": {
    "emailVerification": {
      "enabled": true,
      "required": true,
      "method": "verificationCode"
    },
    "phoneVerification": {
      "enabled": true,
      "required": true,
      "method": "sms",
      "countryCode": "+1"
    },
    "biometricVerification": {
      "enabled": true,
      "required": true,
      "livenessDetection": true,
      "antiSpoofing": true
    },
    "documentVerification": {
      "enabled": true,
      "required": true,
      "documentTypes": ["id", "passport", "driver_license"]
    },
    "securityThresholds": {
      "livenessScore": 0.8,
      "biometricScore": 0.85,
      "documentScore": 0.9
    }
  },
  "steps": [
    {
      "stepType": "email",
      "order": 1,
      "required": true,
      "config": {
        "verificationMethod": "verificationCode"
      }
    },
    {
      "stepType": "phone",
      "order": 2,
      "required": true,
      "config": {
        "verificationMethod": "sms"
      }
    },
    {
      "stepType": "biometric",
      "order": 3,
      "required": true,
      "config": {
        "livenessDetection": true
      }
    },
    {
      "stepType": "document",
      "order": 4,
      "required": true,
      "config": {
        "documentTypes": ["id", "passport"]
      }
    }
  ],
  "documents": {
    "attemptLimit": 3,
    "documentLiveness": {
      "enabled": true,
      "validateScreenReplay": true,
      "validatePrintedCopy": true,
      "validatePortraitSubstitution": true,
      "validateDigitalManipulation": true,
      "screenReplayCalibration": "REGULAR",
      "includeForensicReport": true
    }
  },
  "liveness": {
    "attemptLimit": 3,
    "minScore": 0.7,
    "kycType": "standard"
  },
  "humanAuthn": {
    "enabled": true,
    "mode": "human_id",
    "outputFormat": "qr_code",
    "tolerance": "REGULAR",
    "publicDataKeys": ["documentType", "country"],
    "livenessAtCreation": true
  },
  "storage": {
    "provider": "cloud"
  },
  "onboardingSettings": {
    "allowResume": true
  },
  "client": "client_123456789",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```
