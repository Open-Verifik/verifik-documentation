# コストセンターを取得する

> id でコストセンターを 1 件取得します。

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/retrieve-a-cost-center/
### エンドポイント

**GET** `https://api.verifik.co/v2/cost-centers/{id}`

アカウントのコストセンターを 1 件返します。コード、国、有効かどうかが含まれます。

#### ヘッダー

| 名前          | 値                 |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

#### パスパラメータ

#### `id`

**型:** string
**必須:** はい

作成時に返されたコストセンターの id です。

### リクエスト例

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
    "active": true,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T17:37:30.469Z"
  }
}
```

`data` は[コストセンターオブジェクト](/verifik-ja/resources/the-cost-center-object)です。

## エラーレスポンス

```json
{
  "message": "cost_center_not_found",
  "code": "NotFound"
}
```
