# 인물 생성

> 얼굴 인식 시스템에 새 인물을 생성합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/create-a-person/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/persons`

원시 base64 얼굴 포즈 1~3개, 메타데이터, 선택적 컬렉션 소속으로 Verifik의 얼굴 인식 인덱스에 새 인물을 등록합니다.

- 얼굴 포즈 1~3개 지원
- 412 Returns Existing Match

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 인물의 전체 이름입니다. Example: `John Doe`. |
| `images` | `string[]` | Yes | — | 원시 base64 얼굴 이미지 1~3개(`data:` URL 접두사 없음). 여러 포즈를 제공하면 매칭 정확도가 높아집니다. |
| `gender` | `string` | No | — | 성별 코드 (`M` 또는 `F`). Values: `M`, `F`. |
| `date_of_birth` | `string` | No | — | ISO 8601 날짜입니다(`YYYY-MM-DD`). Example: `1990-01-15`. |
| `nationality` | `string` | No | — | 국적 또는 ISO 국가 코드입니다. Example: `US`. |
| `collections` | `string[]` | No | — | 이 인물을 등록할 컬렉션의 `_id` 또는 `code` 식별자입니다. |
| `notes` | `string` | No | — | 자유 형식 메모(선택 사항). Example: `VIP customer`. |

### Example Request Body

```json
{
  "name": "John Doe",
  "images": [
    "<base64>",
    "<base64>"
  ],
  "gender": "M",
  "date_of_birth": "1990-01-15",
  "nationality": "US",
  "collections": [
    "<collection_id_or_code>"
  ],
  "notes": "VIP customer"
}
```

### Sample Responses

#### 200 OK

Verifik 인증 봉투에 담긴 등록된 인물 객체입니다.

```json
{
  "id": "PR9K1",
  "data": {
    "_id": "693c646dfd68b59e4e8d1d58",
    "name": "John Doe",
    "gender": "M",
    "date_of_birth": "1990-01-15",
    "nationality": "US",
    "thumbnails": [],
    "collections": [
      "6612a020a55c329bfb3f62e6"
    ],
    "notes": "VIP customer",
    "client": "6158e492dd0767a2b8b3f829",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 412 Already Enrolled

이름 + date_of_birth가 이미 컬렉션에 등록되어 있으며, 기존 인물과 썸네일을 반환합니다.

```json
{
  "message": "person_already_set",
  "code": "PreconditionFailed",
  "data": {
    "_id": "693c646dfd68b59e4e8d1d58",
    "name": "Maria Perez",
    "date_of_birth": "1994-02-07",
    "gender": "F",
    "collections": [
      {
        "_id": "6612a020a55c329bfb3f62e6",
        "code": "ed27d231-b437-42c5-94c5-a2130c447d1e",
        "name": "CholloApp"
      }
    ],
    "thumbnails": [
      {
        "id": "thumb-1",
        "thumbnail": "<base64>"
      }
    ]
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "Validation message or missing field",
  "code": "MissingParameter"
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

- `images`는 원시 base64 문자열이어야 합니다. 페이로드가 매우 짧으면 `412:only_images_in_base64`가 반환될 수 있습니다.
- `412 person_already_set`인 경우 `data`가 기존 인물과 `thumbnails`를 반환하므로 바로 업데이트하거나 1:1 검증할 수 있습니다(또는 [이름으로 인물 조회](/verifik-ko/resources/lookup-a-person) 사용).
- 전체 객체 스키마는 [Person 객체](/verifik-ko/resources/the-person-object)를 참조하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/face-recognition/persons
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `name`, `images`(원시 base64 문자열 1~3개). 선택 사항: `gender`, `date_of_birth`, `nationality`, `collections`, `notes`.
