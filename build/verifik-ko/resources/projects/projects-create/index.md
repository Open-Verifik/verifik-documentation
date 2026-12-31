# 프로젝트 생성

> 선택적 프로젝트 플로우 설정으로 새 KYC 프로젝트를 생성합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/projects/projects-create/

### Endpoint

**POST** `https://api.verifik.co/v3/projects`

전체 설정을 갖춘 새 KYC 프로젝트를 생성합니다. 최소한의 필드로 기본 프로젝트를 생성하거나, 한 번의 요청에 전체 프로젝트 플로우 설정을 포함할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 프로젝트 이름(최대 60자) Example: `My KYC Project`. |
| `allowedCountries` | `array` | Yes | — | 등록이 허용되는 국가입니다. 국가 이름(예: "United States")을 사용하거나, 모든 국가를 허용하려면 "All"을 사용하세요. 허용 문서는 여전히 프로젝트 플로우에서 국가별로 설정합니다. |
| `defaultLanguage` | `string` | No | `en` | 요청에 language가 없을 때 등록자의 UI/OTP에 사용되는 기본 언어입니다(예: en, es). 기본값: "en". |
| `contactEmail` | `string` | Yes | — | 연락처 이메일(유효한 이메일 형식) Example: `admin@example.com`. |
| `privacyUrl` | `string` | Yes | — | 개인정보 처리방침 URL(유효한 URL 형식) Example: `https://example.com/privacy`. |
| `termsAndConditionsUrl` | `string` | Yes | — | 이용 약관 URL(유효한 URL 형식) Example: `https://example.com/terms`. |
| `dataProtection` | `object` | Yes | — | 개인정보 보호 책임자 정보 |
| `identifier` | `string` | No | — | 프로젝트 식별자 |
| `currentStep` | `number` | No | — | 현재 구성 단계 |
| `lastStep` | `number` | No | — | 마지막으로 완료한 단계 |
| `demoMode` | `boolean` | No | — | 테스트용 데모 모드 활성화 |
| `demoOTP` | `string` | No | — | 데모 OTP(6자리) - 제공하지 않으면 자동 생성 |
| `branding` | `object` | No | — | 프로젝트 브랜딩 구성 |
| `projectFlow` | `object` | No | — | 프로젝트 플로우 구성 |
| `projectFlowType` | `string` | No | — | 프로젝트 플로우 유형(projectFlow를 제공하면 필수) |

### Example Request Body

```json
{
  "name": "My KYC Project",
  "allowedCountries": [
    "United States"
  ],
  "contactEmail": "admin@example.com",
  "privacyUrl": "https://example.com/privacy",
  "termsAndConditionsUrl": "https://example.com/terms",
  "dataProtection": {
    "name": "John Doe",
    "email": "dpo@example.com",
    "address": "123 Main St",
    "city": "New York",
    "country": "United States",
    "postalCode": "10001"
  }
}
```

### Sample Responses

#### 201

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "My KYC Project",
    "identifier": null,
    "contactEmail": "admin@example.com",
    "privacyUrl": "https://example.com/privacy",
    "termsAndConditionsUrl": "https://example.com/terms",
    "status": "draft",
    "currentStep": 0,
    "lastStep": 0,
    "demoMode": false,
    "demoOTP": null,
    "allowedCountries": [
      "United States",
      "Canada"
    ],
    "dataProtection": {
      "name": "John Doe",
      "email": "dpo@example.com",
      "address": "123 Main St",
      "address2": "",
      "city": "New York",
      "country": "United States",
      "postalCode": "10001"
    },
    "branding": {
      "bgColor": "#01236D",
      "tabColor": "#01236D",
      "borderColor": "#B2BDD3",
      "buttonColor": "#B2BDD3",
      "buttonTxtColor": "#FFFFFF",
      "secondaryButtonColor": "#B2BDD3",
      "secondaryButtonTextColor": "#FFFFFF",
      "txtColor": "#8091B6",
      "titleColor": "#000000",
      "logo": null,
      "rightImage": null,
      "rightImagePosition": "center center",
      "rightBackgroundColor": "white"
    },
    "projectFlows": "64a1b2c3d4e5f6789012346",
    "version": 2,
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T10:00:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "Invalid request body",
  "code": "BadRequest",
  "status": 400,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 401,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403 (2)

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 403,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 409

```json
{
  "message": "Country not supported. contact support to help you include your country to our list.",
  "code": "MissingParameter",
  "status": 409,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 데이터 보호 객체

| 이름 | 유형 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 예 | DPO 이름 |
| `email` | string | 예 | DPO 이메일(유효한 이메일 형식) |
| `address` | string | 예 | 기본 주소 |
| `address2` | string | No | 보조 주소 |
| `city` | string | 예 | 도시 |
| `country` | string | 예 | 국가 |
| `postalCode` | string | 예 | 우편번호(3~12자, 영숫자, 공백 및 하이픈 허용) |

#### 프로젝트 플로우 객체

| 이름 | 유형 | 필수 | 설명 |
| --- | --- | --- | --- |
| `target` | string | 예 | 대상(`personal`) |
| `type` | string | 예 | 플로우 유형(`onboarding`) |
| `signUpForm` | object | No | 가입 양식 구성 |
| `documents` | object | No | 문서 검증 설정 |
| `liveness` | object | No | 생체 인증 설정 |
| `steps` | object | No | 단계 구성 |
| `integrations` | object | No | 연동 설정 |

### 참고

- **데모 모드**: `demoOTP` 없이 `demoMode: true`로 설정하면 시스템이 무작위 6자리 OTP를 자동 생성합니다. 개발 환경에서는 데모 모드가 자동으로 활성화됩니다.
- **프로젝트 플로우**: 프로덕션에서 사용할 때는 일관성을 위해 한 번의 요청으로 projectFlow 설정을 포함한 완전한 프로젝트를 생성하세요.
- **검증**: 모든 필드가 검증되며, 필수 필드가 없거나 값이 유효하지 않으면 검증 오류가 발생합니다.
- **데이터 보호**: `postalCode`는 3~12자의 영숫자여야 하며 공백과 하이픈이 허용됩니다.
- **문서 유형**: `steps.document`가 "skip"이 아니면 `verificationMethods`와 `documentTypes`가 필수입니다.
- **라이브니스**: `minScore` 범위: 0.52–0.9, `searchMinScore` 범위: 0.7–0.95.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v3/projects
```

- 본문 매개변수: `name`, `allowedCountries`, `defaultLanguage`, `contactEmail`, `privacyUrl`, `termsAndConditionsUrl`, `dataProtection`, `identifier`, `currentStep`, `lastStep`, `demoMode`, `demoOTP`, `branding`, `projectFlow`, `projectFlowType`
