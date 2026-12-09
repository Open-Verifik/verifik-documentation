# 비용 센터 목록

> 계정의 비용 센터를 나열합니다. 활성 상태, 국가, 페이지로 거를 수 있습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/list-all-cost-centers/

### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers`

계정의 비용 센터를 반환합니다. 국가, 그다음 이름 순입니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `active` | `string` | No | — | 타입: boolean true는 활성만, false는 비활성만 반환합니다. 생략하면 둘 다 반환합니다. |
| `country` | `string` | No | — | 타입: string ISO-2 국가 코드. 예: ES. |
| `page` | `string` | No | — | 타입: number 페이지 번호. 1부터. |

### Sample Responses

#### 409

```json
{
  "message": "\"limit\" must be less than or equal to 100",
  "code": "MissingParameter"
}
```

### 요청 예시

#### cURL

```bash
curl "https://api.verifik.co/v2/cost-centers?active=true&country=ES&page=1&limit=50" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js

```javascript
const axios = require("axios");

const config = {
  method: "get",
  url: "https://api.verifik.co/v2/cost-centers",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_ACCESS_TOKEN"
  },
  params: {
    active: true,
    country: "ES",
    page: 1,
    limit: 50
  }
};

axios.request(config)
.then((response) => {
  console.log(JSON.stringify(response.data));
})
.catch((error) => {
  console.log(error);
});
```

#### Python

```python
import os
import requests

response = requests.get(
    "https://api.verifik.co/v2/cost-centers",
    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},
    params={"active": "true", "country": "ES", "page": 1, "limit": 50},
)

print(response.json())
```

### 응답 예시

#### 200 OK

```json
{
  "data": [
    {
      "_id": "6acfbdda92451bac5d0a7ebe",
      "client": "69c2b824295cd7d276e478ad",
      "name": "스페인 운영",
      "code": "SPAIN-OPS",
      "country": "ES",
      "active": true,
      "createdAt": "2026-10-14T17:37:30.469Z",
      "updatedAt": "2026-10-14T17:37:30.469Z"
    }
  ],
  "total": 1,
  "page": 1,
  "pages": 1,
  "limit": 50
}
```

`data`의 각 항목은 [비용 센터 객체](/verifik-ko/resources/the-cost-center-object)입니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/cost-centers
```

- Query params: `active`, `country`, `page`
