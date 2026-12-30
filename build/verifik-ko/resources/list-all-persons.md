# 모든 인물 목록 조회

> 얼굴 인식 시스템의 모든 인물 목록을 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/list-all-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons`

클라이언트에 저장된 등록 인물을 반환하며, 페이지 나누기, 컬렉션/상태 필터, 선택적 관계 populate를 지원합니다.

- 무료 읽기 호출(0 크레딧)
- 페이지 매김(페이지당 최대 100개)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | 페이지 번호입니다. Example: `1`. |
| `limit` | `number` | No | `10` | 페이지 크기(최대 `100`). |
| `collection` | `string` | No | — | 컬렉션 ID로 필터링합니다. |
| `status` | `string` | No | — | 등록 상태로 필터링합니다. Values: `active`, `inactive`, `pending`. Example: `active`. |
| `populates[]` | `string[]` | No | — | 포함할 관련 데이터입니다(`collections`, `client`). Values: `collections`, `client`. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "active",
  "populates[]": [
    "collections"
  ]
}
```

### Sample Responses

#### 200 OK

페이지로 나뉜 등록 인물 배열입니다.

```json
{
  "id": "PL7Q1",
  "data": [
    {
      "_id": "person_123456789",
      "name": "John Doe",
      "gender": "M",
      "date_of_birth": {
        "year": 1990,
        "month": 1,
        "day": 15
      },
      "nationality": "US",
      "collections": [
        {
          "_id": "collection_123456789",
          "name": "VIP Customers"
        }
      ],
      "notes": "VIP customer",
      "status": "active",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 409 Invalid Params

```json
{
  "message": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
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

- `limit`은 최대 **100**입니다. 결과가 많으면 `page`로 순회하세요.
- 원시 ID 대신 포함된 `collections` 또는 `client` 객체가 필요하면 `populates[]`를 사용하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/face-recognition/persons
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 쿼리 매개변수: `page`, `limit`, `collection`, `status`, `populates[]`.
