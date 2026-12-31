# 얼굴 비교

> 신원 확인을 위한 1:1 얼굴 비교
> Canonical docs: https://docs.verifik.co/verifik-ko/biometrics/compare/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare`

프로브 얼굴 이미지를 하나 이상의 갤러리 얼굴 이미지와 비교하고(예: 셀카와 신분증 사진) 정규화된 유사도 점수를 반환합니다.

- 1:1 얼굴 매칭
- FAST 및 ACCURATE 모드

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string[]` | Yes | — | 하나 이상의 원시 base64 얼굴 이미지 문자열이 포함된 배열. |
| `gallery` | `string[]` | Yes | — | 비교 대상이 되는 원시 base64 얼굴 이미지 문자열 배열. |
| `search_mode` | `string` | Yes | — | 속도 또는 정확도 우선 엔진 모드(`FAST` 또는 `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `compare_min_score` | `number` | No | `0.85` | 비교 점수의 통과 임계값(`0.67`–`0.95`). Example: `0.85`. |

### Example Request Body

```json
{
  "probe": [
    "<base64>"
  ],
  "gallery": [
    "<base64>",
    "<base64>"
  ],
  "search_mode": "ACCURATE",
  "compare_min_score": 0.85
}
```

### Sample Responses

#### 200 OK

인증된 Verifik 응답 구조로 반환되는 1:1 유사도 점수.

```json
{
  "id": "AB12C",
  "data": {
    "score": 0.91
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
  "message": "\"search_mode\" is required",
  "code": "MissingParameter"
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

## 얼굴 매칭 임계값

| 컨텍스트 | 일반 / 허용 값 |
| --- | --- |
| 호스팅 SmartEnroll / 프로젝트 플로우 기본값 | **`0.85`** (`compareMinScore`) |
| 호스팅 SmartEnroll / 프로젝트 플로우 허용 범위 | **`0.65`–`0.95`** |
| 직접 API(`compare_min_score`) | **`0.67`–`0.95`** (생략 시 기본값 `0.85`) |

신분증에 인쇄된 사진과 라이브 셀피를 비교하면 라이브 이미지끼리 비교할 때보다 점수가 낮게 나오는 경우가 많습니다. [얼굴 이미지 요구 사항](/verifik-ko/biometrics/face-image-requirements)을 참고하세요.

## 참고

- `probe`와 `gallery`는 base64 문자열이어야 합니다. 약 100자보다 짧은 이미지는 `412:only_images_in_base64`를 반환합니다.
- 비교 엔드포인트에서는 서버 측 `cropFace`가 지원되지 않습니다.
- SmartEnroll 얼굴 비교 결과를 읽으려면 [`GET /v2/app-registrations/:id?populates[]=compareFaceVerification`](/verifik-ko/resources/app-registrations/retrieve-an-app-registration)을 사용하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/face-recognition/compare
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `probe`(`string[]`), `gallery`(`string[]`), `search_mode`(`FAST` | `ACCURATE`). 선택: `compare_min_score`(`0.67`–`0.95`).
