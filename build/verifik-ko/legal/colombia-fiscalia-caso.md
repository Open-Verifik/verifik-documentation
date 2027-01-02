# 콜롬비아 — Fiscalía 사건 조회

> 형사 사건 번호로 공개 Fiscalía 사건을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/colombia-fiscalia-caso/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fiscalia/caso`

21자리 또는 23자리 registrationNumber를 보내세요.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `registrationNumber` | `string` | Yes | — | 형사 사건 번호, 21자리 또는 23자리. Example: `11001999900020260012345`. |

### Example Query

```json
{
  "registrationNumber": "11001999900020260012345"
}
```

### Sample Responses

#### 200

공개 사건을 찾았습니다.

```json
{
  "data": {
    "caseId": "1001",
    "registrationNumber": "11001999900020260012345",
    "status": "ACTIVO",
    "stage": "INDAGACIÓN",
    "law": "Ley 906",
    "office": "FISCALÍA DEMO",
    "unit": "UNIDAD DEMO",
    "section": "DIRECCIÓN SECCIONAL DEMO",
    "department": "CUNDINAMARCA",
    "city": "BOGOTÁ",
    "assignedAt": "2026-01-10",
    "factsDate": "2026-01-02",
    "factsDepartment": "CUNDINAMARCA",
    "factsCity": "BOGOTÁ",
    "lastAction": "ACTUACIÓN DEMO",
    "lastActionAt": "2026-06-01",
    "lastActionRegisteredAt": "2026-06-02",
    "offences": [
      {
        "offence": "DELITO DEMO",
        "qualifier": "NINGUNO",
        "status": "ACTIVO",
        "flag": "SI"
      }
    ],
    "actions": [
      {
        "date": "01-JAN-26",
        "name": "ACTUACIÓN DEMO"
      }
    ]
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

기록을 찾지 못했습니다.

```json
{
  "code": "NotFound",
  "message": "not_found"
}
```

#### 409 매개변수

매개변수가 없거나 잘못되었습니다.

```json
{
  "code": "MissingParameter",
  "message": "\"registrationNumber\" is required"
}
```

#### 409 출처

출처를 사용할 수 없습니다.

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 402 크레딧

크레딧이 부족합니다.

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

이 엔드포인트는 공개 형사 사건의 상태, 단계, 법률, 관서, 단위, 위치, 죄명, 조치를 반환합니다. 공개되지 않는 사건은 사건 필드 없이 404를 반환합니다.

실시간 조회가 성공하면 **$0.10**가 청구됩니다. 실패하거나 결과가 없는 조회는 청구되지 않습니다.

### 엔드포인트

```http
GET https://api.verifik.co/v2/co/fiscalia/caso
```

공개 사건이 있으면 사건 기록을 반환합니다. 없거나 비공개인 사건은 404 `not_found`입니다.

### 헤더

| 매개변수 | 값 | 설명 |
| --- | --- | --- |
| Accept | `application/json` | 응답 형식입니다. |
| Authorization | `Bearer <token>` | 클라이언트 JWT입니다. |

### 매개변수

| 매개변수 | 유형 | 필수 | 설명 | 예시 |
| --- | --- | --- | --- | --- |
| `registrationNumber` | string | 예 | 21자리 또는 23자리. | `11001999900020260012345` |

### 요청

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/fiscalia/caso", {
	params: {"registrationNumber":"11001999900020260012345"},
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

url = "https://api.verifik.co/v2/co/fiscalia/caso"
params = {"registrationNumber":"11001999900020260012345"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/fiscalia/caso?registrationNumber=11001999900020260012345" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### 응답

#### 200

```json
{
  "data": {
    "caseId": "1001",
    "registrationNumber": "11001999900020260012345",
    "status": "ACTIVO",
    "stage": "INDAGACIÓN",
    "law": "Ley 906",
    "office": "FISCALÍA DEMO",
    "unit": "UNIDAD DEMO",
    "section": "DIRECCIÓN SECCIONAL DEMO",
    "department": "CUNDINAMARCA",
    "city": "BOGOTÁ",
    "assignedAt": "2026-01-10",
    "factsDate": "2026-01-02",
    "factsDepartment": "CUNDINAMARCA",
    "factsCity": "BOGOTÁ",
    "lastAction": "ACTUACIÓN DEMO",
    "lastActionAt": "2026-06-01",
    "lastActionRegisteredAt": "2026-06-02",
    "offences": [
      {
        "offence": "DELITO DEMO",
        "qualifier": "NINGUNO",
        "status": "ACTIVO",
        "flag": "SI"
      }
    ],
    "actions": [
      {
        "date": "01-JAN-26",
        "name": "ACTUACIÓN DEMO"
      }
    ]
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "not_found"
}
```

#### 409 매개변수

```json
{
  "code": "MissingParameter",
  "message": "\"registrationNumber\" is required"
}
```

#### 409 출처

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 402 크레딧

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

## 샌드박스

샌드박스 토큰은 아래 고정 응답을 반환하며 크레딧을 차감하지 않습니다. 요청 검증은 그대로 적용됩니다.

| 시나리오 | 매개변수 | 결과 |
| --- | --- | --- |
| 예시 | `registrationNumber=11001999900020260012345` | 샘플 사건과 함께 200 |
| 없음 | `registrationNumber=11001999900020260012404` | 샌드박스 예시가 404로 끝나 404 |
| 잘못된 길이 | `registrationNumber=123` | 409 `MissingParameter` |

### 참고

- `registrationNumber`는 21자리 또는 23자리여야 합니다.
- 비공개 사건은 없는 사건과 같은 404를 반환합니다.
- 가격: 성공한 실시간 조회당 $0.10.
