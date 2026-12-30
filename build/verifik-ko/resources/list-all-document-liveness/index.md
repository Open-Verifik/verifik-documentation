# 모든 문서 라이브니스 검증 목록 조회

> 테넌트 범위의 문서 라이브니스 검증을 페이지로 나누어 조회합니다. 필터링과 관계 populate를 선택적으로 사용할 수 있습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/list-all-document-liveness/

### Endpoint

**GET** `https://api.verifik.co/v2/document-liveness`

인증된 클라이언트(또는 활성 온보딩 AppRegistration)가 소유한 문서 라이브니스 검증 레코드를 페이지로 나누어 반환합니다. 저장된 imageUrl 필드는 자동으로 유효 시간이 제한된 사전 서명 URL로 반환됩니다.

- 무료 읽기 호출(0 크레딧)
- 페이지 매김 및 필터링 지원

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | 조회할 페이지 번호입니다. Example: `1`. |
| `perPage` | `number` | No | `25` | 페이지당 레코드 수입니다. Example: `10`. |
| `sort` | `string` | No | `-createdAt` | 정렬 순서(예: `-createdAt`, `aggregatedScore`). |
| `where_isLive` | `boolean` | No | — | 전체 판정으로 필터링합니다(`true` 또는 `false`). |
| `where_appRegistration` | `string` | No | — | 연결된 `AppRegistration` ObjectId로 필터링합니다. |
| `populates[]` | `string[]` | No | — | 확장할 관련 객체입니다(선택 사항: `client`, `appRegistration`). Values: `client`, `appRegistration`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_isLive": "false"
}
```

### Sample Responses

#### 200 OK

페이지로 나뉜 문서 라이브니스 검증 레코드 목록입니다.

```json
{
  "data": [
    {
      "_id": "69001b0d3440483cbaae2d69",
      "client": "68f18d25aafc7dbd2a0bd416",
      "imageSaved": false,
      "imageUrl": null,
      "validateScreenReplay": true,
      "validatePrintedCopy": true,
      "validatePortraitSubstitution": true,
      "validateDigitalManipulation": true,
      "screenReplayProbability": 0.085,
      "printedCopyProbability": 0.842,
      "portraitSubstitutionProbability": 0.911,
      "digitalManipulationProbability": 0.887,
      "isLive": false,
      "aggregatedScore": 0.085,
      "aggregateWarnings": [],
      "createdAt": "2026-12-08T17:31:00.000Z",
      "updatedAt": "2026-12-08T17:31:00.000Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 401 / 403

인증이 없거나 읽기 권한이 부족합니다.

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/document-liveness
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 쿼리 매개변수: `page`, `perPage`, `sort`, `where_isLive`, `where_appRegistration`, `populates[]`
