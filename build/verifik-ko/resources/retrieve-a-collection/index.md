# 컬렉션 조회

> 생성된 컬렉션을 해당 _id로 조회합니다. code 매개변수와 혼동하지 마세요.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/retrieve-a-collection/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/collections/{id}`

고유한 MongoDB _id로 얼굴 인식 컬렉션 하나를 조회합니다(UUID인 code 매개변수가 아님).

- 무료 읽기 호출(0 크레딧)
- _id 사용(UUID 코드 아님)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 컬렉션의 고유 식별자입니다(응답의 `_id`이며 `code`가 아님). Example: `65b9592267cc4f096dbe743d`. |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Sample Responses

#### 200 OK

data에 담긴 단일 컬렉션 객체입니다.

```json
{
  "data": {
    "_id": "65b9592267cc4f096dbe743d",
    "deleted": false,
    "name": "Ejemplo Ene 30",
    "project": "65b955fe0577440932c77481",
    "description": "default collection for project 65b955fe0577440932c77481",
    "client": "6158e492dd0767a2b8b3f829",
    "code": "d96db430-27d2-4f43-bcff-c4b239ac6d2e",
    "updatedAt": "2024-01-30T20:16:34.841Z",
    "createdAt": "2024-01-30T20:16:34.841Z",
    "__v": 0
  }
}
```

#### 401 / 403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404 Not Found

```json
{
  "message": "invalid_collection",
  "code": "ERROR"
}
```

## 참고

- **`id`와 `code`의 차이**: 이 경로는 `code` 필드가 아니라 컬렉션 문서의 `_id`를 사용합니다.
- **단일 객체**: 응답은 컬렉션 하나를 `data`에 담아 반환합니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/face-recognition/collections/{id}
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 경로 매개변수: `id`(필수 `_id`).
