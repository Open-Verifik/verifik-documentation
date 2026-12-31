# 컬렉션 업데이트

> 고유 ID로 기존 얼굴 인식 컬렉션을 업데이트합니다. 이름, 설명, 프로젝트를 변경할 수 있으며, 선택적으로 컬렉션에 속하는 인물을 동기화할 수 있습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/update-a-collection/

### Endpoint

**PUT** `https://api.verifik.co/v2/face-recognition/collections/{id}`

소유한 얼굴 인식 컬렉션을 고유 _id로 업데이트합니다. 이름 변경, 설명 또는 프로젝트 연결 업데이트, 선택적 people 배열을 통한 컬렉션 구성원 조정을 지원합니다.

- 얼굴 엔진과 동기화
- 인물 데이터 조정(선택 사항)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 업데이트할 컬렉션의 고유 식별자입니다(응답의 `_id`). Example: `65b9592267cc4f096dbe743d`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 컬렉션의 표시 이름입니다(모든 업데이트 요청에 필수). Example: `Updated name`. |
| `description` | `string` | No | — | 설명(선택 사항). Example: `Updated description`. |
| `project` | `string` | No | — | 컬렉션과 연결할 프로젝트 ObjectId입니다(선택 사항). |
| `people` | `object[]` | No | — | `_id` 또는 `id`가 있는 인물 객체 목록입니다(선택 사항). 전송하면 컬렉션 구성원이 이에 맞게 조정됩니다. |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Example Request Body

```json
{
  "name": "Updated name",
  "description": "업데이트된 설명"
}
```

### Sample Responses

#### 200 OK

업데이트된 컬렉션 객체.

```json
{
  "data": {
    "__v": 0,
    "_id": "65b9592267cc4f096dbe743d",
    "code": "d96db430-27d2-4f43-bcff-c4b239ac6d2e",
    "name": "Updated name",
    "client": "6158e492dd0767a2b8b3f829",
    "deleted": false,
    "createdAt": "2024-01-30T20:16:34.841Z",
    "updatedAt": "2024-01-30T21:00:00.000Z",
    "description": "Updated description"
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

#### 409 MissingParameter

```json
{
  "message": "Validation message from server",
  "code": "MissingParameter"
}
```

## 참고

- **`name`**: 모든 업데이트 요청 본문에 필수입니다.
- **`people`**: 제공하면 API가 나열된 인물 ID에 맞춰 컬렉션 구성원을 조정합니다.
- **얼굴 인식 동기화**: 이름이나 설명이 변경되면 서버는 컬렉션 메타데이터를 Verifik의 얼굴 인식 서비스와도 동기화합니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
PUT https://api.verifik.co/v2/face-recognition/collections/{id}
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 경로 매개변수: `id`(필수). 본문: `name`(필수), `description`, `project`, `people`.
