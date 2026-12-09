# 에콰도르 신원 검증

> Verifik KYC API로 에콰도르 개인의 신원을 검증합니다. 공식 출처와 직접 연결되어 수 초 내에 개인 데이터를 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/ecuador/

Verifik의 신원 확인 API는 공식 정부 데이터를 이용해 에콰도르 시민을 인증합니다. KYC(Know Your Customer) 절차를 자동화하고, 사기를 예방하며, 규제 요구사항을 손쉽게 충족할 수 있도록 설계되었습니다.

사용자, 직원, 고객의 진짜 신원을 빠르고 안전하게 자동으로 확인해야 하는 비즈니스를 위해 만들어졌습니다.

## 이 API는 무엇을 검증합니까?

당사의 API는 공식 기록과 직접 연결되어 다음을 검증합니다.

-   **전체 성명 및 CCEC 번호**: *Cédula de Ciudadanía Ecuatoriana*(CCEC)를 지원합니다.
-   **신원 일치 여부**: 제공된 이름이 CCEC 번호와 일치하는지 확인합니다.

이러한 항목을 검증함으로써 신원 도용 및 사기 위험을 크게 낮출 수 있습니다.

## API 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/ec/cedula
```

**`documentType`**(`CCEC`)과 **`documentNumber`**로 에콰도르 국민의 신원을 확인합니다. 공식 기록에 기반한 주요 필드를 반환하여 **KYC** 및 **컴플라이언스**에 활용할 수 있습니다.

### 헤더

| 이름           | 값                  |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### 매개변수

| 이름             | 형식   | 필수 | 설명                                      |
| ---------------- | ------ | ---- | ----------------------------------------- |
| `documentType`   | string | 예   | 문서 종류. 허용 값: `CCEC`.               |
| `documentNumber` | string | 예   | 공백이나 마침표 없이 입력한 문서 번호.    |

### 요청

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/ec/cedula", {
  params: { documentType: "CCEC", documentNumber: "0102260098" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/ec/cedula"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CCEC", "documentNumber": "0102260098"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### 응답

#### 200

```json
{
  "data": {
    "documentType": "CCEC",
    "documentNumber": "123456789",
    "firstName": "Luis",
    "lastName": "Vega",
    "fullName": "Luis Vega"
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "January 16, 2024 3:44 PM"},
  "id": "EC001"
}
```

#### 400

```json
{
  "message": "Invalid document number",
  "code": "INVALID_DOCUMENT"
}
```

### 참고

- 문서 번호는 공백이나 마침표 없이 제공하세요.

---

## 일반적인 사용 사례

-   **핀테크·은행**: 계좌 개설이나 대출 신청 시 즉시 신원 확인
-   **이커머스·배송**: 사용자·배송원 인증
-   **HR·채용**: 후보자 문서 검증
-   **보험·헬스케어**: 보험 발행 전 신원 확인

## 공식 출처 및 신뢰성

에콰도르 공식 정부 출처와 직접 연결하여 검증된 최신 정보를 제공합니다.

## 주요 이점

-   **자동 컴플라이언스**: KYC를 효율화하여 사기를 방지
-   **즉시 결과**: 수 초 내 조회, 실시간 온보딩에 적합
-   **신뢰할 수 있는 데이터**: 공식 기록 기반

## 컴플라이언스 및 보안

HTTPS/TLS를 통한 통신 보호와 엄격한 개인정보 관리를 중시합니다.

## Verifik 소개

Verifik는 라틴아메리카 전역에서 신원 확인, 컴플라이언스, 사기 방지를 위한 플랫폼입니다.
