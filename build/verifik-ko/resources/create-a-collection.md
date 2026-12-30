# 컬렉션 생성

> Verifik의 라이브니스 감지 서비스로 생성된 얼굴을 저장할 새 컬렉션을 생성합니다. 대부분의 생체 인증 서비스에는 컬렉션이 필요합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/create-a-collection/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/collections`

1:N 생체 검색, 중복 제거, 라이브니스 검증 워크플로에 사용할 등록 인물을 정리하는 새 얼굴 인식 컬렉션을 생성합니다.

- 얼굴 인식 네임스페이스
- 클라이언트 범위

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 컬렉션의 표시 이름입니다. Example: `Test Example`. |
| `description` | `string` | No | — | 사람이 읽을 수 있는 설명(선택 사항). Example: `Example on how to create a collection`. |

### Example Request Body

```json
{
  "name": "Test Example",
  "description": "컬렉션 생성 방법 예시"
}
```

### Sample Responses

#### 200 OK

새로 생성된 얼굴 인식 컬렉션.

```json
{
  "data": {
    "__v": 0,
    "_id": "65175da13e81e4fabc12345",
    "code": "dac2c81b-96a6-4f19-ab54-d1a72d55b64b",
    "name": "Test Example",
    "client": "65175da13e81e4fabc12345",
    "deleted": false,
    "createdAt": "2023-09-29T23:28:33.894Z",
    "updatedAt": "2023-09-29T23:28:33.894Z",
    "description": "Example on how to create a collection"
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

#### 409 MissingParameter

```json
{
  "message": "Validation message from server",
  "code": "MissingParameter"
}
```

#### 400 Bad Request

```json
{
  "error": "Invalid request"
}
```

## 참고

- **인증**: 유효한 Bearer 토큰을 전송하세요. 새 컬렉션은 해당 클라이언트와 연결됩니다.
- **이름**: `name`은 필수입니다. `description`은 선택 사항이지만 정리를 위해 권장합니다.
- **오류**: `409` / `MissingParameter`는 일반적으로 API 검증 기준에서 본문 필드가 없거나 유효하지 않음을 나타냅니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/face-recognition/collections
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Body: `name` (required), `description` (optional).
