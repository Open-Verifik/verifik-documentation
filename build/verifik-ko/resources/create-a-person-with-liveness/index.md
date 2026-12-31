# 라이브니스로 인물 생성

> 라이브니스 검증, 중복 확인을 위한 얼굴 검색, 기존 일치 항목과의 선택적 병합을 거쳐 인물을 등록합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/create-a-person-with-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/persons/search-live-face`

패시브 얼굴 라이브니스 검증, 대상 컬렉션에 대한 1:N 유사도 중복 제거, 인물 생성을 결합한 단일 원자적 호출로 인물을 등록합니다.

- 라이브니스 + 1:N 중복 제거 + 등록
- 중복 방지(409)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 전체 이름입니다(숫자는 서버에서 제거됨). Example: `Jane Doe`. |
| `images` | `string[]` | Yes | — | 원시 base64 얼굴 이미지(`data:` URL 접두사 없음). |
| `gender` | `string` | Yes | — | 성별 코드 (`M` 또는 `F`). Values: `M`, `F`. |
| `date_of_birth` | `string` | Yes | — | 생년월일입니다(`YYYY-MM-DD`). Example: `1990-01-15`. |
| `collection_id` | `string` | Yes | — | 등록하고 중복을 확인할 컬렉션의 고유 `_id`입니다. Example: `65b9592267cc4f096dbe743d`. |
| `liveness_min_score` | `number` | Yes | — | 최소 라이브니스 점수(`0.5`–`1.0`). Example: `0.65`. |
| `min_score` | `number` | Yes | — | 내부 중복 제거 검색에 사용할 최소 얼굴 일치 점수입니다(`0.5`~`1.0`). Example: `0.8`. |
| `search_mode` | `string` | Yes | — | 검색 엔진 모드 (`FAST` 또는 `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `nationality` | `string` | No | — | 국적(선택 사항). Example: `CO`. |

### Example Request Body

```json
{
  "name": "Jane Doe",
  "gender": "F",
  "date_of_birth": "1990-01-15",
  "nationality": "CO",
  "collection_id": "65b9592267cc4f096dbe743d",
  "liveness_min_score": 0.65,
  "min_score": 0.8,
  "search_mode": "FAST",
  "images": [
    "<base64>",
    "<base64>"
  ]
}
```

### Sample Responses

#### 200 OK

라이브니스를 통과했고 중복이 없어 인물이 등록되었습니다.

```json
{
  "id": "PL8A2",
  "data": {
    "_id": "65175da13e81e4fabc12345",
    "name": "Jane Doe",
    "gender": "F",
    "date_of_birth": "1990-01-15T00:00:00.000Z",
    "collections": [
      "65b9592267cc4f096dbe743d"
    ],
    "deleted": false,
    "createdAt": "2024-01-30T20:16:34.841Z",
    "updatedAt": "2024-01-30T20:16:34.841Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 409 Duplicate / Liveness

```json
{
  "message": "409:duplicated_person",
  "code": "ERROR"
}
```

#### 412 Base64 Required

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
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

- 경로는 `POST /v2/face-recognition/persons/search-live-face`입니다(`/persons/liveness`가 아님).
- `collection_id`는 단일 컬렉션의 `_id`입니다(`collections` 배열이 아님).
- `liveness_min_score`와 `min_score`는 `0.5`에서 `1` 사이여야 하며, `search_mode`는 `FAST` 또는 `ACCURATE`여야 합니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/face-recognition/persons/search-live-face
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `name`, `images`, `gender`, `date_of_birth`, `collection_id`, `liveness_min_score`, `min_score`, `search_mode`.
