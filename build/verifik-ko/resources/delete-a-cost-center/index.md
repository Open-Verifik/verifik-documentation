# 비용 센터 비활성화

> 비용 센터를 비활성화해 새 요청에 지정되지 않게 합니다. 사용 기록은 남습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/delete-a-cost-center/

### Endpoint

**DELETE** `https://api.verifik.co/v2/cost-centers/{id}`

비용 센터를 비활성화합니다. 기록은 삭제되지 않습니다. active가 false가 되고 사용 기록은 그대로 남습니다. 새 요청은 이 센터를 쓸 수 없습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 404

```json
{
  "message": "cost_center_not_found",
  "code": "NotFound"
}
```

### 요청 예시

#### cURL

```bash
curl -X DELETE "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js

```javascript
const axios = require("axios");

const config = {
  method: "delete",
  url: "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_ACCESS_TOKEN"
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

response = requests.delete(
    "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe",
    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},
)

print(response.json())
```

### 응답 예시

#### 200 OK

```json
{
  "data": {
    "_id": "6acfbdda92451bac5d0a7ebe",
    "client": "69c2b824295cd7d276e478ad",
    "name": "스페인 운영",
    "code": "SPAIN-OPS",
    "country": "ES",
    "active": false,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T18:05:44.010Z"
  }
}
```

다시 켜려면 [비용 센터 수정](/verifik-ko/resources/update-a-cost-center)에 `active: true`를 보냅니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
DELETE https://api.verifik.co/v2/cost-centers/{id}
```

- Path params: `id`
