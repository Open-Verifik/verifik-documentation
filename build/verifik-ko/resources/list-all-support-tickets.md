# 모든 지원 티켓 목록 조회

> 선택적 필터와 페이지네이션으로 모든 지원 티켓 목록을 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/list-all-support-tickets/

### Endpoint

**GET** `https://api.verifik.co/v2/support-tickets`

선택적 필터와 페이지네이션으로 지원 티켓 목록을 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | — | 페이지네이션용 페이지 번호. Example: `1`. |
| `limit` | `number` | No | — | 페이지당 항목 수입니다. Example: `10`. |
| `status` | `string` | No | — | 티켓 상태로 필터링. Example: `open`. |
| `category` | `string` | No | — | 티켓 카테고리로 필터링. Example: `technical`. |
| `priority` | `string` | No | — | 티켓 우선순위로 필터링. Example: `high`. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "open",
  "category": "technical",
  "priority": "high",
  "countByStatus": true
}
```

### Sample Responses

#### 200 OK

```json
{
  "success": true,
  "data": [
    {
      "_id": "support_ticket_123456789",
      "title": "API Integration Issue",
      "description": "Having trouble integrating the biometric validation API...",
      "status": "open",
      "priority": "high",
      "category": "technical",
      "client": "client_123456789",
      "assignedTo": null,
      "tags": [
        "api",
        "authentication",
        "biometric"
      ],
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  },
  "counts": {
    "open": 5,
    "pending": 3,
    "in_progress": 2,
    "resolved": 10,
    "closed": 8
  }
}
```

#### 오류

```json
{
  "success": false,
  "error": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
}
```

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/support-tickets
```

- 쿼리 매개변수: `page`, `limit`, `status`, `category`, `priority`
