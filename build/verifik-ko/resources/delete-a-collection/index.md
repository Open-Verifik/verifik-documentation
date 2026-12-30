# 컬렉션 삭제

> 고유 ID로 얼굴 인식 컬렉션을 영구 삭제합니다. 컬렉션 레코드를 제거하고 관련 프로젝트 및 인물과의 연결을 해제합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/delete-a-collection/

### Endpoint

**DELETE** `https://api.verifik.co/v2/face-recognition/collections/{id}`

클라이언트가 소유한 얼굴 인식 컬렉션을 고유 _id로 영구 삭제합니다. 컬렉션 문서를 완전히 삭제하고 관련 프로젝트 및 인물과의 연결을 깔끔하게 해제합니다.

- 영구 완전 삭제
- 프로젝트 및 인물 연결 해제

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 삭제할 컬렉션의 고유 식별자입니다(응답의 `_id`). Example: `65b9592267cc4f096dbe743d`. |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Sample Responses

#### 200 OK

삭제된 컬렉션 문서의 스냅샷입니다.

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

- **되돌릴 수 없음**: 삭제하면 컬렉션 레코드가 제거되고 프로젝트 및 인물과의 연결이 해제됩니다.
- **본문 없음**: 경로의 `id`만 필요합니다. JSON 본문을 전송하지 마세요.
- **응답**: `data`에는 감사 또는 UI 확인용으로 삭제된 컬렉션 객체의 스냅샷이 포함됩니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
DELETE https://api.verifik.co/v2/face-recognition/collections/{id}
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 경로 매개변수: `id` (필수).
