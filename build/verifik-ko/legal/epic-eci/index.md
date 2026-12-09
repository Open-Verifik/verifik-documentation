# 인도 — EPIC (Voter ID) 이름 조회

> 10자 EPIC(Voter ID)로 인도 선거관리위원회(ECI) 기반 유권자 이름 및 관련 필드를 Verifik API로 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/epic-eci/

Verifik는 인도 **EPIC**(*Elector's Photo Identity Card*)에 연결된 **유권자 이름** 정보를 **인도 선거관리위원회(ECI)** 와 정렬된 출처에서 조회하는 단일 REST 엔드포인트를 제공합니다. Voter ID가 일관된 등록 이름 데이터를 반환하는지 확인해야 하는 신원 확인, 온보딩, 컴플라이언스 워크플로에 사용하세요.

## 이 API는 무엇을 검증하나요?

API는 공식 선거 데이터에 연결하여 다음을 반환합니다.

- **유권자 이름 구조**: 이름과 성(가능한 경우 현지 문자 변형 포함).
- **전체 이름 및 친척 이름**: 로마자와 현지 문자로 표시·대조하기에 적합한 필드.
- **EPIC 일치**: 제공된 **10자** EPIC(문자와 숫자)가 인식되고 관련 기록이 반환됨을 확인합니다.

수동 조회를 줄이고 선거 관련 검증을 기본 등록부와 일관되게 유지하는 데 도움이 됩니다.

## API 레퍼런스

### Endpoint

```
https://api.verifik.co/v2/in/epic
```

`documentNumber` 쿼리 파라미터에 EPIC를 넣어 **GET** 요청을 보냅니다. 성공 시 구조화된 이름 필드, 선택적 현지 문자 값, Verifik **signature** 블록이 반환됩니다.

### Headers

| 이름          | 값                 |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| 이름             | 타입   | 필수     | 설명                                                                          | 예시        |
| ---------------- | ------ | -------- | ----------------------------------------------------------------------------- | ----------- |
| `documentType` | string | **예**   | **`EPIC`** 이어야 합니다. | `EPIC` |
| `documentNumber` | string | **예**   | EPIC / Voter ID. **정확히 10자**(영숫자, 발급 형식)여야 합니다.            | `IHM2796746` |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/in/epic", {
  params: { documentType: "EPIC", documentNumber: "IHM2796746" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/in/epic"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "EPIC", "documentNumber": "IHM2796746"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200

```json
{
  "data": {
    "arrayName": ["SHREEYA", "JAISWAL"],
    "arrayNameLocal": ["শ্রিয়া", "জয়সোয়াল"],
    "documentNumber": "IHM2796746",
    "documentType": "EPIC",
    "firstName": "SHREEYA",
    "firstNameLocal": "শ্রিয়া",
    "fullName": "SHREEYA JAISWAL",
    "fullNameLocal": "শ্রিয়া জয়সোয়াল",
    "lastName": "JAISWAL",
    "lastNameLocal": "জয়সোয়াল",
    "relativeFullName": "AJAY JAISWAL",
    "relativeFullNameLocal": "অজয় জয়সোয়াল"
  },
  "signature": {
    "dateTime": "March 25, 2026 11:38 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "D4QMS"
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
  "message": "missing documentNumber\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

### Notes

- `documentNumber`는 **정확히 10자**여야 합니다. 잘못된 길이/형식은 `409`를 반환할 수 있습니다.
- 데이터는 **Verifik를 통해** 제공되며, 해당 EPIC에 대한 ECI 가용성에 따릅니다.
- **투표소 및 선거구 위치** 정보는 동반 엔드포인트 [**인도 — EPIC 투표/투표소 정보**](/verifik-ko/legal/voting-eci-epic) (`GET /v2/in/epic/votacion`)를 사용하세요.

---

## 일반적인 사용 사례

- 반환된 이름·친척 이름으로 Voter ID를 확인해야 하는 **KYC 및 신원 프로그램**.
- EPIC 확인 후 자격/접근을 발급해야 하는 **공공·시민 서비스**.
- 선거 신원 확인이 더 넓은 위험·사기 전략의 일부인 **핀테크 및 컴플라이언스**.

## 공식 출처와 신뢰성

Verifik는 신뢰할 수 있는 선거 출처로 요청을 라우팅하여 ECI의 공개 검색 동작과 일관된 데이터를 제공합니다. 모든 호출은 전송 중 TLS를 사용합니다. EPIC는 로깅·저장 정책에서 **민감한 개인정보**로 취급하세요.

## 주요 이점

- **간단한 통합**: `documentNumber`와 표준 `Authorization` 헤더로 하나의 GET.
- **구조화된 응답**: 출처가 제공하는 경우 이름 배열과 현지 문자 필드.
- **Verifik 인증**: 성공 응답에 감사 추적을 위한 `signature` 블록 포함 가능.

## 컴플라이언스 및 보안

HTTPS만 사용하세요(위 URL은 TLS로 보호됨). 토큰을 안전하게 저장하고 API 키를 교체하며, 선거·신원 데이터에 대해 관할권의 개인정보 보호 규칙을 따르세요. Verifik 플랫폼은 고가용성과 모니터링된 접근을 위해 설계되었습니다.

## Verifik 소개

Verifik는 여러 국가에서 신원, 컴플라이언스, 사기 방지 API를 제공하며, 단일 통합 모델로 공식·권위 있는 데이터 소스에 애플리케이션을 연결합니다.
