# 🇨🇱 칠레 — 대중교통 차량

> GET /v2/cl/transport-vehicle로 칠레 대중교통 RNT를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/chile/transport-vehicle/

칠레 대중교통 차량 검증 서비스는 **RNT** 등록을 조회하여 버스 등 대중교통 번호판의 운영자, 서비스 및 차량 정보를 확인할 수 있습니다.

## 대중교통 차량 조회

### 엔드포인트

```
GET https://api.verifik.co/v2/cl/transport-vehicle
```

### 헤더(Headers)

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 매개변수(Parameters)

| name | type | required | description |
| --- | --- | --- | --- |
| `plate` | string | yes | Chilean license plate. |

### 요청(Request)

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/cl/transport-vehicle", {
	params: { plate: "BBCC12" },
	headers: {
		Accept: "application/json",
		Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
	},
});
console.log(data);
```

### 응답(Response)

#### 200

```json
{
	"data": {},
	"signature": { "message": "Certified by Verifik.co" }
}
```

#### 404

```json
{ "code": "NotFound", "message": "Record not found." }
```

### 참고

- Sandbox: plates `BBCC12`–`BBCC21`; `ERR404` → 404.
