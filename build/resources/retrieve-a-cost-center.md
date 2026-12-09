# Retrieve a Cost Center

> Retrieve one cost center by its id.

> Canonical docs: https://docs.verifik.co/resources/retrieve-a-cost-center/
### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers/{id}`

Returns one cost center on your account, including its code, country, and whether it is active.

#### headers

| Name          | Value              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

#### path parameters

#### `id`

**Type:** string
**Required:** Yes

The cost center id returned when you created it.

### Request Example

#### cURL

```bash
curl "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js

```javascript
const axios = require("axios");

const config = {
  method: "get",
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

response = requests.get(
    "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe",
    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},
)

print(response.json())
```

### Response Example

#### 200 OK

```json
{
  "data": {
    "_id": "6acfbdda92451bac5d0a7ebe",
    "client": "69c2b824295cd7d276e478ad",
    "name": "Spain operations",
    "code": "SPAIN-OPS",
    "country": "ES",
    "active": true,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T17:37:30.469Z"
  }
}
```

`data` is the [cost center object](/resources/the-cost-center-object).

## Error Responses

```json
{
  "message": "cost_center_not_found",
  "code": "NotFound"
}
```
