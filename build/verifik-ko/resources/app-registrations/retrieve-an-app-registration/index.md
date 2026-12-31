# 앱 등록 조회

> ID로 특정 앱 등록을 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/app-registrations/retrieve-an-app-registration/

### Endpoint

**GET** `https://api.verifik.co/v2/app-registrations/{id}`

ID로 특정 앱 등록의 상세 정보를 조회합니다. 검증, 프로젝트, 프로젝트 플로우 등 관련 객체를 채워서 가져올 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 앱 등록의 고유 식별자 |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `array` | No | — | 관련 객체를 포함합니다. 사용 가능: project, projectFlow, emailValidation, phoneValidation, biometricValidation, documentValidation, informationValidation, person, face, documentFace, compareFaceVerification, cryptoValidation, formSubmittion, signature, accessControlLog |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "populates[]": [
    "project",
    "projectFlow",
    "emailValidation"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "507f1f77bcf86cd799439013",
    "project": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Example Project"
    },
    "projectFlow": {
      "_id": "507f1f77bcf86cd799439015",
      "type": "onboarding",
      "target": "personal"
    },
    "status": "ONGOING",
    "email": "user@example.com",
    "phone": "1234567890",
    "countryCode": "+1",
    "currentStep": "1",
    "language": "en",
    "emailValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "email": "user@example.com",
      "status": "validated"
    },
    "phoneValidation": {
      "_id": "674de8df21c72be3cc42b8a9",
      "phone": "1234567890",
      "status": "validated"
    },
    "biometricValidation": null,
    "documentValidation": null,
    "informationValidation": {
      "_id": "674de8df21c72be3cc42b8a10",
      "fullName": "John Doe",
      "firstName": "John",
      "lastName": "Doe"
    },
    "createdAt": "2024-12-02T17:05:36.788Z",
    "updatedAt": "2024-12-02T17:05:36.788Z"
  }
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
  "message": "AppRegistration_not_found",
  "code": "NotFound"
}
```

### 얼굴 비교 점수 읽기(SmartEnroll)

id만으로 FaceVerification을 불러오는 공개 `GET /v2/face-verifications/:id`(또는 유사한 엔드포인트)는 **없습니다**. 호스팅된 얼굴 비교 후 점수는 앱 등록의 `compareFaceVerification`이 참조하는 연결된 `FaceVerification` 문서에 저장됩니다.

```
GET https://api.verifik.co/v2/app-registrations/{id}?populates[]=compareFaceVerification
```

채워진 객체에는 `result.score`, `result.passed`, `result.compare_min_score`, `comparedAt` 등의 필드가 포함됩니다. FaceVerification 레코드의 TTL은 운영 환경에서 약 **90일**입니다(개발 환경에서는 더 짧음). 만료 후에는 앱 등록이 남아 있어도 채워진 값이 비어 있을 수 있습니다.

### 참고

- **Populates**: `populates[]` 쿼리 매개변수를 사용하여 관련 객체를 응답에 포함하세요. 추가 API 호출을 줄일 수 있습니다.
- **계속 진행 URL 없음**: 이 응답에는 호스팅된 재개용 `link`가 포함되지 않습니다. 사용자가 SmartEnroll을 계속해야 하는 경우 [앱 등록 링크 재전송](/verifik-ko/resources/app-registrations/resend-an-app-registration-link)을 사용하세요.
- **토큰 접근**: 앱 등록 토큰을 사용하는 경우 `/me` 엔드포인트를 사용하거나 ID를 생략하여 자신의 등록에 접근할 수 있습니다.
- **상태 값**: 상태는 `STARTED`, `ONGOING`, `COMPLETED`, `COMPLETED_WITHOUT_KYC`, `FAILED`, `NEEDS_MANUAL_VERIFICATION`, `EXPIRED` 중 하나입니다.
- **관련 객체**: populate된 객체는 식별자 참조만이 아니라 전체 세부 정보를 포함합니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/app-registrations/{id}
```

- 경로 매개변수: `id`
- 쿼리 매개변수: `populates[]`
