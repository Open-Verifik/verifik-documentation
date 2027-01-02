# 콜롬비아 — TYBA 사건 검색

> 문서 유형과 번호로 TYBA 사법 사건을 검색하고, 선택적으로 페이지 상세를 가져옵니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/colombia-tyba-procesos/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/tyba/procesos`

documentType과 documentNumber를 보내세요. 선택: page, includeDetail, radicado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC, NIT, CE, TI, PA, RC, PEP 또는 PPT. |
| `documentNumber` | `string` | Yes | — | 문서 번호, 최대 15자. Example: `10000001`. |
| `page` | `string` | No | — | 결과 페이지. 페이지당 최대 100행. |
| `includeDetail` | `string` | No | — | true 또는 false. true이면 당사자와 조치를 위해 radicado도 보내세요. |
| `radicado` | `string` | No | — | 요청한 페이지에 있는 23자리 radicado. Example: `05001999900020060014800`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200 있음

사건을 찾았습니다.

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 상세

includeDetail이 당사자와 조치를 반환했습니다.

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": {
      "radicado": "05001999900020060014800",
      "caseType": "Ordinario",
      "caseClass": "Conflicto de Competencia",
      "department": "ANTIOQUIA",
      "city": "MEDELLIN",
      "court": "TRIBUNAL DEMO",
      "subjects": [
        {
          "role": "Demandante",
          "summoned": "No",
          "documentType": "CC",
          "documentNumber": "10000001",
          "name": "MATEO VERIFIK",
          "registeredAt": "2026-01-15"
        }
      ],
      "actions": [
        {
          "cycle": "1",
          "actionType": "AUTO",
          "actionDate": "2026-02-01",
          "registeredAt": "2026-02-02"
        }
      ]
    },
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 없음

이 페이지에 사건이 없습니다.

```json
{
  "data": {
    "found": false,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 0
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

매개변수가 없거나 잘못되었습니다.

```json
{
  "code": "MissingParameter",
  "message": "\"documentNumber\" is required"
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

이 엔드포인트는 한 문서의 TYBA 사건 한 페이지를 반환합니다. 비공개 행은 `private: true`로 포함되며 상세를 열 수 없습니다. `includeDetail=true`이고 `radicado`가 해당 페이지의 공개 행이면 당사자와 조치도 반환됩니다. 그 radicado가 없거나 비공개이면 `detail`은 null입니다.

실시간 조회가 성공하면 **$0.15**가 청구됩니다. 실패하거나 결과가 없는 조회는 청구되지 않습니다.

### 엔드포인트

```http
GET https://api.verifik.co/v2/co/rama/tyba/procesos
```

행이 없는 페이지는 HTTP 200과 `found: false`입니다. 결과가 많으면 여러 페이지가 될 수 있으니 한 번에 한 페이지만 요청하세요.

### 헤더

| 매개변수 | 값 | 설명 |
| --- | --- | --- |
| Accept | `application/json` | 응답 형식입니다. |
| Authorization | `Bearer <token>` | 클라이언트 JWT입니다. |

### 매개변수

| 매개변수 | 유형 | 필수 | 설명 | 예시 |
| --- | --- | --- | --- | --- |
| `documentType` | string | 예 | CC, NIT, CE, TI, PA, RC, PEP 또는 PPT. | `CC` |
| `documentNumber` | string | 예 | 최대 15자. | `10000001` |
| `page` | string | 아니요 | 페이지 번호. | `1` |
| `includeDetail` | string | 아니요 | true 또는 false. | `true` |
| `radicado` | string | 조건부 | includeDetail이 true일 때 필요합니다. | `05001999900020060014800` |

### 요청

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/tyba/procesos", {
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

url = "https://api.verifik.co/v2/co/rama/tyba/procesos"
params = {"documentType":"CC","documentNumber":"10000001"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/tyba/procesos?documentType=CC&documentNumber=10000001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### 응답

#### 200 있음

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 상세

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": {
      "radicado": "05001999900020060014800",
      "caseType": "Ordinario",
      "caseClass": "Conflicto de Competencia",
      "department": "ANTIOQUIA",
      "city": "MEDELLIN",
      "court": "TRIBUNAL DEMO",
      "subjects": [
        {
          "role": "Demandante",
          "summoned": "No",
          "documentType": "CC",
          "documentNumber": "10000001",
          "name": "MATEO VERIFIK",
          "registeredAt": "2026-01-15"
        }
      ],
      "actions": [
        {
          "cycle": "1",
          "actionType": "AUTO",
          "actionDate": "2026-02-01",
          "registeredAt": "2026-02-02"
        }
      ]
    },
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 없음

```json
{
  "data": {
    "found": false,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 0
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
  "message": "\"documentNumber\" is required"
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

샌드박스는 공개 샘플 사건 1건을 반환하고, `includeDetail=true`여도 `detail`은 null입니다.

### 참고

- `documentType`은 CC, NIT, CE, TI, PA, RC, PEP, PPT 중 하나여야 합니다.
- `documentNumber`는 최대 15자입니다.
- 가격: 성공한 실시간 조회당 $0.15.
