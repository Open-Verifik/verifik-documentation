# 문서 라이브니스 검증 조회

> ID로 저장된 문서 라이브니스 검증 하나를 조회합니다. 테넌트 범위로 제한되며 유효 시간이 있는 사전 서명 이미지 URL이 제공됩니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/retrieve-a-document-liveness/

### Endpoint

**GET** `https://api.verifik.co/v2/document-liveness/{id}`

인증된 클라이언트(또는 활성 온보딩 AppRegistration)가 소유한 저장된 문서 라이브니스 검증 하나를 조회합니다. saveImage: true로 생성되어 데이터 보관 정책에 따라 보관 중이면 imageUrl이 자동으로 유효 시간이 제한된 사전 서명 URL로 반환됩니다.

- 무료 읽기 호출(0 크레딧)
- 테넌트 범위 격리

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 문서 라이브니스 레코드의 24자리 16진수 MongoDB ObjectId입니다. 형식이 잘못된 ID는 `400:invalid_id`를 반환합니다. Example: `69001b0d3440483cbaae2d68`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `string[]` | No | — | 확장할 관련 객체입니다(선택 사항: `client`, `appRegistration`). Values: `client`, `appRegistration`. |

### Example Path Parameters

```json
{
  "id": "69001b0d3440483cbaae2d68"
}
```

### Sample Responses

#### 200 OK

저장된 문서 라이브니스 검증이며, 이미지가 보관 중이면 사전 서명된 imageUrl이 포함됩니다.

```json
{
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": true,
    "imageUrl": "https://storage.verifik.co/document-liveness/69001b0d3440483cbaae2d68.jpg?X-Amz-Signature=...",
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "aggregateWarnings": [],
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": null,
    "createdAt": "2026-12-08T17:30:00.000Z",
    "updatedAt": "2026-12-08T17:30:00.000Z"
  }
}
```

#### 400 Invalid ID

잘못된 형식의 ObjectId 매개변수.

```json
{
  "code": "BadRequest",
  "message": "invalid_id"
}
```

#### 404 Not Found

레코드를 찾을 수 없거나 다른 테넌트에 속해 있습니다.

```json
{
  "code": "NotFound",
  "message": "The endpoint does not contain the data requested"
}
```

> **INFO: 테넌트 격리**
요청은 인증된 클라이언트(또는 플로우의 `appRegistration`)로 엄격히 제한됩니다. 다른 테넌트에 속한 레코드 ID를 조회하면 `404 Not Found`가 반환됩니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/document-liveness/{id}
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 경로 매개변수: `id`(24자리 16진수 ObjectId, 필수)
- 쿼리 매개변수: `populates[]`(`client`, `appRegistration`)
