# 생체 검증 업데이트

> PUT /v2/biometric-validations/{id}를 통해 기존 생체 검증 레코드의 상태, 메타데이터, 컬렉션 또는 웹훅 설정을 업데이트합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/update-a-biometric-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/biometric-validations/{id}`

기존 생체 인증 검증 레코드의 변경 가능한 필드(status, type, redirectUrl, webhookUrl, assignedCollection, livenessScore, 실패 메타데이터 등)를 업데이트합니다. JSON 본문에 최소 하나의 필드를 제공해야 합니다.

- 테넌트 범위 업데이트
- 본문 필드 >= 1개 필요

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 업데이트할 생체 인증 검증의 24자리 16진수 ObjectId입니다. Example: `674de8df21c72be3cc42b8a7`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `status` | `string` | No | — | 업데이트된 검증 수명 주기 상태입니다. Values: `failed`, `validated`, `sent`, `new`, `expired`. Example: `validated`. |
| `type` | `string` | No | — | 검증 플로우 카테고리. Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `redirectUrl` | `string` | No | — | 업데이트할 리디렉션 대상 URL. Example: `https://example.com/onboarding/done`. |
| `webhookUrl` | `string` | No | — | 업데이트할 웹훅 콜백 URL. Example: `https://example.com/webhooks/biometric`. |
| `url` | `string` | No | — | 저장된 얼굴 이미지의 URL 참조. |
| `requires2FA` | `boolean` | No | — | 2단계 인증 필수 여부 전환. |
| `assignedCollection` | `string` | No | — | 이 생체 인증 레코드에 지정된 컬렉션 ObjectId입니다. |
| `collectionCode` | `string` | No | — | 컬렉션 코드 문자열. |
| `livenessScore` | `number` | No | — | 숫자 형식의 라이브니스 점수. |
| `failedReason` | `string` | No | — | `status`가 `failed`일 때 사람이 읽을 수 있는 실패 설명입니다. |
| `location` | `string` | No | — | 지리적 위치 문자열(선택 사항). |
| `response` | `object` | No | — | 공급자의 원본 응답 페이로드 객체입니다(선택 사항). |

### Example Path Parameters

```json
{
  "id": "674de8df21c72be3cc42b8a7"
}
```

### Example Request Body

```json
{
  "status": "validated",
  "redirectUrl": "https://example.com/onboarding/done",
  "webhookUrl": "https://example.com/webhooks/biometric"
}
```

### Sample Responses

#### 200 OK

업데이트된 생체 인증 레코드.

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "68f18d25aafc7dbd2a0bd416",
    "project": "507f1f77bcf86cd799439011",
    "projectFlow": "507f1f77bcf86cd799439015",
    "status": "validated",
    "type": "onboarding",
    "redirectUrl": "https://example.com/onboarding/done",
    "webhookUrl": "https://example.com/webhooks/biometric",
    "updatedAt": "2026-12-09T14:20:00.000Z"
  }
}
```

#### 409 MissingParameter

본문이 비어 있거나 열거형 값이 유효하지 않습니다.

```json
{
  "code": "MissingParameter",
  "message": "No parameters provided to update"
}
```

#### 404 Not Found

이 클라이언트의 생체 인증 검증을 찾을 수 없습니다.

```json
{
  "code": "NotFound",
  "message": "biometric_validation_not_found"
}
```

일반 텍스트 Markdown 참조

### Endpoint

```
PUT https://api.verifik.co/v2/biometric-validations/{id}
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 경로 매개변수: `id` (필수).
- 본문 매개변수(최소 1개): `status`(`failed` | `validated` | `sent` | `new` | `expired`), `type`, `redirectUrl`, `webhookUrl`, `url`, `requires2FA`, `assignedCollection`, `collectionCode`, `livenessScore`, `failedReason`, `location`, `response`.
