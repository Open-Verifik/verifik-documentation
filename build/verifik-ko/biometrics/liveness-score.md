# 라이브니스 점수

> 단일 얼굴 이미지의 라이브니스 점수(안정적인 공개 API)
> Canonical docs: https://docs.verifik.co/verifik-ko/biometrics/liveness-score/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/liveness-score`

iBeta Level 2 인증을 받은 Verifik 생체 인식 기술을 사용하여 단일 이미지의 패시브 프레젠테이션 공격 탐지(PAD) 라이브니스 점수와 통과/실패 결과를 반환합니다.

- iBeta 레벨 2 인증
- ISO 30107 레벨 1 및 2 PAD
- /liveness와 동일한 AppFeature 과금

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `os` | `string` | Yes | — | 캡처 출처(`DESKTOP`, `IOS`, `ANDROID`). Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `image` | `string` | Yes | — | Base64 이미지 데이터(data URI 또는 원시 base64) 또는 `https` URL(내부에서 다운로드하여 변환). Example: `<base64 or https url>`. |
| `collection_id` | `string` | No | — | 라이브니스 시도와 연결할 선택적 컬렉션. |
| `liveness_min_score` | `number` | No | `0.6` | 통과/실패 임계값(`liveness_score > min_score`). Example: `0.6`. |

### Example Request Body

```json
{
  "os": "DESKTOP",
  "image": "<base64 or https url>",
  "liveness_min_score": 0.6
}
```

### Sample Responses

#### 200 OK

패시브 얼굴 라이브니스 점수 및 통과/실패 판정.

```json
{
  "id": "JQ4RM",
  "data": {
    "passed": true,
    "min_score": 0.6,
    "liveness_score": 0.98
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 409 MissingParameter

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

## vs `/liveness`

| | `POST .../liveness` | `POST .../liveness-score` |
| --- | --- | --- |
| 용도 | 표준 라이브니스 감지 | 점수 중심의 라이브니스 응답 |
| 과금 | 라이브니스 AppFeature | 동일한 라이브니스 AppFeature(크레딧 처리를 위해 경로 재작성) |
| 본문 | `os`, `image`, 선택 사항: `collection_id`, `liveness_min_score` | 동일 |

## 이미지 요구 사항

프레임에는 완전히 보이는 얼굴이 하나만 있어야 하며, 얼굴 영역은 최소 `224x224`픽셀, 테두리 여백은 최소 25픽셀, 동공 간 거리는 최소 80픽셀, 상하 또는 좌우 각도는 ±30° 이내여야 합니다. [얼굴 이미지 요구 사항](/verifik-ko/biometrics/face-image-requirements)을 참고하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/face-recognition/liveness-score
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `os`, `image`. 선택: `collection_id`, `liveness_min_score`(기본값 `0.6`).
