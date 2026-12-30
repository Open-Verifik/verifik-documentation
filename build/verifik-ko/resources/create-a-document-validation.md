# 문서 검증 생성

> POST /v2/document-validations를 통해 새로운 독립형 문서 검증 레코드를 생성합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/create-a-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations`

documentType, documentNumber, 문서 이미지 URL과 선택적 웹훅/리디렉션 메타데이터로 인증된 클라이언트 아래에 새 문서 검증 레코드를 직접 생성합니다. 호스팅된 SmartEnroll 온보딩 세션은 POST /v2/document-validations/app-registration을 참조하세요.

- 서버 간 직접 생성
- 웹훅 및 리디렉션 지원

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 문서 유형 코드입니다(예: `CC`, `DNI`, `INE`, `PA`). |
| `documentNumber` | `string` | No | — | 검증 레코드와 연결된 문서 번호입니다. Example: `1234567890`. |
| `type` | `string` | No | `validation` | 검증 워크플로 유형입니다. Values: `validation`, `login`, `signup`, `ocr`, `demo`. Example: `validation`. |
| `url` | `string` | No | — | 문서 이미지의 HTTPS URL입니다(선택 사항). Example: `https://storage.verifik.co/docs/front.jpg`. |
| `redirectUrl` | `string` | No | — | 검증 완료 후 리디렉션 URL(선택 사항). Example: `https://example.com/kyc/complete`. |
| `webhookUrl` | `string` | No | — | 웹훅 콜백 URL(선택 사항). Example: `https://example.com/webhooks/verifik`. |
| `requires2FA` | `boolean` | No | `false` | 2단계 인증 필요 여부입니다. |

### Example Request Body

```json
{
  "documentType": "CC",
  "documentNumber": "1234567890",
  "type": "validation",
  "redirectUrl": "https://example.com/kyc/complete",
  "webhookUrl": "https://example.com/webhooks/verifik",
  "requires2FA": false
}
```

### Sample Responses

#### 200 OK

새로 생성된 문서 검증 레코드입니다.

```json
{
  "data": {
    "_id": "67a2b3c4d5e6f7a8b9c0d1e2",
    "client": "68f18d25aafc7dbd2a0bd416",
    "documentType": "CC",
    "documentNumber": "1234567890",
    "type": "validation",
    "status": "ASSESSING",
    "requires2FA": false,
    "redirectUrl": "https://example.com/kyc/complete",
    "webhookUrl": "https://example.com/webhooks/verifik",
    "createdAt": "2026-12-09T14:00:00.000Z",
    "updatedAt": "2026-12-09T14:00:00.000Z"
  }
}
```

#### 401 Unauthorized

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 409 MissingParameter

```json
{
  "code": "MissingParameter",
  "message": "Missing required fields"
}
```

## 관련 엔드포인트

- For SmartEnroll App Registration document scanning (front/back Base64 OCR + Colombian barcode cross-check), use [Create an App Registration Document Validation](/verifik-ko/resources/app-registrations/create-an-app-registration-document-validation).
- 기존 검증에 대해 정부 공식 이름 검증을 실행하려면 [이름 검증 생성](/verifik-ko/resources/create-a-name-validation)을 사용하세요.

일반 텍스트 Markdown 참조

### Endpoint

```
POST https://api.verifik.co/v2/document-validations
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 본문 매개변수: `documentType`, `documentNumber`, `type`(`validation` | `login` | `signup` | `ocr` | `demo`), `url`, `redirectUrl`, `webhookUrl`, `requires2FA`.
