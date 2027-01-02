# 콜롬비아 — 사법 공고

> 날짜 범위, 법원, 지역, 분류 또는 radicado로 Rama Judicial 절차 공고를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/colombia-judicial-publicaciones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/publicaciones`

fromDate와 toDate는 필수입니다. 선택 필터: courtCode, department, city, category, radicado, page.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fromDate` | `string` | Yes | — | 시작일, YYYY-MM-DD. Example: `2026-12-01`. |
| `toDate` | `string` | Yes | — | 종료일, YYYY-MM-DD. Example: `2026-12-05`. |
| `courtCode` | `string` | No | — | 선택 12자리 법원 코드. Example: `520013110004`. |
| `department` | `string` | No | — | 선택 지역 필터. Example: `NARIÑO`. |
| `city` | `string` | No | — | 선택 도시 필터. Example: `PASTO`. |
| `category` | `string` | No | — | 선택 분류 이름 또는 숫자 id. Example: `Edictos`. |
| `radicado` | `string` | No | — | 선택 23자리 radicado. 법원을 좁히고 일치하는 공고만 남깁니다. Example: `11001999900120260012300`. |
| `page` | `string` | No | — | 결과 페이지. Example: `1`. |

### Example Query

```json
{
  "fromDate": "2026-12-01",
  "toDate": "2026-12-05",
  "courtCode": "520013110004"
}
```

### Sample Responses

#### 200 있음

공고를 찾았습니다.

```json
{
  "data": {
    "found": true,
    "publications": [
      {
        "id": "289365682",
        "title": "Notificacion por Estado No.172",
        "category": "Notificaciones por Estados",
        "department": "NARIÑO",
        "city": "PASTO",
        "court": "520013110004 - JUZGADO DEMO",
        "courtCode": "520013110004",
        "publicationDate": "2026-12-05",
        "detailUrl": "https://example.com/publicaciones/289365682",
        "documents": [
          "https://example.com/documents/demo.pdf"
        ],
        "processRefs": [
          "2026-00373"
        ],
        "radicados": [
          "52001311000420260037300"
        ]
      }
    ],
    "pagination": {
      "from": 1,
      "to": 1,
      "total": 1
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

일치하는 공고가 없습니다.

```json
{
  "data": {
    "found": false,
    "publications": [],
    "pagination": {
      "from": 0,
      "to": 0,
      "total": 0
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
  "message": "\"fromDate\" is required"
}
```

#### 409 분류

알 수 없는 분류.

```json
{
  "code": "Conflict",
  "message": "unknown_category"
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

이 엔드포인트는 절차 공고를 조회합니다. 각 행에는 고정 id, 분류, 법원, 공고일, 문서 링크, 첨부 PDF에서 읽은 사건 참조가 포함될 수 있습니다. 상세와 PDF는 페이지의 처음 10건에 채워집니다.

실시간 조회가 성공하면 **$0.10**가 청구됩니다. 실패하거나 결과가 없는 조회는 청구되지 않습니다.

### 엔드포인트

```http
GET https://api.verifik.co/v2/co/rama/publicaciones
```

일치하는 공고가 없으면 HTTP 200과 `found: false`입니다. 알 수 없는 분류는 409 `unknown_category`입니다.

### 헤더

| 매개변수 | 값 | 설명 |
| --- | --- | --- |
| Accept | `application/json` | 응답 형식입니다. |
| Authorization | `Bearer <token>` | 클라이언트 JWT입니다. |

### 매개변수

| 매개변수 | 유형 | 필수 | 설명 | 예시 |
| --- | --- | --- | --- | --- |
| `fromDate` | string | 예 | YYYY-MM-DD. | `2026-12-01` |
| `toDate` | string | 예 | YYYY-MM-DD. | `2026-12-05` |
| `courtCode` | string | 아니요 | 12자리 법원 코드. | `520013110004` |
| `department` | string | 아니요 | 지역 이름. | `NARIÑO` |
| `city` | string | 아니요 | 도시 이름. | `PASTO` |
| `category` | string | 아니요 | 분류 이름 또는 id. | `Edictos` |
| `radicado` | string | 아니요 | 23자리 radicado. | `11001999900120260012300` |
| `page` | string | 아니요 | 페이지 번호. | `1` |

### 요청

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/publicaciones", {
	params: {"fromDate":"2026-12-01","toDate":"2026-12-05","courtCode":"520013110004"},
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

url = "https://api.verifik.co/v2/co/rama/publicaciones"
params = {"fromDate":"2026-12-01","toDate":"2026-12-05","courtCode":"520013110004"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/publicaciones?fromDate=2026-12-01&toDate=2026-12-05&courtCode=520013110004" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### 응답

#### 200 있음

```json
{
  "data": {
    "found": true,
    "publications": [
      {
        "id": "289365682",
        "title": "Notificacion por Estado No.172",
        "category": "Notificaciones por Estados",
        "department": "NARIÑO",
        "city": "PASTO",
        "court": "520013110004 - JUZGADO DEMO",
        "courtCode": "520013110004",
        "publicationDate": "2026-12-05",
        "detailUrl": "https://example.com/publicaciones/289365682",
        "documents": [
          "https://example.com/documents/demo.pdf"
        ],
        "processRefs": [
          "2026-00373"
        ],
        "radicados": [
          "52001311000420260037300"
        ]
      }
    ],
    "pagination": {
      "from": 1,
      "to": 1,
      "total": 1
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
    "publications": [],
    "pagination": {
      "from": 0,
      "to": 0,
      "total": 0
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
  "message": "\"fromDate\" is required"
}
```

#### 409 분류

```json
{
  "code": "Conflict",
  "message": "unknown_category"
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

샌드박스는 출처를 호출하지 않고 샘플 공고 1건을 반환합니다. `fromDate`와 `toDate`는 여전히 필수입니다.

### 참고

- 날짜는 YYYY-MM-DD여야 합니다.
- 알려진 분류에는 Edictos, Notificaciones por Estados, Sentencias, Traslados especiales y ordinarios가 있습니다.
- 23자리 radicado는 courtCode 없이 보낼 수 있으며, 앞 12자리를 법원 코드로 사용합니다.
- 가격: 성공한 실시간 조회당 $0.10.
