# 얼굴 검색(1:N)

> 컬렉션에서 얼굴 검색(1:N 식별)
> Canonical docs: https://docs.verifik.co/verifik-ko/biometrics/search/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search`

하나 이상의 프로브 얼굴 이미지를 등록된 컬렉션에서 검색하고(1:N), min_score를 초과하는 일치 인물을 유사도 점수 내림차순으로 반환합니다.

- 1:N 중복 제거 및 식별
- 최대 100개의 순위별 일치 결과

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `images` | `string[]` | Yes | — | 동일 인물의 base64 얼굴 이미지 1~3개로 구성된 배열. |
| `min_score` | `number` | Yes | — | 일치 임계값(`0.2`–`1.0`). 필수이며, 생략하면 `409 MissingParameter`를 반환합니다. Example: `0.7`. |
| `search_mode` | `string` | Yes | — | 검색 엔진 모드 (`FAST` 또는 `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | 검색 범위를 제한하는 선택적 컬렉션 UUID `code`. Example: `<collection_uuid_code>`. |
| `max_results` | `number` | No | `10` | 반환할 순위별 일치 결과의 최대 개수(최대 `100`). |

### Example Request Body

```json
{
  "images": [
    "<base64>"
  ],
  "collection_id": "<collection_uuid_code>",
  "min_score": 0.7,
  "search_mode": "FAST",
  "max_results": 10
}
```

### Sample Responses

#### 200 OK

min_score를 초과하는, 일치하는 등록 인물의 순위 배열.

```json
{
  "id": "SRCH1",
  "data": [
    {
      "id": "person_id",
      "name": "John Doe",
      "score": 0.93,
      "thumbnails": [
        {
          "id": "thumb_id",
          "thumbnail": "<base64>"
        }
      ]
    }
  ],
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "\"min_score\" is required",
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

- 재현율을 높이려면 `images`에 동일 인물의 이미지를 1~3개 제공하세요.
- `collections[].code`(36자 UUID)를 `collection_id`로 사용하세요.
- [얼굴 이미지 요구 사항](/verifik-ko/biometrics/face-image-requirements)을 참고하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/face-recognition/search
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `images`, `min_score`(`0.2`–`1.0`), `search_mode`(`FAST` | `ACCURATE`). 선택: `collection_id`, `max_results`.
