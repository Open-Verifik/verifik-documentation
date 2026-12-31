# 데이터 일괄 삭제

> 프로젝트 전반에 저장된 KYC 미디어와 레코드의 비동기 대량 삭제를 실행합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/data-retention/erase-data-bulk/

### Endpoint

**POST** `https://api.verifik.co/v2/data-retention/erase`

비동기 대량 삭제 작업을 시작합니다. 대상 접두사 아래 저장된 DigitalOcean Spaces 키를 영구 삭제하고 MongoDB의 개인 식별 정보 필드를 제거합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scope` | `string` | Yes | — | 대상 범위: "project" 또는 "client" Example: `<scope>`. |
| `projectId` | `string` | Conditional | — | scope가 "project"이면 필수 |
| `before` | `string (ISO 8601)` | No | — | 기준 시각입니다(선택 사항). 이 날짜 이전에 생성된 데이터를 삭제합니다. |
| `types` | `array` | No | — | 특정 미디어 유형에 대한 선택적 필터(예: ["documentImages", "faceImages"]) |

### Example Request Body

```json
{
  "scope": "<scope>"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "jobId": "erase_6add0c680b29eb28766c82ce",
    "status": "QUEUED",
    "scope": "project",
    "projectId": "6266193db77ccc8111730c90",
    "estimatedRecords": 1420
  }
}
```

#### 403

```json
{
  "message": "Manual erase is disabled by policy",
  "code": "Forbidden"
}
```

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/data-retention/erase
```

- 본문 매개변수: `scope`, `projectId`, `before`, `types`
