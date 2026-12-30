# 지원 티켓 생성

> 고객 지원을 위한 새 지원 티켓을 생성합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/create-a-support-ticket/

### Endpoint

**POST** `https://api.verifik.co/v2/support-tickets`

이 엔드포인트로 고객 지원과 문제 추적을 위한 새 지원 티켓을 생성할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `string` | Yes | — | 지원 티켓의 제목 또는 주제. Example: `API Integration Issue`. |
| `description` | `string` | Yes | — | 문제 또는 요청에 대한 자세한 설명. |
| `priority` | `string` | Yes | — | 우선순위: low, medium, high, urgent |
| `category` | `string` | Yes | — | Category: technical, billing, account, feature_request, general |
| `tags` | `array of string` | No | — | 티켓 분류용 태그 배열. |

### Example Request Body

```json
{
  "title": "API 연동 문제",
  "description": "생체 인증 API 연동에 문제가 있습니다. 인증 시 401 오류가 발생합니다.",
  "priority": "high",
  "category": "technical",
  "tags": [
    "api",
    "authentication",
    "biometric"
  ],
  "attachments": [
    {
      "filename": "error_logs.txt",
      "url": "https://storage.verifik.co/attachments/error_logs.txt",
      "size": 1024,
      "type": "text/plain"
    }
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "success": true,
  "data": {
    "_id": "support_ticket_123456789",
    "title": "API Integration Issue",
    "description": "Having trouble integrating the biometric validation API. Getting 401 errors when trying to authenticate.",
    "status": "open",
    "priority": "high",
    "category": "technical",
    "client": "client_123456789",
    "assignedTo": null,
    "threads": [
      {
        "author": "client_123456789",
        "message": "Having trouble integrating the biometric validation API. Getting 401 errors when trying to authenticate.",
        "timestamp": "2024-01-15T10:30:00Z",
        "type": "user"
      }
    ],
    "attachments": [
      {
        "filename": "error_logs.txt",
        "url": "https://storage.verifik.co/attachments/error_logs.txt",
        "size": 1024,
        "type": "text/plain"
      }
    ],
    "tags": [
      "api",
      "authentication",
      "biometric"
    ],
    "resolution": null,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z",
    "resolvedAt": null
  }
}
```

#### 오류

```json
{
  "error": "Title is required",
  "message": "TITLE_REQUIRED"
}
```

#### 오류 (2)

```json
{
  "error": "Invalid priority level",
  "message": "INVALID_PRIORITY"
}
```

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/support-tickets
```

- 본문 매개변수: `title`, `description`, `priority`, `category`, `tags`
