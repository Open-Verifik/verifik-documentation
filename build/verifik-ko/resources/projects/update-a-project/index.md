# 프로젝트 업데이트

> 프런트엔드 마법사와 동일한 단계별 방식으로 프로젝트 구성을 업데이트합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/projects/update-a-project/

### Endpoint

**PUT** `https://api.verifik.co/v3/projects/{id}`

SmartEnroll 프런트엔드 마법사와 동일한 단계별 방식으로 프로젝트 설정을 업데이트합니다. 이 엔드포인트는 부분 업데이트를 지원하므로 다른 섹션에 영향을 주지 않고 특정 섹션만 수정할 수 있습니다.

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

### Example Request Body

```json
{
  "name": "Updated Project Name",
  "allowedCountries": [
    "United States",
    "Canada"
  ],
  "dataProtection": {
    "name": "Updated DPO",
    "email": "updated-dpo@example.com",
    "address": "789 New St",
    "city": "Toronto",
    "country": "Canada",
    "postalCode": "M5H 2N2"
  }
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "Updated Project Name",
    "identifier": null,
    "contactEmail": "new-admin@example.com",
    "privacyUrl": "https://example.com/privacy",
    "termsAndConditionsUrl": "https://example.com/terms",
    "status": "draft",
    "currentStep": 6,
    "lastStep": 6,
    "demoMode": false,
    "demoOTP": null,
    "allowedCountries": [
      "United States",
      "Canada",
      "Mexico"
    ],
    "dataProtection": {
      "name": "Updated DPO",
      "email": "updated-dpo@example.com",
      "address": "789 New St",
      "address2": "",
      "city": "Toronto",
      "country": "Canada",
      "postalCode": "M5H 2N2"
    },
    "branding": {
      "bgColor": "#1a365d",
      "tabColor": "#01236D",
      "borderColor": "#B2BDD3",
      "buttonColor": "#3182ce",
      "buttonTxtColor": "#ffffff",
      "secondaryButtonColor": "#B2BDD3",
      "secondaryButtonTextColor": "#FFFFFF",
      "txtColor": "#8091B6",
      "titleColor": "#1a202c",
      "logo": "https://example.com/logo.png",
      "rightImage": null,
      "rightImagePosition": "center center",
      "rightBackgroundColor": "white"
    },
    "projectFlows": "64a1b2c3d4e5f6789012346",
    "version": 2,
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T16:45:00.000Z"
  },
  "status": "completed"
}
```

#### 400

```json
{
  "message": "Invalid project ID format",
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

#### 404

```json
{
  "message": "Project not found",
  "code": "NotFound",
  "status": 404,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

### 참고

- **단계별 업데이트**: 이 엔드포인트는 SmartEnroll 프런트엔드 마법사에서 사용하는 것과 동일한 6단계 설정 절차(데이터 보호, 가입 양식, 문서, 라이브니스, 연동, 브랜딩)를 지원합니다.
- **부분 업데이트**: 원하는 필드 조합을 업데이트할 수 있습니다. 지정한 필드만 업데이트되고 나머지는 그대로 유지됩니다.
- **프로젝트 플로우 생성**: projectFlow가 없는 프로젝트에서 `projectFlow` 필드를 업데이트하면 새 프로젝트 플로우가 자동으로 생성됩니다.
- **데모 모드**: `demoMode: true`로 활성화/업데이트할 수 있습니다. 제공하지 않으면 시스템이 6자리 OTP를 자동 생성하며, 사용자 지정 `demoOTP`를 설정할 수도 있습니다.
- **검증**: projectFlow 설정이 있는 프로젝트를 업데이트할 때는 일관성을 보장하기 위해 모든 필드가 전체 설정을 기준으로 검증됩니다.
- **단계 값**: `steps.document`와 `steps.liveness`는 `mandatory`, `optional`, `skip` 중 하나입니다.
- **검증 방식**: `steps.document`가 "skip"이 아니면 필수입니다. 옵션: `SCAN_ZERO`, `SCAN_PROMPT`, `SCAN_STUDIO`.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
PUT https://api.verifik.co/v3/projects/{id}
```

- 경로 매개변수: `id`
