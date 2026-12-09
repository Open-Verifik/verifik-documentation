# 🇨🇴 콜롬비아 — 국민 신분증 확인 (CC·PPT)

> 콜롬비아 국민 신분증(CC) 또는 PPT로 신원을 확인합니다. GET /v2/co/cedula.

> Canonical docs: https://docs.verifik.co/verifik-ko/identity-validation/colombia/colombian-citizen/
### 엔드포인트

```
GET https://api.verifik.co/v2/co/cedula
```

동일 경로: `GET https://verifik.app/v2/co/cedula`

같은 필드로 **`POST`**도 지원합니다(본문에 `documentType`, `documentNumber`).

### 헤더

| 이름 | 값 |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### 서류 요건

**대상:** 공식 콜롬비아 출처에서 이름을 조회할 수 있는 문서. `/v2/co/cedula`는 Procuraduría, DIAN, ADRES, Registraduría를 통합합니다. **CE**, **PEP**, **NIT**는 보통 Procuraduría로 해석됩니다.

| 유형 | 보유자 | `documentType` | 콜롬비아 일반 길이 | 이 API 허용 |
| --- | --- | --- | --- | --- |
| **CC** | 콜롬비아 국민 | `CC` | **3–10**자리 (흔함: **8** 또는 **10** NUIP) | **5–10**자리, 숫자만 |
| **CE** | 외국인 거주자 (이름 조회) | `CE` | 보통 **6–7**자리 | **5–10**자리, 숫자만 |
| **PPT** | 베네수엘라 이주민 (이 경로 이름 조회) | `PPT` | 최대 **7**자리 | **5–10**자리, 숫자만 |
| **PEP** | Permiso Especial de Permanencia (이름 조회) | `PEP` | 이 경로에서 보통 **7–10**자리 | **5–10**자리, 숫자만 |
| **NIT** | 세금 ID | `NIT` | **9–10**자리 | **5–10**자리, 숫자만 |

**`documentNumber` 입력:** 숫자만 — 점, 공백, 하이픈 없음. CC 예: `1032386359`.

**다른 엔드포인트 사용:**
- **Procuraduría 이름만** → [콜롬비아 Procuraduría](/verifik-ko/identity/colombia-procuraduria) (`/v2/co/procuraduria`)
- **CE 이민 상태** (만료) → [콜롬비아 CE](/verifik-ko/identity/colombia-ce) (`/v2/co/foreigner-id/ce` + `expeditionDate`)
- **PPT 이민 상태** (VIGENTE / 만료) → [콜롬비아 PPT](/verifik-ko/identity/colombia-ppt) (`/v2/co/foreigner-id/ppt` + `expeditionDate`)
- **이민 PEP** (*Permiso Especial de Permanencia*, 15자리) → [콜롬비아 PEP](/verifik-ko/identity/colombia-pep-id)

전체 비교: [신분증 유형 가이드](/verifik-ko/identity-validation/colombia/colombia-identity-documents-guide).

### 매개변수

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `documentType` | string | 예 | **`CC`**, **`CE`**, **`PPT`**, **`NIT`**, **`PEP`** 중 하나. [신분증 가이드](/verifik-ko/identity-validation/colombia/colombia-identity-documents-guide) 참고. |
| `documentNumber` | string | 예 | 문서 번호, **숫자만**(공백·마침표 없음). **5–10**자(API 검증). CC는 보통 **8** 또는 **10**자리; PPT는 공식 기록에서 **최대 7**자리. 예: `1032386359`. |

### 동적 가격 {#dynamic-pricing}

이 엔드포인트는 Verifik **동적 쿼리** 아키텍처에 포함됩니다. 대부분의 경우 `/v2/co/cedula`의 **표준 요금**이 청구됩니다. 표준 검증 경로가 일치를 반환하지 않으면 **확장 검증 경로**가 자동으로 실행될 수 있습니다. 해당 경로가 **HTTP 200**을 반환하면 **동적 가격**이 적용되며, 크레딧은 표준 등급이 아닌 이 엔드포인트 패밀리의 **프리미엄 등급**으로 차감됩니다.

**가격 예상:** 계정 **표준 요금**부터 **프리미엄 요금**까지(플랜, Postman 또는 클라이언트 패널 참조).

```mermaid
flowchart LR
  client[클라이언트가 /v2/co/cedula 호출]
  standardPath[표준 검증 경로]
  extendedPath[확장 검증 경로]
  chargeStandard[표준 요금 청구]
  chargePremium[프리미엄 요금 청구 — 동적 가격]

  client --> standardPath
  standardPath -->|"일치 HTTP 200"| chargeStandard
  standardPath -->|"일치 없음"| extendedPath
  extendedPath -->|"일치 HTTP 200"| chargePremium
  extendedPath -->|"일치 없음 HTTP 404"| chargeStandard
```

**선택적 청구 투명성:** 쿼리 매개변수 **`includeCost=true`**를 전달하세요. 크레딧이 청구될 때 동적 가격이 적용되면 응답에 **`billing`** 객체가 포함될 수 있습니다:

```json
"billing": {
  "dynamicQueryApplied": true,
  "adjustmentType": "dynamic_query_premium",
  "standardCredits": 0.3,
  "chargedCredits": 2,
  "standardFeatureCode": "colombia_api_identity_lookup",
  "billedFeatureCode": "colombia_api_identity_lookup_premium"
}
```

크레딧 금액은 **예시**이며, 실제 값은 플랜에 따라 다릅니다.

- **청구:** [동적 가격](/verifik-ko/legal/billing-policy#dynamic-pricing-billing)
- **직접 프리미엄 경로:** 명시적 프리미엄 경로 문서는 Verifik 지원팀에 문의하세요. 항상 프리미엄 요금이 적용됩니다.

### 참고

- **`documentType`**은 **`CC`**, **`CE`**, **`PPT`**, **`NIT`**, **`PEP`**입니다. 이름만 Procuraduría에서 조회하려면 [콜롬비아 Procuraduría](/verifik-ko/identity/colombia-procuraduria)를 사용하세요.
- 응답 예시·FAQ는 영문 [Colombian Citizen](https://docs.verifik.co/identity-validation/colombia/colombian-citizen)를 참고하세요.

### 요청

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/cedula", {
	params: { documentType: "CC", documentNumber: "123456789" },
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

url = "https://api.verifik.co/v2/co/cedula"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```
