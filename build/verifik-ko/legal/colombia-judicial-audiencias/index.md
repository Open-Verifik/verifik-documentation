# 콜롬비아 — radicado 재판 기일

> 23자리 radicado의 Rama Judicial 기일을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/colombia-judicial-audiencias/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/audiencias`

23자리 radicado를 보내세요. page는 선택입니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `radicado` | `string` | Yes | — | 23자리 radicado. Example: `11001999900120260012300`. |
| `page` | `string` | No | — | 결과 페이지. 페이지 크기는 20입니다. Example: `1`. |

### Example Query

```json
{
  "radicado": "11001999900120260012300"
}
```

### Sample Responses

#### 200 있음

기일을 찾았습니다.

```json
{
  "data": {
    "found": true,
    "radicado": "11001999900120260012300",
    "hearings": [
      {
        "id": "2026-100001",
        "radicado": "11001999900120260012300",
        "hearingType": "Libre",
        "status": "Programada",
        "scheduledAt": "2026-11-26T11:30:00",
        "startTime": "11:30",
        "courtCode": "110019999001",
        "court": "Juzgado demo",
        "city": "BOGOTÁ",
        "department": "BOGOTÁ",
        "room": "Sala 1",
        "platform": "Videoconferencia",
        "joinUrl": "https://example.com/hearings/demo",
        "recordingUrl": null,
        "notes": null
      }
    ],
    "pagination": {
      "page": 1,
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

일치하는 기일이 없습니다.

```json
{
  "data": {
    "found": false,
    "radicado": "11001999900120260012300",
    "hearings": [],
    "pagination": {
      "page": 1,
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

이 엔드포인트는 한 radicado의 기일을 상태, 일정, 법원, 호실, 가능한 경우 공개 접속 또는 녹화 링크와 함께 반환합니다. 신청인 연락처는 제외됩니다. 법원 일정은 [기일 일정](/verifik-ko/legal/colombia-judicial-audiencias-agenda)을 사용하세요.

실시간 조회가 성공하면 **$0.10**가 청구됩니다. 실패하거나 결과가 없는 조회는 청구되지 않습니다.

### 엔드포인트

```http
GET https://api.verifik.co/v2/co/rama/audiencias
```

기일이 없으면 HTTP 200과 `found: false`입니다.

### 헤더

| 매개변수 | 값 | 설명 |
| --- | --- | --- |
| Accept | `application/json` | 응답 형식입니다. |
| Authorization | `Bearer <token>` | 클라이언트 JWT입니다. |

### 매개변수

| 매개변수 | 유형 | 필수 | 설명 | 예시 |
| --- | --- | --- | --- | --- |
| `radicado` | string | 예 | 23자리 radicado. | `11001999900120260012300` |
| `page` | string | 아니요 | 페이지 번호. | `1` |

### 요청

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/audiencias", {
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

url = "https://api.verifik.co/v2/co/rama/audiencias"
params = {"radicado":"11001999900120260012300"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/audiencias?radicado=11001999900120260012300" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### 응답

#### 200 있음

```json
{
  "data": {
    "found": true,
    "radicado": "11001999900120260012300",
    "hearings": [
      {
        "id": "2026-100001",
        "radicado": "11001999900120260012300",
        "hearingType": "Libre",
        "status": "Programada",
        "scheduledAt": "2026-11-26T11:30:00",
        "startTime": "11:30",
        "courtCode": "110019999001",
        "court": "Juzgado demo",
        "city": "BOGOTÁ",
        "department": "BOGOTÁ",
        "room": "Sala 1",
        "platform": "Videoconferencia",
        "joinUrl": "https://example.com/hearings/demo",
        "recordingUrl": null,
        "notes": null
      }
    ],
    "pagination": {
      "page": 1,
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
    "radicado": "11001999900120260012300",
    "hearings": [],
    "pagination": {
      "page": 1,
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

샌드박스는 유효한 23자리 radicado에 대해 샘플 기일 1건을 반환합니다.

### 참고

- `radicado`는 정확히 23자리여야 합니다.
- 가격: 성공한 실시간 조회당 $0.10.
- 법원 일정: [기일 일정](/verifik-ko/legal/colombia-judicial-audiencias-agenda).
