# 콜롬비아 — radicado로 사건 조회

> 20-25자리 radicado에 등록된 Rama Judicial 사건을 모두 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/colombia-judicial-radicado/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/radicado`

20-25자리 radicado를 보내세요. 선택 필터: onlyActive, page.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `radicado` | `string` | Yes | — | 20-25자리 radicado. 숫자만. Example: `11001999900120260012300`. |
| `onlyActive` | `string` | No | — | true 또는 false. true이면 진행 중 사건만. |
| `page` | `string` | No | — | 결과 페이지. Example: `1`. |

### Example Query

```json
{
  "radicado": "11001999900120260012300"
}
```

### Sample Responses

#### 200

해당 radicado에 등록된 사건.

```json
{
  "data": {
    "found": true,
    "pagination": {
      "page": "1",
      "pages": "1",
      "records": "1",
      "recordsPerPage": "20"
    },
    "processes": [
      {
        "departamento": "BOGOTÁ",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "esPrivado": false,
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "idConexion": "180",
        "idProceso": "90010001",
        "llaveProceso": "11001999900120260012300",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        }
      }
    ],
    "radicado": "11001999900120260012300"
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
  "message": "No registra información en Procesos Judiciales."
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

이 엔드포인트는 하나의 radicado에 등록된 모든 사건을 `idProceso`, `esPrivado`와 함께 반환합니다. `idProceso`는 [사건 상세](/verifik-ko/legal/retrieve-details-of-a-legal-process-by-number)에 사용하세요.

실시간 조회가 성공하면 **$0.10**가 청구됩니다. 실패하거나 결과가 없는 조회는 청구되지 않습니다.

### 엔드포인트

```http
GET https://api.verifik.co/v2/co/rama/radicado
```

일치하면 `found: true`, 사건 목록, 페이지 정보를 반환합니다. 사건이 없는 radicado는 404입니다.

### 헤더

| 매개변수 | 값 | 설명 |
| --- | --- | --- |
| Accept | `application/json` | 응답 형식입니다. |
| Authorization | `Bearer <token>` | 클라이언트 JWT입니다. |

### 매개변수

| 매개변수 | 유형 | 필수 | 설명 | 예시 |
| --- | --- | --- | --- | --- |
| `radicado` | string | 예 | 20-25자리 radicado. | `11001999900120260012300` |
| `onlyActive` | string | 아니요 | true 또는 false. | `true` |
| `page` | string | 아니요 | 페이지 번호. | `1` |

### 요청

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/radicado", {
	params: {"radicado":"11001999900120260012300"},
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

url = "https://api.verifik.co/v2/co/rama/radicado"
params = {"radicado":"11001999900120260012300"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/radicado?radicado=11001999900120260012300" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### 응답

#### 200

```json
{
  "data": {
    "found": true,
    "pagination": {
      "page": "1",
      "pages": "1",
      "records": "1",
      "recordsPerPage": "20"
    },
    "processes": [
      {
        "departamento": "BOGOTÁ",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "esPrivado": false,
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "idConexion": "180",
        "idProceso": "90010001",
        "llaveProceso": "11001999900120260012300",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        }
      }
    ],
    "radicado": "11001999900120260012300"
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
  "message": "No registra información en Procesos Judiciales."
}
```

#### 409 매개변수

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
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
| 예시 | `radicado=11001999900120260012300` | 샘플 사건 1건과 함께 200 |
| 잘못된 radicado | `radicado=123` | 409 `MissingParameter` |

### 참고

- `radicado`는 20-25자리여야 합니다.
- 비공개 사건은 `esPrivado: true`로 포함됩니다.
- 가격: 성공한 실시간 조회당 $0.10.
- [사건 상세](/verifik-ko/legal/retrieve-details-of-a-legal-process-by-number)로 기록을 여세요.
