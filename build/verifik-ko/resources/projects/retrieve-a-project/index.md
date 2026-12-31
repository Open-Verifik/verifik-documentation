# 프로젝트 조회

> ID로 특정 프로젝트를 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/projects/retrieve-a-project/

### Endpoint

**GET** `https://api.verifik.co/v3/projects/{id}`

ID로 특정 프로젝트의 상세 정보를 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 프로젝트의 고유 식별자 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "My KYC Project",
    "identifier": "my-kyc-project",
    "contactEmail": "admin@example.com",
    "privacyUrl": "https://example.com/privacy",
    "termsAndConditionsUrl": "https://example.com/terms",
    "status": "active",
    "currentStep": 6,
    "lastStep": 6,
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
      "address2": "Suite 100",
      "city": "New York",
      "country": "United States",
      "postalCode": "10001"
    },
    "branding": {
      "backgroundColor": "#01236D",
      "buttonColor": "#B2BDD3",
      "buttonTextColor": "#FFFFFF",
      "textColor": "#8091B6",
      "titleColor": "#000000",
      "logo": "https://example.com/logo.png",
      "image": "https://example.com/hero-image.png",
      "imageBackgroundColor": "white",
      "backgroundImage": null,
      "backgroundImageColor": ""
    },
    "projectFlows": [
      {
        "_id": "64a1b2c3d4e5f6789012346",
        "type": "onboarding",
        "target": "personal",
        "status": "active",
        "version": 3,
        "redirectUrl": "https://example.com/success",
        "webhookUrl": "https://example.com/webhook",
        "signUpForm": {
          "fullName": true,
          "fullNameStyle": "separate",
          "email": true,
          "emailGateway": "mailgun",
          "phone": true,
          "phoneGateway": "whatsapp",
          "countryCode": "US",
          "showTermsAndConditions": true,
          "showPrivacyNotice": true,
          "allowAdditionalFields": false,
          "additionalFields": []
        },
        "documents": {
          "attemptLimit": 3,
          "criminalHistoryVerification": true,
          "informationVerification": true,
          "screening": true,
          "verificationMethods": [
            "SCAN_PROMPT"
          ],
          "documentTypes": [
            {
              "country": "United States",
              "configurations": [
                {
                  "active": true,
                  "documentCategory": "government_id",
                  "documentTemplates": []
                },
                {
                  "active": true,
                  "documentCategory": "passport",
                  "documentTemplates": []
                }
              ]
            },
            {
              "country": "Canada",
              "configurations": [
                {
                  "active": true,
                  "documentCategory": "government_id",
                  "documentTemplates": []
                }
              ]
            }
          ]
        },
        "liveness": {
          "attemptLimit": 3,
          "minScore": 0.65,
          "searchMinScore": 0.8,
          "searchMode": "FAST"
        },
        "steps": {
          "document": "mandatory",
          "liveness": "mandatory"
        },
        "integrations": {
          "redirectUrl": "https://example.com/success",
          "webhook": "64a1b2c3d4e5f6789012347",
          "source": "NONE",
          "strategy": "none",
          "apiUrl": "",
          "apiTestType": "email",
          "apiTestValue": ""
        },
        "createdAt": "2023-07-01T10:00:00.000Z",
        "updatedAt": "2023-07-01T15:30:00.000Z"
      }
    ],
    "version": 2,
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T15:30:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "Invalid project ID format",
  "code": "InvalidParameter"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "Project not found",
  "code": "NotFound"
}
```

### 참고

- **프로젝트 플로우**: `projectFlows` 배열에는 프로젝트와 관련된 모든 플로우가 포함됩니다. 개인 대상의 경우 일반적으로 온보딩 플로우 하나가 표시됩니다.
- **데모 모드**: `demoMode`가 true이면 프로젝트가 테스트 목적으로 설정되어 있으며 프로덕션에서는 다르게 작동할 수 있습니다. `demoOTP` 필드는 암호화되어 있으며, 데모 모드가 아니면 null입니다.
- **상태 값**: 프로젝트 상태는 `draft`, `active`, `paused` 중 하나입니다.
- **설정 단계**: `currentStep`과 `lastStep`은 프로젝트의 설정 진행 상황을 나타냅니다(0~6단계).
- **브랜딩**: 검증 UI를 맞춤 설정하기 위한 색상, 로고, 이미지 등 전체 브랜딩 설정입니다.
- **데이터 보호**: 규정 준수 요건을 위해 개인정보 보호 책임자(DPO)의 전체 정보가 포함됩니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v3/projects/{id}
```

- 경로 매개변수: `id`
