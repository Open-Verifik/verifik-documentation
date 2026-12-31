# 인물 삭제

> 얼굴 인식 시스템에서 인물 레코드를 삭제합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/persons/delete-a-person/

### Endpoint

**DELETE** `https://api.verifik.co/v2/face-recognition/persons/{id}`

얼굴 인식 인덱스에서 인물과 등록된 얼굴 인코딩을 영구 삭제하거나, 선택적 쿼리 매개변수 collection을 전달하여 하나의 컬렉션에서만 분리합니다.

- 생체 정보 영구 제거
- MCP: face_recognition_persons_delete

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 인물의 MongoDB `_id`. Example: `person_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `collection` | `string` | No | — | 다른 컬렉션이 남아 있을 때 전체 레코드를 삭제하지 않고 해당 컬렉션에서만 인물을 분리하기 위한 컬렉션 ID입니다(선택 사항). |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Sample Responses

#### 200 OK

삭제된 인물 확인 정보.

```json
{
  "id": "PD5M1",
  "data": {
    "_id": "person_123456789"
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

- **영구 삭제**: 인물 전체를 제거하면 얼굴 인코딩과 관련 등록 데이터가 영구 삭제됩니다.
- **`collection` 쿼리**: 한 컬렉션의 소속만 해제하면 될 때 사용하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
DELETE https://api.verifik.co/v2/face-recognition/persons/{id}
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 경로 매개변수: `id`(필수). 선택적 쿼리: `collection`.
