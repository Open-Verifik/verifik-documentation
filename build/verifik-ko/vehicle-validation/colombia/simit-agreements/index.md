# 🇨🇴 SIMIT — 분할 납부 합의

> 콜롬비아 SIMIT 시스템의 교통 위반 분할 납부 합의 조회 서비스.

> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/colombia/simit-agreements/
### 엔드포인트

```
https://api.verifik.co/v2/co/simit/acuerdos
```

SIMIT 분할 납부 합의 서비스는 콜롬비아 SIMIT 시스템에서 교통 위반과 관련된 분할 납부 합의를 효율적으로 조회할 수 있는 방법을 제공합니다. 관련 정보를 입력해 조회하면 위반자 상세, 결의 번호, 납부 금액 등 분할 납부 합의에 대한 종합 정보를 얻을 수 있습니다.

### 헤더(Headers)

| 이름           | 값                  |
| -------------- | ------------------- |
| Accept         | `application/json`  |
| Authorization  | `Bearer <token>`    |

### 매개변수(Parameters)

| 이름             | 형식    | 필수 | 설명                                                          |
| ---------------- | ------- | ---- | ------------------------------------------------------------- |
| `documentType`   | string  | 예   | 문서 종류. 허용 값: `CC`, `PA`, `CE`, `TI`, `RC`.             |
| `documentNumber` | string  | 예   | 조회할 문서 번호. 공백이나 점 없이 입력합니다.                |

### 요청(Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/simit/acuerdos", {
  params: {
    documentType: "CC",
    documentNumber: "123456789"
  },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/simit/acuerdos"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### 응답(Response)

#### 200

```json
{
  "data": {
    "acuerdosPagos": [
      {
        "estadosResoluciones": "Acuerdo de pago",
        "fechaComparendo": "1900/01/01",
        "fechaResolucion": "2018/07/05",
        "noComparendo": "NO REPORTADO",
        "nombresInfractores": "PEPE SALGADO",
        "permitePago": "N",
        "resoluciones": "0003030",
        "secretarias": "Barrancabermeja",
        "total": "558864.0"
      }
    ]
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "March 3, 2022 12:11 PM"}
}
```

#### 404

```json
{
    "code": "NotFound",
    "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType. missing documentNumber"
}
```

### 비고

- SIMIT 분할 납부 합의는 위반자가 교통 위반 과태료를 분할 납부할 수 있도록 합니다.
- "Acuerdo de pago" 상태는 활성 분할 납부 합의를 의미합니다.
- `permitePago: "N"` 은 현재 납부가 허용되지 않음을 의미합니다.
- 금액은 콜롬비아 페소(COP)로 제공됩니다.
- 결의 번호는 특정 합의를 추적하는 데 사용됩니다.
