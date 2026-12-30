# 크레딧 레코드 조회

> 고유 식별자로 특정 크레딧 레코드를 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/credits/retrieve-a-credit-record/

### Endpoint

**GET** `https://api.verifik.co/v2/credits/{id}`

고유 식별자로 특정 크레딧 레코드를 조회합니다. 이 엔드포인트는 상태, 금액, 연결된 클라이언트 정보를 포함한 단일 크레딧 거래의 상세 정보를 반환합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `String` | Yes | — | 조회할 크레딧 레코드의 고유 식별자입니다. |

### Example Path Parameters

```json
{
  "id": "credit_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "client",
    "superAdmin"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "credit_123456789",
    "amount": 1000,
    "status": "approved",
    "category": "purchase",
    "client": {
      "_id": "client_123456789",
      "name": "Example Client",
      "email": "client@example.com"
    },
    "superAdmin": {
      "_id": "admin_123456789",
      "name": "Admin User",
      "email": "admin@verifik.co"
    },
    "description": "Credit purchase for API usage",
    "transactionId": "txn_123456789",
    "paymentMethod": "credit_card",
    "currency": "USD",
    "exchangeRate": 1,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

#### 404

```json
{
  "error": "Credit record not found",
  "message": "CREDIT_RECORD_NOT_FOUND"
}
```

#### 401

```json
{
  "error": "Unauthorized",
  "message": "UNAUTHORIZED"
}
```

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/credits/{id}
```

- 경로 매개변수: `id`
