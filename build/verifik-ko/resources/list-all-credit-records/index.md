# 모든 크레딧 레코드 목록 조회

> 모든 크레딧 레코드 목록을 조회합니다. 필터링과 페이지 나누기를 선택적으로 사용할 수 있습니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/list-all-credit-records/

### Endpoint

**GET** `https://api.verifik.co/v2/credits`

Verifik 시스템의 크레딧 레코드 목록을 조회합니다. 이 엔드포인트는 크레딧 객체 배열을 반환하며, 각 객체에는 크레딧 거래, 잔액, 연결된 클라이언트 계정에 대한 상세 정보가 담겨 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | 페이지 나누기에 사용할 페이지 번호를 지정합니다. 1부터 시작합니다. |
| `perPage` | `Number` | No | — | 페이지 나누기에서 페이지당 항목 수를 정의합니다. Example: `20`. |
| `populates[]` | `String` | No | — | 지정한 필드를 populate하여 식별자 참조를 전체 객체로 변환합니다. 사용 가능한 옵션: client, superAdmin Values: `client`, `superAdmin`. |
| `wherestatus` | `String` | No | — | 상태로 필터링하는 where 조건입니다. 옵션: approved, pending, failed, postPaid Values: `approved`, `pending`, `failed`, `postPaid`. |
| `wherecategory` | `String` | No | — | 카테고리로 필터링하는 where 조건입니다. 옵션: purchase, usage Values: `purchase`, `usage`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 20,
  "populates[]": [
    "client"
  ],
  "where_status": "approved",
  "where_category": "purchase"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": [
    {
      "_id": "credit_123456789",
      "amount": 1000,
      "status": "approved",
      "category": "purchase",
      "client": {
        "_id": "client_123456789",
        "name": "Example Client",
        "email": "client@example.com"
      },
      "description": "Credit purchase for API usage",
      "transactionId": "txn_123456789",
      "paymentMethod": "credit_card",
      "currency": "USD",
      "exchangeRate": 1,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "perPage": 20,
    "total": 1,
    "pages": 1
  }
}
```

#### 400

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
GET https://api.verifik.co/v2/credits
```

- 쿼리 매개변수: `page`, `perPage`, `populates[]`, `wherestatus`, `wherecategory`
