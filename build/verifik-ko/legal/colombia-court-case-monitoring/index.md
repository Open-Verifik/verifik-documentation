# 콜롬비아 — 사법 사건 포트폴리오 모니터링

> 사법 사건 포트폴리오를 만들고, radicado 또는 당사자 항목을 추가하고, 점검을 실행하고, 변경 웹훅을 받습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/colombia-court-case-monitoring/

### Endpoint

**POST** `https://api.verifik.co/v2/court-monitoring/portfolios`

포트폴리오를 만든 뒤 항목을 추가하세요. 활성 사건당 UTC 월 $0.10가 청구됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 포트폴리오 이름. Example: `Cartera demo`. |
| `scheduleHours` | `number` | No | — | 자동 점검 간격(시간). 최소 1. 기본값 24. |
| `active` | `boolean` | No | — | 기본값 true. 비활성 포트폴리오는 청구되지 않습니다. |

항목 경로는 다른 본문을 사용합니다. radicado 항목은 type=radicado와 20-25자리 radicado를 보냅니다. subject 항목은 type=subject, documentType, documentNumber를 보냅니다.

### Example Request Body

```json
{
  "name": "Cartera demo",
  "scheduleHours": 24,
  "active": true
}
```

### Sample Responses

#### 200 생성

포트폴리오가 생성되었습니다.

```json
{
  "data": {
    "_id": "674f9e2b1d8c3a001f4b9012",
    "name": "Cartera demo",
    "scheduleHours": 24,
    "active": true,
    "client": "674f9e2b1d8c3a001f4b9001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 점검

점검 요약.

```json
{
  "data": {
    "checked": 1,
    "changes": 1,
    "failed": 0
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 403

플로 토큰과 클라이언트 범위 누락은 거부됩니다.

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404

이 계정에서 포트폴리오를 찾지 못했습니다.

```json
{
  "code": "NotFound",
  "message": "portfolio_not_found"
}
```

#### 409 이름

포트폴리오 이름이 없습니다.

```json
{
  "code": "Conflict",
  "message": "missing_name"
}
```

사법 모니터링은 radicado 또는 당사자 포트폴리오를 감시합니다. 포트폴리오 생성은 청구하지 않습니다. 활성 포트폴리오에 사건을 추가하면 현재 UTC 월에 **$0.10**가 청구됩니다. 같은 사건은 이후 각 UTC 월의 첫 스케줄러 실행에서 한 번 더 청구됩니다. 조회, 변경 조회, 점검은 호출당 추가 요금이 없습니다. 점검은 이번 달에 이미 청구된 사건을 최대 25건까지 확인합니다. 이 경로는 계정 소유자 토큰이 필요합니다.

### 엔드포인트

```http
POST https://api.verifik.co/v2/court-monitoring/portfolios
```

관련 경로: `GET /v2/court-monitoring/portfolios`, `GET /v2/court-monitoring/portfolios/:id`, `POST /v2/court-monitoring/portfolios/:id/items`, `GET /v2/court-monitoring/portfolios/:id/changes?since=`, `POST /v2/court-monitoring/portfolios/:id/sweep`.

### 헤더

| 매개변수 | 값 | 설명 |
| --- | --- | --- |
| Accept | `application/json` | 응답 형식입니다. |
| Authorization | `Bearer <token>` | 클라이언트 JWT입니다. |

### 매개변수

| 매개변수 | 유형 | 필수 | 설명 | 예시 |
| --- | --- | --- | --- | --- |
| `name` | string | 예 | 포트폴리오 이름. | `Cartera demo` |
| `scheduleHours` | number | 아니요 | 점검 간격(시간). | `24` |
| `active` | boolean | 아니요 | 포트폴리오 활성 여부. | `true` |

### 요청

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.post("https://api.verifik.co/v2/court-monitoring/portfolios", {"name":"Cartera demo","scheduleHours":24,"active":true}, {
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

r = requests.post("https://api.verifik.co/v2/court-monitoring/portfolios", json={"name":"Cartera demo","scheduleHours":24,"active":True}, headers={"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"})
print(r.json())
```

#### cURL

```bash
curl -sS -X POST "https://api.verifik.co/v2/court-monitoring/portfolios" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Cartera demo","scheduleHours":24,"active":true}'
```

### 응답

#### 200 생성

```json
{
  "data": {
    "_id": "674f9e2b1d8c3a001f4b9012",
    "name": "Cartera demo",
    "scheduleHours": 24,
    "active": true,
    "client": "674f9e2b1d8c3a001f4b9001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 점검

```json
{
  "data": {
    "checked": 1,
    "changes": 1,
    "failed": 0
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 403

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "portfolio_not_found"
}
```

#### 409 이름

```json
{
  "code": "Conflict",
  "message": "missing_name"
}
```

#### 409 항목

```json
{
  "code": "Conflict",
  "message": "invalid_radicado"
}
```

## 샌드박스

이 모니터링 경로에는 별도 샌드박스 예시가 없습니다. 샌드박스 토큰은 인증되지만 컨트롤러가 샘플 포트폴리오로 전환하지 않습니다.

### 참고

- 요금: 모니터링 중인 활성 사건당 UTC 월 $0.10.
- radicado 항목은 20-25자리가 필요합니다. subject 항목은 documentType과 documentNumber가 필요합니다.
- 첫 성공 스냅샷은 변경을 보내지 않습니다. 이후 새 소송 행위는 `court_monitoring.case.new_action`을 보냅니다. 당사자의 이후 새 사건은 `court_monitoring.subject.new_case`를 보냅니다.
- 출처 조회 실패는 변경 없음이 아니라 `court_monitoring.item.check_failed`로 저장되고 전송됩니다.
- 웹훅 본문: `{ "type": "court_monitoring.case.new_action", "object": { "radicado": "...", "previousActionId": "...", "lastActionId": "..." } }`.
- 항목 추가 중 월 청구가 실패하면 방금 추가한 항목이 삭제됩니다.
