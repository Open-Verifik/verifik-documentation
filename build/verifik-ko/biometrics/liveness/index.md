# 라이브니스 감지

> 얼굴이 실제인지 정적 이미지/영상인지 감지합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/biometrics/liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/liveness`

제출된 얼굴 이미지가 실제 사람인지 위조(인쇄 사진, 화면 재촬영, 동영상 재생, 3D 마스크)인지 감지합니다. 단일 이미지의 라이브니스 점수와 liveness_min_score에 따른 통과/실패 결과를 반환합니다.

- iBeta 레벨 2 인증
- ISO 30107 레벨 1 및 2 PAD
- 단일 이미지 패시브 확인

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `os` | `string` | Yes | — | 캡처 출처. 권장 값: `DESKTOP`, `IOS`, `ANDROID`. Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `image` | `string` | Yes | — | Base64 image data (data URI or raw base64). If an `https` URL is provided, it will be downloaded and converted internally. Example: `<base64 or https url>`. |
| `collection_id` | `string` | No | — | 라이브니스 시도와 연결할 선택적 컬렉션 ID(인증된 고객을 기준으로 검증됨). |
| `liveness_min_score` | `number` | No | `0.6` | 통과/실패 임계값. 통과 여부는 `liveness_score > min_score`로 결정됩니다. Example: `0.6`. |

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

liveness_min_score를 초과하는 점수로 실제 얼굴이 감지되었습니다.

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

Authorization Bearer 토큰이 없거나 유효하지 않습니다.

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403 Forbidden

만료된 Bearer 토큰.

```json
{
  "message": "token_expired",
  "code": "FORBIDDEN"
}
```

#### 409 MissingParameter

요청 본문에서 필수 매개변수가 누락되었습니다.

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

#### 500 Error

예기치 않은 서버 오류입니다.

```json
{
  "message": "internal_error",
  "code": "ERROR"
}
```

점수 중심 엔드포인트는 [`POST /v2/face-recognition/liveness-score`](/verifik-ko/biometrics/liveness-score)를 참고하세요.

> **TIP: 신분증 위조 방지를 찾고 계신가요?**
이 엔드포인트는 **얼굴 라이브니스**(실제 사람인지 위조된 셀카인지)를 확인합니다. **신분증 이미지**가 화면 재촬영, 인쇄 사본, 사진 교체, 디지털 편집이 아닌 진짜 실물 카드인지 확인하려면 [문서 라이브니스](/verifik-ko/resources/document-liveness)를 참고하세요.

## 프레젠테이션 공격 탐지(PAD)

Verifik의 얼굴 라이브니스는 프레젠테이션 공격 탐지(PAD)를 갖춘 자체 생체 인식 기술을 사용합니다. 라이브니스는 **iBeta Level 2 인증**을 받았으며 **ISO 30107 Level 1 및 Level 2**에 부합합니다. 단일 이미지 라이브니스 검사로 **인쇄 사진, 동영상 재생, 3D 마스크** 같은 일반적인 위조 수단을 탐지하도록 설계되었습니다.

## 이미지 요구 사항

라이브니스는 점수를 매기기 전에 사용할 수 없는 프레임을 거부하므로, 캡처 품질이 통과율을 좌우합니다. 프레임에는 완전히 보이는 얼굴이 하나만 있어야 하며, 얼굴 영역은 최소 `224x224`픽셀, 이미지 테두리로부터의 여백은 최소 25픽셀, 동공 간 거리는 최소 80픽셀, 상하 또는 좌우 각도는 ±30도 이내여야 합니다. 선글라스와 어안 렌즈는 지원되지 않습니다.

전체 규칙, 거부 사유 코드, 각 코드별로 사용자에게 표시할 안내는 [얼굴 이미지 요구 사항](/verifik-ko/biometrics/face-image-requirements)을 참고하세요.

## 참고

- `Authorization: Bearer <token>`이 있는지 확인하세요. 없으면 `401`/`403`을 받게 됩니다.
- `image`는 base64 또는 `https` URL일 수 있습니다. URL이면 서비스가 내부에서 가져와 변환합니다.
- 통과/실패는 `liveness_score > min_score`로 결정됩니다(기본 `min_score`는 `0.6`이며 `liveness_min_score`로 설정할 수 있습니다).
- 선택 항목인 `collection_id`는 인증된 클라이언트를 기준으로 검증됩니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/face-recognition/liveness
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 매개변수: `os`(`DESKTOP` | `IOS` | `ANDROID`), `image`(base64 또는 https URL).
- 선택 매개변수: `collection_id`(string), `liveness_min_score`(number, 기본값 `0.6`).
