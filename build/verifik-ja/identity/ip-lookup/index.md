# 🌐 IP ジオロケーション

> GET /v2/ip-lookup で IPv4/IPv6 アドレスをジオロケーションします。

> Canonical docs: https://docs.verifik.co/verifik-ja/identity/ip-lookup/
### エンドポイント

```
https://api.verifik.co/v2/ip-lookup
```

**IPv4/IPv6 アドレス**をジオロケーションし、国、地域、都市、ISP/ASN、座標、タイムゾーンを返します。**不正検知**、**アクセス制御**、**リスクスコアリング**に利用できます。

### ヘッダー

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### パラメーター

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `ip` | string | Yes | IPv4 または IPv6 アドレス。 |

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/ip-lookup", {
  params: { ip: "8.8.8.8" },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/ip-lookup"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"ip": "8.8.8.8"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### レスポンス

#### 200

```json
{
  "data": {
    "country": "United States",
    "countryCode": "US",
    "city": "Mountain View",
    "isp": "Google LLC"
  },
  "signature": { "message": "Certified by Verifik.co" }
}
```

#### 404

```json
{ "code": "NotFound", "message": "Record not found." }
```

### 備考

- Sandbox: `8.8.8.8`; `192.168.100.1`–`192.168.100.10`; `192.168.100.99` → 404.
