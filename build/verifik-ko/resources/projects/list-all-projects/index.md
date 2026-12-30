# 프로젝트 목록 조회

> 인증된 사용자의 모든 프로젝트를 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/projects/list-all-projects/

### Endpoint

**GET** `https://api.verifik.co/v3/projects`

인증된 사용자와 연결된 모든 프로젝트를 페이지로 나누어 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `integer` | No | `1` | 페이지 번호(기본값: 1) |
| `limit` | `integer` | No | `10` | 페이지당 항목 수 (기본값: 10, 최대: 100) |
| `likename` | `string` | No | — | 프로젝트 이름 검색어 |
| `wherestatus` | `string` | No | — | 프로젝트 상태로 필터링(draft, active, paused) |
| `wheretarget` | `string` | No | — | 프로젝트 대상으로 필터링(personal, business) |
| `wherecreatedAt` | `string` | No | — | 생성일로 필터링(ISO 8601 형식) |
| `instatus` | `array` | No | — | 여러 상태로 필터링(["active", "paused"]) |

### Example Query

```json
{
  "page": 1,
  "limit": 10
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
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
          }
        }
      ],
      "version": 2,
      "createdAt": "2023-07-01T10:00:00.000Z",
      "updatedAt": "2023-07-01T15:30:00.000Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "Invalid parameter: limit must be between 1 and 100",
  "code": "MissingParameter"
}
```

### 참고

- **페이지 나누기**: `page`와 `limit` 매개변수로 결과를 탐색하세요. 기본값은 페이지당 10개이며 최대 100개입니다.
- **필터링**: 여러 쿼리 매개변수를 조합하여 결과를 필터링하세요. 예: `?where_status=active&like_name=kyc`
- **검색**: `like_name` 매개변수는 프로젝트 이름을 대소문자 구분 없이 검색합니다.
- **여러 상태**: `in_status`를 배열로 사용하여 여러 상태로 필터링하세요: `?in_status[]=active&in_status[]=paused`
- **응답 메타데이터**: 응답에는 페이지 제어를 위한 `total`(전체 개수), `limit`, `page`, `pages`가 포함됩니다.
- **프로젝트 플로우**: 각 프로젝트에는 전체 설정 세부 정보가 담긴 관련 `projectFlows` 배열이 포함됩니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v3/projects
```

- 쿼리 매개변수: `page`, `limit`, `likename`, `wherestatus`, `wheretarget`, `wherecreatedAt`, `instatus`
