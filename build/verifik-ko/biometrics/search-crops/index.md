# 얼굴 검색 1:N(크롭)

> 작은 얼굴 크롭에 최적화된 1:N 검색(예: 최대 ~120×120)
> Canonical docs: https://docs.verifik.co/verifik-ko/biometrics/search-crops/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search/crops`

감지 파이프라인이나 저해상도 카메라에서 생성된 타이트한 얼굴 크롭(약 120×120)에 맞춰 조정된 1:N 얼굴 식별입니다. Base64 크롭 또는 HTTPS 이미지 URL을 지원합니다.

- 타이트한 얼굴 크롭에 맞게 조정(~120×120)
- Base64 또는 HTTPS URL 허용

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `images` | `string[]` | Yes | — | 동일 인물의 Base64 얼굴 크롭 및/또는 HTTPS 이미지 URL. |
| `min_score` | `number` | Yes | — | 매칭 임계값(`0.5`–`1.0`). Example: `0.7`. |
| `search_mode` | `string` | Yes | — | 검색 엔진 모드 (`FAST` 또는 `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | 컬렉션 UUID `code`(선택 사항). Example: `<collection_uuid_code>`. |
| `max_results` | `number` | No | `10` | 반환할 최대 결과 수(최대 `100`). |

### Example Request Body

```json
{
  "images": [
    "<base64-small>"
  ],
  "collection_id": "<collection_uuid_code>",
  "min_score": 0.7,
  "search_mode": "FAST",
  "max_results": 10
}
```

### Sample Responses

#### 200 OK

얼굴 크롭과 일치하는 후보 인물의 순위 목록.

```json
{
  "id": "SC01",
  "data": [
    {
      "id": "person_id",
      "name": "John Doe",
      "score": 0.91,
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

## 관련 문서

1. **[얼굴 검색(1:N)](/verifik-ko/biometrics/search)** — 전체 얼굴 이미지를 사용하는 표준 갤러리 검색(`min_score` `0.2`–`1`).
2. **[얼굴 검색 1:N(라이브)](/verifik-ko/biometrics/search-live-face)** — 프로브 이미지의 라이브니스 확인 후 1:N 검색.
3. **[얼굴 검색 1:N(활성 사용자)](/verifik-ko/biometrics/search-active-user)** — 라이브니스 없이 활성 세션 흐름에 사용하는 1:N 검색.
4. **[얼굴 확인(1:1)](/verifik-ko/biometrics/verify-face)** — 크롭 또는 이미지를 이미 등록된 개인 ID와 대조합니다.
5. **[얼굴 감지](/verifik-ko/biometrics/face-validation)** — 검색을 호출하기 전에 이미지에서 얼굴을 감지합니다.
6. **[모든 개인 목록 조회](/verifik-ko/resources/list-all-persons)** — 고객 계정에 등록된 개인과 메타데이터를 확인합니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/face-recognition/search/crops
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `images`, `min_score`(`0.5`–`1.0`), `search_mode`. 선택: `collection_id`, `max_results`.
