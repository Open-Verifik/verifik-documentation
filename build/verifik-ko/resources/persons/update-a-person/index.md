# 인물 업데이트

> 얼굴 인식 시스템의 기존 인물 레코드를 업데이트합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/persons/update-a-person/

### Endpoint

**PUT** `https://api.verifik.co/v2/face-recognition/persons/{id}`

MongoDB _id로 등록된 기존 인물을 부분 업데이트합니다. 변경할 필드만 전송하세요. images를 전송하면 등록된 얼굴 세트 전체가 교체됩니다.

- 부분 업데이트 지원
- images[]가 등록된 포즈를 대체

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 인물의 MongoDB `_id`. Example: `person_123456789`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 전체 이름입니다(숫자는 서버에서 제거될 수 있음). Example: `John Doe Updated`. |
| `images` | `string[]` | No | — | 원시 base64 얼굴 이미지 1~3개입니다. 등록된 모든 얼굴을 이 세트로 **교체**합니다(추가하지 않음). |
| `gender` | `string` | No | — | 성별 코드 (`M` 또는 `F`). Values: `M`, `F`. |
| `date_of_birth` | `string` | No | — | ISO 8601 날짜입니다(`YYYY-MM-DD`). Example: `1990-01-15`. |
| `nationality` | `string` | No | — | 국적 또는 국가 코드입니다. Example: `US`. |
| `collections` | `string[]` | No | — | 인물과 연결할 컬렉션 ID입니다. |
| `notes` | `string` | No | — | 자유 형식 메모. Example: `Updated VIP customer`. |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Example Request Body

```json
{
  "name": "John Doe Updated",
  "gender": "M",
  "notes": "Updated VIP customer"
}
```

### Sample Responses

#### 200 OK

업데이트된 인물 객체.

```json
{
  "id": "PU4R2",
  "data": {
    "_id": "person_123456789",
    "name": "John Doe Updated",
    "gender": "M",
    "date_of_birth": {
      "year": 1990,
      "month": 1,
      "day": 15
    },
    "nationality": "US",
    "collections": [
      "collection_123456789"
    ],
    "notes": "Updated VIP customer",
    "status": "active",
    "updatedAt": "2024-01-16T14:20:00.000Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 404 Not Found

```json
{
  "error": "Person not found",
  "message": "PERSON_NOT_FOUND"
}
```

#### 412 Base64 Required

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
}
```

#### 409 MissingParameter

```json
{
  "message": "Validation message or missing field",
  "code": "MissingParameter"
}
```

## 참고

- 부분 업데이트를 지원합니다. 변경하지 않을 필드는 생략하세요.
- `images`를 전송하면 등록된 모든 포즈가 **교체됩니다**. 둘 다 유지하려면 기존 포즈를 새 포즈와 함께 포함하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
PUT https://api.verifik.co/v2/face-recognition/persons/{id}
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 경로 매개변수: `id`(필수). 선택적 본문: `name`, `images`, `gender`, `date_of_birth`, `nationality`, `collections`, `notes`.
