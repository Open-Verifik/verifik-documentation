# 얼굴 검색 1:N(라이브)

> 프로브 이미지에 라이브니스를 적용한 1:N 검색
> Canonical docs: https://docs.verifik.co/verifik-ko/biometrics/search-live-face/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search-live-face`

단일 프로브 캡처에 패시브 얼굴 라이브니스 확인을 실행하고, liveness_min_score를 충족하면 등록된 컬렉션 전체에서 1:N 유사도 검색을 수행합니다.

- 라이브니스 + 1:N 검색
- iBeta 레벨 2 PAD

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | 단일 base64 얼굴 이미지 문자열. Example: `<base64>`. |
| `os` | `string` | Yes | — | 캡처 출처(`ANDROID`, `IOS` 또는 `DESKTOP`). Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `liveness_min_score` | `number` | Yes | — | 패시브 라이브니스 임계값(`0.5`–`1.0`). Example: `0.6`. |
| `min_score` | `number` | Yes | — | 얼굴 매칭 임계값(`0.5`–`1.0`). Example: `0.7`. |
| `search_mode` | `string` | Yes | — | 검색 엔진 모드 (`FAST` 또는 `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | 검색 범위를 제한하는 선택적 컬렉션 UUID `code`. Example: `<collection_uuid_code>`. |

### Example Request Body

```json
{
  "image": "<base64>",
  "collection_id": "<collection_uuid_code>",
  "os": "DESKTOP",
  "liveness_min_score": 0.6,
  "min_score": 0.7,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

라이브니스 점수 및 일치하는 인물의 순위 목록.

```json
{
  "id": "SLF01",
  "data": {
    "persons": [
      {
        "id": "person_id",
        "score": 0.97
      }
    ],
    "liveness_score": 0.92
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

## 이미지 요구 사항

더 엄격한 라이브니스 촬영 규칙이 적용됩니다(얼굴 영역 `>= 224x224`, 테두리 여백 `>= 25px`, 동공 간 거리 `>= 80px`, 피치/요 `<= ±30°`). [얼굴 이미지 요구 사항](/verifik-ko/biometrics/face-image-requirements)을 참고하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/face-recognition/search-live-face
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `image`, `os`, `liveness_min_score`, `min_score`, `search_mode`. 선택: `collection_id`.
