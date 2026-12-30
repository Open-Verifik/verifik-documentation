# 사용량 API

> 일, 월, 엔드포인트, 국가 또는 비용 센터별 계정 요청 수와 비용, 월별 SmartCheck 가용성을 제공합니다. 사용량 조회는 크레딧을 소모하지 않습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/usage/

사용량 API는 계정의 요청 수, 성공한 요청 수, 비용을 반환합니다. 일, 월, 엔드포인트, 국가 또는 [비용 센터](/verifik-ko/resources/cost-centers)별로 합계를 묶고 같은 보고서를 CSV로 다운로드할 수 있습니다. 두 번째 엔드포인트는 목표 대비 월별 SmartCheck 가용성을 반환합니다.

보고서를 확인하기 전에 요청에 비용 센터를 연결하려면 [비용 센터를 사용량에 연결](/verifik-ko/resources/cost-centers#link-cost-centers-to-your-consumption)을 따르세요.

- 이 엔드포인트 호출은 **크레딧을 소모하지 않습니다**.
- 각 계정은 두 엔드포인트를 합쳐 **분당 60회** 요청할 수 있습니다.
- 날짜는 **UTC** 기준입니다. 보고서는 최대 **12개월**을 포함합니다.

## 사용량 조회

### 엔드포인트

```
GET https://api.verifik.co/v2/usage
```

### 헤더

| 이름          | 값              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| 인가 | `Bearer <token>`   |

### 매개변수

| 이름         | 유형    | 필수 | 설명                                                                                                                               |
| ------------ | ------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `startDate`  | string  | No       | 기간 시작(ISO 8601). 기본값은 `endDate` 30일 전입니다.                                                                       |
| `endDate`    | string  | No       | 기간 종료(ISO 8601). 기본값은 현재입니다. 기간은 12개월을 넘을 수 없습니다.                                                   |
| `groupBy`    | string  | No       | `day`, `month`, `endpoint`, `country` 또는 `costCenter`. 생략하면 그룹 대신 페이지로 나뉜 요청 행을 반환합니다.                      |
| `costCenter` | string  | No       | 비용 센터 ID 또는 비용 센터가 없는 요청의 경우 `none`.                                                                             |
| `status`     | string  | No       | `ok`, `failed`, or `timed-out`.                                                                                                           |
| `page`       | number  | No       | 페이지 번호이며 1부터 시작합니다.                                                                                                               |
| `limit`      | number  | No       | 페이지당 항목 수. 그룹: 기본 100, 최대 500. 요청 행(`groupBy` 없음): 기본 50, 최대 100.                                        |
| `format`     | string  | No       | `json`(기본값) 또는 `csv`. CSV 응답은 첨부 파일로 전송됩니다.                                                                   |

`country`는 호출한 엔드포인트의 ISO-2 코드입니다(`/v2/co/...`는 `CO`). 생체 인증처럼 국가와 관련 없는 엔드포인트는 `null`로 묶입니다.

### 요청

#### cURL

```bash
curl -G "https://api.verifik.co/v2/usage" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "startDate=2026-08-01T00:00:00Z" \
  --data-urlencode "endDate=2026-09-30T23:59:59Z" \
  --data-urlencode "groupBy=month"
```

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/usage", {
	headers: { Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
	params: {
		startDate: "2026-08-01T00:00:00Z",
		endDate: "2026-09-30T23:59:59Z",
		groupBy: "month",
	},
});

console.log(data.data.totals);
```

#### Python

```python
import os
import requests

response = requests.get(
    "https://api.verifik.co/v2/usage",
    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},
    params={
        "startDate": "2026-08-01T00:00:00Z",
        "endDate": "2026-09-30T23:59:59Z",
        "groupBy": "month",
    },
)

print(response.json()["data"]["totals"])
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/usage', [
  'headers' => ['Authorization' => 'Bearer ' . getenv('VERIFIK_TOKEN')],
  'query' => [
    'startDate' => '2026-08-01T00:00:00Z',
    'endDate' => '2026-09-30T23:59:59Z',
    'groupBy' => 'month',
  ],
]);

