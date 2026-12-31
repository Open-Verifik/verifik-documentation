# 인물 조회

> 고유 식별자로 특정 인물 레코드를 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/retrieve-a-person/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons/{id}`

MongoDB _id로 등록된 단일 인물 레코드를 조회합니다. 컬렉션, 메모, 상태, 등록 메타데이터가 포함됩니다.

- 무료 읽기 호출(0 크레딧)
- 테넌트 범위

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 인물의 MongoDB `_id`. Example: `person_123456789`. |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Sample Responses

#### 200 OK

등록된 인물 객체.

```json
{
  "id": "PR2K9",
  "data": {
    "_id": "person_123456789",
    "name": "John Doe",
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
    "notes": "VIP customer",
    "client": "client_123456789",
    "status": "active",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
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

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

## 참고

- `{id}`는 생성, 조회, 목록 엔드포인트에서 반환된 인물의 `_id`입니다.
- 모든 필드는 [Person 객체](/verifik-ko/resources/the-person-object)를 참조하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/face-recognition/persons/{id}
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 경로 매개변수: `id` (필수).
