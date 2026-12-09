# 이메일 OTP

> 이메일 일회용 코드를 POST합니다. 실제 경로는 POST /v2/communication/email입니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/communication/email-otp/

### Endpoint

**POST** `https://api.verifik.co/v2/communication/email`

성공한 발송은 상태 sent인 이메일 검증을 반환합니다. 프로젝트가 이미 쓰는 이메일 검증 엔드포인트로 코드를 확인합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | 이메일 OTP를 소유한 프로젝트 id. Example: `project_id`. |
| `validationMethod` | `string` | Yes | — | manual 또는 verificationCode. |
| `email` | `string` | Yes | — | 코드를 받는 메일함. 잘못된 주소는 409입니다. Example: `person@example.com`. |
| `type` | `string` | Yes | — | validation, login, onboarding, oneTimeLink. |

### Example Request Body

```json
{
  "project": "project_id",
  "validationMethod": "verificationCode",
  "email": "person@example.com",
  "type": "validation"
}
```

### Sample Responses

#### 200 (레코드 있음)

```json
{
  "data": {
    "email": "person@example.com",
    "status": "sent",
    "type": "validation",
    "validationMethod": "verificationCode"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (파라미터 누락)

```json
{
  "code": "MissingParameter",
  "message": "\"project\" is required"
}
```

#### 404 (없음)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (인증 실패)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (원천 사용 불가)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

**이메일 OTP**는 일회용 코드를 보냅니다. 실제 메서드는 GET이 아니라 **POST** `https://api.verifik.co/v2/communication/email`입니다. 본문에는 `project`, `validationMethod`(`manual` 또는 `verificationCode`), `email`, `type`(`validation`, `login`, `onboarding`, `oneTimeLink`)이 필요합니다. 선택 필드는 `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`, `ipAddress`, `language`입니다.

## 응답에 포함되는 값

- `email`과 `status`
- `type`과 `validationMethod`

## 사용 사례

- 메일함으로 로그인 코드를 보냅니다.
- 이메일로 이어지는 온보딩을 시작합니다.
- 전달 상태 웹훅을 붙입니다.

---

## API 레퍼런스

### 참고

- 이 경로는 GET이 아니라 POST입니다.
- `project`, `validationMethod`, `email`, `type`은 필수입니다.
- 이메일이 아닌 주소는 409입니다.
- `Authorization` 헤더에 Bearer JWT를 보냅니다.
- JSON 예시는 필드 모양입니다. 실제 호출은 보낸 값의 레코드를 반환합니다.
- 캐시 우회 플래그는 보내지 않습니다. 이 페이지는 클라이언트 파라미터만 설명합니다.

---

## 샌드박스

| 시나리오 | 파라미터 | 결과 |
| :--- | :--- | :--- |
| 원천에 기록 있음 | the example body | 코드가 보내지면 200. |
| 필수 값 누락 | Omit `project` | 409 MissingParameter. |
| 알 수 없는 값 | `email: "not-an-email"` | 이메일 형식이 틀리면 409. |

401 when the bearer token is missing or rejected.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/communication/email
```

- Body params: `project`, `validationMethod`, `email`, `type`
