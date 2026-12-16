# 모든 Webhook 목록 조회

> 선택적 필터링 및 페이지네이션으로 모든 웹훅 목록을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/list-all-webhooks/

### Endpoint

**GET** `https://api.verifik.co/v2/webhooks`

계정에 생성한 모든 웹훅 목록을 조회할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | — | 레코드가 많을 때 조회할 페이지 번호입니다. Example: `1`. |
| `perPage` | `number` | No | — | 페이지당 반환할 레코드 수입니다. Example: `20`. |
| `like_name` | `string` | No | — | 웹훅 이름에 대한 대소문자 구분 없는 부분 문자열 필터입니다. |

### Example Query

```json
{
  "page": 1,
  "perPage": 20,
  "like_name": "KYC"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": [
    {
      "_id": "66de320d6a5c6ef0e02d4223",
      "client": "613375a1eab2fe08527f81e2",
      "projectFlow": [],
      "isActive": true,
      "name": "KYC Onboarding Events",
      "url": "https://your-app.example.com/webhooks/verifik",
      "notification": {
        "success": false,
        "fail": true,
        "_id": "66de320d6a5c6ef0e02d4222"
      },
      "updatedAt": "2026-10-30T23:23:57.678Z",
      "createdAt": "2026-10-30T23:23:57.678Z",
      "__v": 0
    }
  ]
}
```

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/webhooks
```

- 쿼리 파라미터: `page`, `perPage`, `like_name`
