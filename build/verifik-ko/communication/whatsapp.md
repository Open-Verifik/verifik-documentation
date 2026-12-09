# WhatsApp 메시지

> WhatsApp 일회용 코드를 POST합니다. 선택 whatsappTemplate은 authentication 또는 flow2입니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/communication/whatsapp/

### Endpoint

**POST** `https://api.verifik.co/v2/communication/whatsapp`

성공한 발송은 phoneGateway whatsapp과 상태 sent를 반환합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `phone` | `string` | Yes | — | 국내 번호만. Example: `3001234567`. |
| `countryCode` | `string` | Yes | — | +로 시작하는 국가 번호. Example: `+57`. |
| `whatsappTemplate` | `string` | No | — | 선택. authentication(기본) 또는 flow2. |
| `language` | `string` | No | — | 선택. flow2이면 flow2_es 또는 flow2_en을 고릅니다. |

### Example Request Body

```json
{
  "phone": "3001234567",
  "countryCode": "+57",
  "whatsappTemplate": "authentication"
}
```

### Sample Responses

#### 200 (레코드 있음)

```json
{
  "data": {
    "phone": "3001234567",
    "countryCode": "+57",
    "phoneGateway": "whatsapp",
    "status": "sent"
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
  "message": "\"phone\" is required"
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

**WhatsApp 메시지**는 GET이 아니라 **POST** `https://api.verifik.co/v2/communication/whatsapp`입니다. 본문에는 `phone`과 `countryCode`가 필요합니다. 경로가 `phoneGateway`를 `whatsapp`으로 고정합니다. 선택 `whatsappTemplate`은 `authentication`(기본) 또는 `flow2`입니다. `flow2`이면 `language`가 `flow2_es` 또는 `flow2_en`을 고르고, 선택 `title`(1–15자)이 브랜드 구역입니다.

## 응답에 포함되는 값

- `phone`과 `countryCode`
- `whatsapp`으로 고정된 `phoneGateway`
- `status`

## 사용 사례

- WhatsApp으로 로그인 코드를 보냅니다.
- 브랜드 템플릿이 필요하면 flow2를 고릅니다.
- 기본 템플릿은 authentication입니다.

---

## API 레퍼런스

### 참고

- 이 경로는 GET이 아니라 POST입니다.
- `whatsappTemplate`은 선택입니다. `authentication` 또는 `flow2`.
- 경로가 `phoneGateway`를 `whatsapp`으로 고정합니다.
- `Authorization` 헤더에 Bearer JWT를 보냅니다.
- JSON 예시는 필드 모양입니다. 실제 호출은 보낸 값의 레코드를 반환합니다.
- 캐시 우회 플래그는 보내지 않습니다. 이 페이지는 클라이언트 파라미터만 설명합니다.

---

## 샌드박스

| 시나리오 | 파라미터 | 결과 |
| :--- | :--- | :--- |
| 원천에 기록 있음 | `phone: "3001234567"`, `countryCode: "+57"` | WhatsApp OTP가 보내지면 200. |
| 필수 값 누락 | Omit `countryCode` | 409 MissingParameter. |
| 알 수 없는 값 | `whatsappTemplate: "flow2"`, `language: "es"` | language가 es이면 flow2 템플릿으로 200. |

401 when the bearer token is missing or rejected.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/communication/whatsapp
```

- Body params: `phone`, `countryCode`, `whatsappTemplate`, `language`
