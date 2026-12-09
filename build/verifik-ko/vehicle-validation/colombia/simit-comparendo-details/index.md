# 🇨🇴 SIMIT - 범칙금 상세

> GET /v2/co/simit/comparendo로 단일 comparendo 상세를 조회합니다.

> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/colombia/simit-comparendo-details/
### 엔드포인트

```
https://api.verifik.co/v2/co/simit/comparendo
```

문서, comparendo 번호, 교통 기관 ID를 제공하면 **단일 SIMIT comparendo 상세**를 반환합니다. **목록**은 [SIMIT - 벌금](/vehicle-validation/colombia/simit-fines) (`GET /v2/co/simit/comparendos`)을 사용하세요.

### 헤더

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 매개변수

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `documentType` | string | Yes | `CC`, `CE`, `PA`, `PPT`, `NIT`, `RC`, `TI`. |
| `documentNumber` | string | Yes | 공백 없는 문서 번호. |
| `numeroComparendo` | string | Yes | SIMIT comparendo 번호. |
| `idOrganismoTransito` | string | Yes | 교통 기관 ID. |

### 요청

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/simit/comparendo", {
  params: {
    documentType: "CC",
    documentNumber: "10000001",
    numeroComparendo: "2561200100010000000001",
    idOrganismoTransito: "25612100",
  },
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

url = "https://api.verifik.co/v2/co/simit/comparendo"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {
    "documentType": "CC",
    "documentNumber": "10000001",
    "numeroComparendo": "2561200100010000000001",
    "idOrganismoTransito": "25612100",
}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### 응답

#### 200

```json
{
  "data": {
    "numeroComparendo": "2561200100010000000001",
    "idOrganismoTransito": "25612100",
    "direccionComparendo": "CARRERA 43A CON CALLE 10 EL POBLADO",
    "infractorComparendo": "ANDRES ACOSTA",
    "tipoVehiculo": "AUTOMOVIL",
    "servicioVehiculo": "Particular"
  },
  "signature": { "message": "Certified by Verifik.co" }
}
```

#### 404

```json
{ "code": "NotFound", "message": "Record not found." }
```

### 참고

- **목록** comparendos: [SIMIT - 벌금](/vehicle-validation/colombia/simit-fines).
- Sandbox: CC `10000001`–`10000010`; `90040401` → 404.
