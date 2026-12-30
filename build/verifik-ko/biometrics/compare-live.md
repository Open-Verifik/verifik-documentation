# 얼굴 비교(라이브)

> 실시간 프로브 및 라이브니스 임계값을 사용한 1:1 비교
> Canonical docs: https://docs.verifik.co/verifik-ko/biometrics/compare-live/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare-live`

단일 실시간 프로브 이미지를 참조 얼굴 이미지 갤러리와 비교하면서, 프로브에 설정 가능한 패시브 라이브니스 임계값을 적용합니다.

- 1:1 비교 + 라이브니스 결합
- iBeta 레벨 2 PAD

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string` | Yes | — | 실시간 캡처의 단일 base64 이미지 문자열. Example: `<base64>`. |
| `gallery` | `string[]` | Yes | — | 비교 대상 base64 이미지 문자열 배열. |
| `os` | `string` | Yes | — | 캡처 출처(`DESKTOP`, `IOS`, `ANDROID`). Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `search_mode` | `string` | Yes | — | 비교 엔진 모드(`FAST` 또는 `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `liveness_min_score` | `number` | Yes | — | 필수 패시브 라이브니스 임계값(`0.52`–`1.0`). Example: `0.65`. |
| `compare_min_score` | `number` | No | — | 비교 통과 임계값(선택 사항, `0.67`–`0.95`). Example: `0.8`. |

### Example Request Body

```json
{
  "probe": "<base64>",
  "gallery": [
    "<base64>"
  ],
  "os": "DESKTOP",
  "search_mode": "ACCURATE",
  "liveness_min_score": 0.65,
  "compare_min_score": 0.8
}
```

### Sample Responses

#### 200 OK

패시브 라이브니스 평가와 함께 제공되는 1:1 비교 점수.

```json
{
  "id": "XYZ12",
  "data": {
    "score": 0.89,
    "liveness": {
      "liveness_score": 0.92,
      "min_score": 0.65,
      "passed": true
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 409 Validation Error

```json
{
  "message": "\"liveness_min_score\" must be greater than or equal to 0.52",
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

## 이미지 요구 사항

실시간 `probe` 프레임에는 더 엄격한 라이브니스 캡처 규칙이 적용됩니다(얼굴 영역 `>= 224x224`, 테두리 여백 `>= 25px`, 동공 간 거리 `>= 80px`, 상하/좌우 각도 `<= ±30°`). [얼굴 이미지 요구 사항](/verifik-ko/biometrics/face-image-requirements)을 참고하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/face-recognition/compare-live
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `probe`(string), `gallery`(`string[]`), `os`, `search_mode`, `liveness_min_score`(`0.52`–`1.0`). 선택: `compare_min_score`(`0.67`–`0.95`).
