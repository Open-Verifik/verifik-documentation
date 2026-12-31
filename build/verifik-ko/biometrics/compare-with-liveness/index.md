# 라이브니스 포함 비교(순차)

> 임계값을 적용한 1:1 비교 및 라이브니스 감지
> Canonical docs: https://docs.verifik.co/verifik-ko/biometrics/compare-with-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare-with-liveness`

먼저 1:1 얼굴 비교를 실행하고, compare_min_score를 충족하거나 생략한 경우 이어서 프로브 이미지에 패시브 라이브니스 감지를 실행합니다. 갤러리는 HTTPS URL을 지원합니다.

- 순차 비교 → 라이브니스
- 갤러리는 Base64 또는 HTTPS URL을 허용합니다

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string` | Yes | — | 실시간 캡처의 base64 이미지 문자열. Example: `<base64>`. |
| `gallery` | `string[]` | Yes | — | base64 이미지 문자열 또는 `https` URL의 배열(내부에서 가져와 변환됨). |
| `search_mode` | `string` | Yes | — | 비교 엔진 모드(`FAST` 또는 `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `liveness_min_score` | `number` | No | `0.6` | 패시브 라이브니스 임계값. Example: `0.6`. |
| `compare_min_score` | `number` | No | — | 선택적 비교 임계값(`0.67`–`0.95`). 호스팅형 SmartEnroll의 기본값은 `0.85`입니다. |

### Example Request Body

```json
{
  "probe": "<base64>",
  "gallery": [
    "<base64>"
  ],
  "search_mode": "FAST",
  "liveness_min_score": 0.6,
  "compare_min_score": 0.8
}
```

### Sample Responses

#### 200 OK

비교 및 라이브니스 통합 결과.

```json
{
  "id": "CWL01",
  "data": {
    "comparison": {
      "score": 0.88
    },
    "liveness": {
      "liveness_score": 0.91,
      "min_score": 0.6,
      "passed": true
    }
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

## 참고

- 비교가 먼저 실행되고, `compare_min_score`를 충족하거나 생략한 경우 `probe`에 라이브니스가 실행됩니다.
- `gallery`는 `https` URL을 지원하며, 내부에서 다운로드하여 변환합니다.
- 캡처 지침은 [얼굴 이미지 요구 사항](/verifik-ko/biometrics/face-image-requirements)을 참고하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/face-recognition/compare-with-liveness
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `probe`, `gallery`, `search_mode`. 선택: `liveness_min_score`(기본값 `0.6`), `compare_min_score`(`0.67`–`0.95`).
