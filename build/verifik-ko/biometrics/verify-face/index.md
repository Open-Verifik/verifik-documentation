# 얼굴 확인(1:1, 등록된 인물 대조)

> 프로브 얼굴 이미지를 ID로 지정한 특정 등록 인물과 대조합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/biometrics/verify-face/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/verify`

하나 이상의 프로브 얼굴 이미지가 MongoDB _id로 지정한 특정 등록 인물과 일치하는지 확인하고, min_score를 충족하면 등록된 프로필과 유사도 점수를 반환합니다.

- 등록된 인물 ID와 1:1 대조
- 컬렉션 범위 지정(선택 사항)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 확인 대상인 등록 인물의 MongoDB `_id`. Example: `68defec6a9a7b4933d5652f3`. |
| `images` | `string[]` | Yes | — | 대상자의 원시 base64 얼굴 이미지. |
| `min_score` | `number` | Yes | — | 매칭 임계값(`0.5`–`1.0`). Example: `0.75`. |
| `search_mode` | `string` | Yes | — | 엔진 모드(`FAST` 또는 `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | 개인이 여러 컬렉션에 속한 경우의 선택적 컬렉션 범위. |

### Example Request Body

```json
{
  "id": "68defec6a9a7b4933d5652f3",
  "images": [
    "<base64>",
    "<base64>"
  ],
  "min_score": 0.75,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

확인된 등록 인물의 프로필과 유사도 점수.

```json
{
  "id": "9DVKW",
  "data": {
    "match": {
      "id": "68defec6a9a7b4933d5652f3",
      "name": "Jane Doe",
      "score": 0.9132,
      "gender": "F",
      "date_of_birth": "1990-01-15",
      "thumbnails": [
        {
          "id": "thumb-uuid",
          "thumbnail": "<base64>"
        }
      ],
      "collections": []
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 9, 2026 12:12 AM"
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

- [얼굴 검색(1:N)](/verifik-ko/biometrics/search)과 달리, 대조할 등록 인물의 `id`를 이미 알고 있을 때 사용하세요.
- 등록된 `id` 없이 임의의 두 이미지 세트를 비교하려면 [얼굴 비교](/verifik-ko/biometrics/compare)를 사용하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/face-recognition/verify
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `id`, `images`, `min_score`(`0.5`–`1.0`), `search_mode`. 선택: `collection_id`.
