# 🇨🇴 콜롬비아 — 사법 절차

> 문서 또는 당사자 이름으로 콜롬비아 법원 사건 목록을 조회하고, 법원 및 진행 필터를 선택적으로 사용합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/colombian-legal-processes/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/procesos`

Rama Judicial 사건은 documentType + documentNumber 또는 name + personType 중 한 그룹으로 검색합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Conditional | — | CC 또는 NIT. documentNumber와 함께 필요합니다. |
| `documentNumber` | `string` | Conditional | — | 문서 또는 NIT 번호. documentType과 함께 필요합니다. Example: `10000001`. |
| `name` | `string` | Conditional | — | 당사자 이름, 최소 3자. personType과 함께 필요합니다. 문서 그룹과 함께 보내지 마세요. Example: `Mateo Verifik`. |
| `personType` | `string` | Conditional | — | 자연인은 nat, 법인은 jur. name과 함께 필요합니다. |
| `courtCode` | `string` | No | — | 선택 법원 코드 필터. Example: `110019999001`. |
| `onlyActive` | `string` | No | — | true 또는 false. true이면 진행 중 사건만. |
| `page` | `string` | No | — | 결과 페이지. 숫자만. Example: `1`. |
| `activeWithinDays` | `string` | No | — | 최근 조치일이 이 일수 이내인 사건만 남깁니다. Example: `30`. |

documentType + documentNumber 또는 name + personType 중 하나만 보내세요. 선택 필터: courtCode, onlyActive, page, activeWithinDays.

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

사건을 찾았습니다.

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [
      {
        "idProceso": "90010001",
        "idConexion": "262",
        "llaveProceso": "11001999900120260012300",
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "departamento": "BOGOTÁ",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        },
        "esPrivado": false
      }
    ],
    "pagination": {
      "records": "1",
      "recordsPerPage": "20",
      "pages": "1",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 빈 목록

일치하는 사건이 없습니다. 목록이 비어 있습니다.

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [],
    "pagination": {
      "records": "0",
      "recordsPerPage": "20",
      "pages": "0",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 매개변수

매개변수가 없거나 섞였거나 잘못되었습니다.

```json
{
  "code": "MissingParameter",
  "message": "missing documentType, documentNumber"
}
```

#### 409 이름 조회

문서에서 당사자 이름을 확인하지 못했습니다.

```json
{
  "code": "Conflict",
  "message": "name_lookup_failed"
}
```

#### 409 범위 초과

이름이 법원 검색이 반환하는 한도보다 많은 기록과 일치합니다.

```json
{
  "code": "Conflict",
  "message": "too_much_information_to_process"
}
```

이 엔드포인트는 개인 또는 법인의 사법 사건 목록을 반환합니다. CC 또는 NIT가 있으면 문서 그룹을 사용하세요. 당사자 이름을 이미 알고 있으면 이름 그룹을 사용하세요. 반환된 `idProceso` 또는 `llaveProceso`는 [사건 상세](/verifik-ko/legal/retrieve-details-of-a-legal-process-by-number)에서 이어서 조회합니다.

실시간 조회가 성공하면 **$0.30**가 청구됩니다. 실패하거나 결과가 없는 조회는 청구되지 않습니다.

## 입력 옵션

옵션 그룹은 하나만 보내세요. 같은 요청에 두 그룹을 함께 넣지 마세요.

### 옵션 A: 문서

- `documentType`: `CC` 또는 `NIT`
- `documentNumber`

### 옵션 B: 이름

- `name` (최소 3자)
- `personType`: `nat` 또는 `jur`

### 선택 필터. 어느 옵션과도 함께 사용할 수 있습니다

- `courtCode`, `onlyActive`, `page`, `activeWithinDays`

### 엔드포인트

```http
GET https://api.verifik.co/v2/co/rama/procesos
```

성공한 호출은 조회 대상, 사건 목록, 페이지 정보를 반환합니다. 빈 목록도 HTTP 200입니다. 문서로 이름을 확인할 수 없으면 빈 목록 대신 409 `name_lookup_failed`를 반환합니다.

### 헤더

| 매개변수 | 값 | 설명 |
| --- | --- | --- |
| Accept | `application/json` | 응답 형식입니다. |
| Authorization | `Bearer <token>` | 클라이언트 JWT입니다. |

### 매개변수

| 매개변수 | 유형 | 필수 | 설명 | 예시 |
| --- | --- | --- | --- | --- |
| `documentType` | string | 조건부 | CC 또는 NIT. documentNumber와 함께 사용. | `CC` |
| `documentNumber` | string | 조건부 | 옵션 A의 문서 번호. | `10000001` |
| `name` | string | 조건부 | 옵션 B의 당사자 이름, 최소 3자. | `Mateo Verifik` |
| `personType` | string | 조건부 | nat 또는 jur. name과 함께 필수. | `nat` |
| `courtCode` | string | 아니요 | 선택 법원 필터. | `110019999001` |
| `onlyActive` | string | 아니요 | true 또는 false. | `true` |
| `page` | string | 아니요 | 페이지 번호. | `1` |
| `activeWithinDays` | string | 아니요 | 최근 조치 일수. | `30` |

### 요청

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/procesos", {
	params: {"documentType":"CC","documentNumber":"10000001"},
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

url = "https://api.verifik.co/v2/co/rama/procesos"
params = {"documentType":"CC","documentNumber":"10000001"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/procesos?documentType=CC&documentNumber=10000001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### 응답

#### 200

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [
      {
        "idProceso": "90010001",
        "idConexion": "262",
        "llaveProceso": "11001999900120260012300",
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "departamento": "BOGOTÁ",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        },
        "esPrivado": false
      }
    ],
    "pagination": {
      "records": "1",
      "recordsPerPage": "20",
      "pages": "1",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 빈 목록

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [],
    "pagination": {
      "records": "0",
      "recordsPerPage": "20",
      "pages": "0",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 매개변수

```json
{
  "code": "MissingParameter",
  "message": "missing documentType, documentNumber"
}
```

#### 409 이름 조회

```json
{
  "code": "Conflict",
  "message": "name_lookup_failed"
}
```

#### 409 범위 초과

```json
{
  "code": "Conflict",
  "message": "too_much_information_to_process"
}
```

#### 409 출처

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 409 시간 초과

```json
{
  "code": "Conflict",
  "message": "timeout_data_source"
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
| 예시 목록 | `documentType=CC`, `documentNumber=10000001` | 샘플 목록과 함께 200 |
| 이름 그룹 | `name=Mateo Verifik`, `personType=nat` | 예시 200 |
| 그룹 없음 | 두 그룹 모두 생략 | 409 `MissingParameter` |

### 참고

- 입력 그룹은 하나만 보내세요. 문서와 이름을 섞으면 409입니다.
- `documentType`은 `CC` 또는 `NIT`여야 합니다.
- 일치 항목이 없으면 HTTP 200과 `list: []`입니다.
- [사건 상세](/verifik-ko/legal/retrieve-details-of-a-legal-process-by-number)에는 `idProceso`를 사용하세요.
- 가격: 성공한 실시간 조회당 $0.30.
