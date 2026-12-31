# 얼굴 검색 1:N(활성 사용자)

> 활성 세션을 위한, 라이브니스 없는 1:N 검색 방식
> Canonical docs: https://docs.verifik.co/verifik-ko/biometrics/search-active-user/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search-active-user`

라이브니스 없이 단일 프로브 이미지로 수행하는 빠른 1:N 얼굴 식별입니다. 신뢰할 수 있는 활성 사용자 세션과 반복 인증 흐름을 위해 설계되었습니다.

- 활성 세션 고속 1:N 검색
- 라이브니스 처리 부담 없음

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | base64 얼굴 이미지 문자열. Example: `<base64>`. |
| `os` | `string` | Yes | — | 캡처 출처(`ANDROID`, `IOS` 또는 `DESKTOP`). Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `min_score` | `number` | Yes | — | 매칭 임계값(`0.5`–`1.0`). Example: `0.7`. |
| `search_mode` | `string` | Yes | — | 검색 엔진 모드 (`FAST` 또는 `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | 검색 범위를 제한하는 선택적 컬렉션 UUID `code`. Example: `<collection_uuid_code>`. |

### Example Request Body

```json
{
  "image": "<base64>",
  "collection_id": "<collection_uuid_code>",
  "os": "DESKTOP",
  "min_score": 0.7,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

min_score를 초과하는 활성 사용자 매칭 결과(순위순).

```json
{
  "id": "SAU01",
  "data": [
    {
      "id": "person_id",
      "score": 0.93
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
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

## 참고

- 라이브니스 검사를 수행하지 않습니다. 캡처 환경을 이미 신뢰할 수 있을 때 사용하세요.
- [얼굴 이미지 요구 사항](/verifik-ko/biometrics/face-image-requirements)을 참고하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/face-recognition/search-active-user
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `image`, `os`, `min_score`, `search_mode`. 선택: `collection_id`.
