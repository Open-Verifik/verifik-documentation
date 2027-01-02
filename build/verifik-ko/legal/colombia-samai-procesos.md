# 콜롬비아 — SAMAI 사건 검색

> 23자리 radicado와 기관 코드로 공개 SAMAI 행정 사건을 검색합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/colombia-samai-procesos/

### Endpoint

**GET** `https://api.verifik.co/v2/co/samai/procesos`

radicado와 corporacion을 보내세요. page는 선택입니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `radicado` | `string` | Yes | — | 23자리 radicado. Example: `11001999900020260022300`. |
| `corporacion` | `string` | Yes | — | SAMAI 목록의 기관 코드, 4-12자리. Example: `1100103`. |
| `page` | `string` | No | — | 결과 페이지. 페이지 크기는 10입니다. |

### Example Query

```json
{
  "radicado": "11001999900020260022300",
  "corporacion": "1100103"
}
```

### Sample Responses

#### 200

행정 사건을 찾았습니다.

```json
{
  "data": {
    "radicado": "11001999900020260022300",
    "corporacion": "1100103",
    "found": true,
    "processes": [
      {
        "radicado": "11001999900020260022300",
        "corporacion": "1100103",
        "despacho": "DESPACHO DEMO",
        "ponente": "PONENTE DEMO",
        "clase": "ACCIONES DE TUTELA",
        "asunto": "ASUNTO DEMO",
        "demandante": "MATEO VERIFIK",
        "demandado": "ENTIDAD DEMO",
        "fechaIngreso": "2026-03-01",
        "vigente": true,
        "esPrivado": false,
        "guid": "demo-guid-001"
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "total": 1,
      "pages": 1
    }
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
  "message": "No registra información en SAMAI."
}
```

#### 409 매개변수

매개변수가 없거나 잘못되었습니다.

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
}
```

#### 409 잘못된 조회

출처가 조회를 거부했습니다.

```json
{
  "code": "Conflict",
  "message": "invalid_samai_query"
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

이 엔드포인트는 공개 행정 사건을 검색합니다. `corporacion`은 [SAMAI 기관 목록](/verifik-ko/legal/colombia-samai-corporaciones)에서 가져오세요. 응답에는 법원, 당사자, 분류, 사건 내용, 접수일, 비공개 여부가 포함됩니다. 소송 행위는 반환되지 않습니다.

실시간 조회가 성공하면 **$0.10**가 청구됩니다. 실패하거나 결과가 없는 조회는 청구되지 않습니다.

### 엔드포인트

```http
GET https://api.verifik.co/v2/co/samai/procesos
```

일치하면 `found: true`와 페이지당 최대 10건을 반환합니다. 없으면 404입니다.

### 헤더

| 매개변수 | 값 | 설명 |
| --- | --- | --- |
| Accept | `application/json` | 응답 형식입니다. |
| Authorization | `Bearer <token>` | 클라이언트 JWT입니다. |

### 매개변수

| 매개변수 | 유형 | 필수 | 설명 | 예시 |
| --- | --- | --- | --- | --- |
| `radicado` | string | 예 | 23자리 radicado. | `11001999900020260022300` |
| `corporacion` | string | 예 | 4-12자리 기관 코드. | `1100103` |
| `page` | string | 아니요 | 페이지 번호. | `1` |

### 요청

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/samai/procesos", {
	params: {"radicado":"11001999900020260022300","corporacion":"1100103"},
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

url = "https://api.verifik.co/v2/co/samai/procesos"
params = {"radicado":"11001999900020260022300","corporacion":"1100103"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/samai/procesos?radicado=11001999900020260022300&corporacion=1100103" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### 응답

#### 200

```json
{
  "data": {
    "radicado": "11001999900020260022300",
    "corporacion": "1100103",
    "found": true,
    "processes": [
      {
        "radicado": "11001999900020260022300",
        "corporacion": "1100103",
        "despacho": "DESPACHO DEMO",
        "ponente": "PONENTE DEMO",
        "clase": "ACCIONES DE TUTELA",
        "asunto": "ASUNTO DEMO",
        "demandante": "MATEO VERIFIK",
        "demandado": "ENTIDAD DEMO",
        "fechaIngreso": "2026-03-01",
        "vigente": true,
        "esPrivado": false,
        "guid": "demo-guid-001"
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "total": 1,
      "pages": 1
    }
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
  "message": "No registra información en SAMAI."
}
```

#### 409 매개변수

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
}
```

#### 409 잘못된 조회

```json
{
  "code": "Conflict",
  "message": "invalid_samai_query"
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
| 예시 | `radicado=11001999900020260022300`, `corporacion=1100103` | 샘플 사건 1건과 함께 200 |
| 잘못된 radicado | `radicado=123` | 409 `MissingParameter` |

### 참고

- `radicado`와 `corporacion`은 필수입니다.
- 소송 행위는 포함되지 않습니다.
- 가격: 성공한 실시간 조회당 $0.10.
- [SAMAI 기관 목록](/verifik-ko/legal/colombia-samai-corporaciones)에서 코드를 확인하세요.
