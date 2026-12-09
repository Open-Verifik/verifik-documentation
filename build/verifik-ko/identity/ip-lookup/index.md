# 🌐 IP 지리적 위치

> GET /v2/ip-lookup으로 IPv4/IPv6 주소의 지리적 위치를 조회합니다.

> Canonical docs: https://docs.verifik.co/verifik-ko/identity/ip-lookup/
### 엔드포인트

```
https://api.verifik.co/v2/ip-lookup
```

**IPv4/IPv6 주소**의 지리적 위치를 조회하여 국가, 지역, 도시, ISP/ASN, 좌표, 시간대를 반환합니다. **사기 탐지**, **접근 제어**, **위험 점수**에 사용하세요.

### 헤더

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 매개변수

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `ip` | string | Yes | IPv4 또는 IPv6 주소. |

### 요청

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

### 응답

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

### 참고

- Sandbox: `8.8.8.8`; `192.168.100.1`–`192.168.100.10`; `192.168.100.99` → 404.