echo $response->getBody();
```

### 응답

#### 200

```json
{
	"data": {
		"startDate": "2026-08-01T00:00:00.000Z",
		"endDate": "2026-09-30T23:59:59.000Z",
		"groupBy": "month",
		"source": "apiRequests",
		"totals": { "totalRequests": 1075, "ok": 790, "failed": 285, "timedOut": 0, "costUSD": 240.75 },
		"groups": [
			{ "key": "2026-08", "totalRequests": 324, "ok": 210, "failed": 114, "timedOut": 0, "costUSD": 56.6 },
			{ "key": "2026-09", "totalRequests": 751, "ok": 580, "failed": 171, "timedOut": 0, "costUSD": 184.15 }
		],
		"page": 1,
		"limit": 100,
		"totalGroups": 2,
		"pages": 1
	}
}
```

#### 409

```json
{
	"code": "Conflict",
	"message": "date_range_exceeds_12_months"
}
```

#### 429

```json
{
	"code": "TooManyRequests",
	"message": "Usage API allows 60 requests per minute"
}
```

### 응답 필드

| 필드                | 설명                                                                                                                                         |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `source`             | 수치가 요청 로그에서 나온 경우 `apiRequests`. 기간에 요청 로그가 없어 청구 원장에서 합계를 가져온 경우 `credits`. |
| `totals`             | 전체 기간의 합계.                                                                                                                          |
| `groups[].key`       | 그룹 값: 날짜, 월, 엔드포인트 경로, ISO-2 국가 또는 비용 센터 ID.                                                                    |
| `groups[].ok`        | 결과를 반환한 요청.                                                                                                                    |
| `groups[].failed`    | 잘못된 입력과 기록 없음을 포함해 오류를 반환한 요청.                                                                     |
| `groups[].timedOut`  | 업스트림에서 시간 초과된 요청.                                                                                                             |
| `groups[].costUSD`   | 청구 금액. 성공한 요청만 청구되므로 실패하거나 시간 초과된 요청은 포함되지 않습니다.                                            |
| `groups[].costCenterCode`, `costCenterName` | `groupBy=costCenter`일 때 표시됩니다.                                                                                           |

`source`가 `credits`이면 청구 원장에는 청구된 호출만 기록되므로 `failed`, `timedOut` 같은 요청 단위 정보가 0일 수 있습니다.

### CSV 내보내기

같은 그룹을 파일로 다운로드하려면 `format=csv`를 추가하세요:

```bash
curl -G "https://api.verifik.co/v2/usage" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "groupBy=costCenter" \
  --data-urlencode "format=csv" \
  -o usage.csv
```

```
costCenter,costCenterCode,costCenterName,totalRequests,ok,failed,timedOut,costUSD
6acfbd5792451bac5d0a7eac,SPAIN-OPS,Spain operations,751,580,171,0,184.15
,,,42,30,12,0,8.4
```

마지막 행은 비용 센터가 없는 요청입니다. `groupBy`가 없으면 CSV는 요청마다 한 행이며 `createdAt`, `endpoint`, `code`, `status`, `statusCode`, `country`, `costCenter`, `cost`, `duration`을 포함합니다. `=`, `+`, `-`, `@`로 시작하는 셀에는 스프레드시트가 수식으로 실행하지 않도록 `'`를 앞에 붙입니다.

### 요청 한도 헤더

이 페이지의 사용량 엔드포인트(`/v2/usage…`)의 모든 응답에는 `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`(Unix 초)이 포함됩니다. 이 엔드포인트의 `429`에는 초 단위의 `Retry-After`도 포함됩니다. 다른 Verifik 엔드포인트는 모든 응답에 이 헤더를 보내지는 않습니다.

## 월간 가용성 조회

### 엔드포인트

```
GET https://api.verifik.co/v2/usage/availability
```

계정의 SmartCheck 가용성을 역월(UTC)별로, 서비스별 세부 내역과 함께 반환합니다. 이번 달은 `partial: true`로 표시되며 월중 계속 업데이트됩니다.

### 매개변수

| 이름     | 유형   | 필수 | 설명                                             |
| -------- | ------ | -------- | ------------------------------------------------------- |
| `months` | number | No       | 반환할 개월 수, 1~12. 기본값은 6입니다.      |
| `code`   | string | No       | 세부 내역을 하나의 서비스 코드로 제한합니다.                |

### 가용성 측정 방법

가용성은 서비스가 응답한 요청의 비율입니다:

```
availability = successes / (successes + serviceFailures)
```

- **성공**은 결과를 반환한 요청입니다.
- **서비스 실패**는 시간 초과, `5xx` 오류, `408` 및 `504` 응답, `Endpoint_out_of_service`입니다.
- **클라이언트 오류**(잘못된 매개변수, 기록 없음, 인증 오류 및 기타 `4xx` 응답)는 `clientErrors`에 보고되며 계산에서 **제외됩니다**.

`met`는 해당 월을 `target`과 비교합니다. 측정 가능한 요청이 없는 달은 `null`입니다.

### 요청

```bash
curl -G "https://api.verifik.co/v2/usage/availability" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "months=3"
```

### 응답

```json
{
	"data": {
		"target": 0.95,
		"months": [
			{
				"month": "2026-09",
				"partial": false,
				"successes": 580,
				"serviceFailures": 47,
				"clientErrors": 124,
				"sli": 0.92504,
				"met": false,
				"services": [
					{
						"code": "colombia_api_military_situation",
						"name": "Colombia — Military service status",
						"successes": 114,
						"serviceFailures": 2,
						"clientErrors": 17,
						"sli": 0.98276
					}
				]
			}
		]
	}
}
```

같은 수치를 고객 패널의 [Status Check](https://ai.verifik.co/smart-monitor/status-check)에서 볼 수 있습니다. 측정 기준이 되는 약정은 [서비스 수준 계약](/verifik-ko/legal/service-level-agreement)을 참조하세요. 해당 계약에 공개된 smartCHECK 기준 목표는 **90%** 입니다. `target` 필드는 계정에 설정된 수치입니다.

대상 조회의 `includeCost=true` 매개변수를 포함한 크레딧 청구 방식은 [청구 및 크레딧 사용 정책](/verifik-ko/legal/billing-policy#include-cost)에 설명되어 있습니다.
