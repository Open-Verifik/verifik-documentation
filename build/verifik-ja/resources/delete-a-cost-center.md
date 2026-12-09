# コストセンターを無効にする

> コストセンターを無効にして、新しいリクエストに割り当てられないようにします。利用履歴は残ります。

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/delete-a-cost-center/
### エンドポイント

**DELETE** `https://api.verifik.co/v2/cost-centers/{id}`

コストセンターを無効にします。レコードは削除されません。`active` が `false` になり、利用履歴はそのまま残ります。新しいリクエストはこのセンターを使えません。

#### ヘッダー

| 名前          | 値                 |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

#### パスパラメータ

#### `id`

**型:** string
**必須:** はい

無効にするコストセンターの id です。

### リクエスト例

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

### レスポンス例

#### 200 OK

```json
{
  "data": {
    "_id": "6acfbdda92451bac5d0a7ebe",
    "client": "69c2b824295cd7d276e478ad",
    "name": "スペイン運用",
    "code": "SPAIN-OPS",
    "country": "ES",
    "active": false,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T18:05:44.010Z"
  }
}
```

再び有効にするには [コストセンターを更新する](/verifik-ja/resources/update-a-cost-center) に `active: true` を送ります。

## エラーレスポンス

```json
{
  "message": "cost_center_not_found",
  "code": "NotFound"
}
```
