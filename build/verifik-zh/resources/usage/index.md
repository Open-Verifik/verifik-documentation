# 用量 API

> 按日、月、接口、国家或成本中心统计您账户的请求数和费用，以及 SmartCheck 月度可用性。查询用量不消耗额度。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/usage/

用量 API 返回您账户发出的请求数、成功数及费用。您可以按日、月、接口、国家或[成本中心](/verifik-zh/resources/cost-centers)汇总，并以 CSV 下载同一报告。另一个接口返回 SmartCheck 相对于目标的月度可用性。

如需在查看报告前为这些请求关联成本中心，请参阅[将成本中心与您的消耗关联](/verifik-zh/resources/cost-centers#link-cost-centers-to-your-consumption)。

- 调用这些接口**不消耗额度**。
- 每个账户在两个接口上合计每分钟最多可发出 **60 次请求**。
- 日期采用 **UTC**。单个报告最多涵盖 **12 个月**。

## 获取用量

### 端点

```
GET https://api.verifik.co/v2/usage
```

### 请求头

| 姓名          | 值              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| 授权 | `Bearer <token>`   |

### 参数

| 姓名         | 类型    | 必填 | 说明                                                                                                                               |
| ------------ | ------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `startDate`  | string  | No       | 时间范围开始（ISO 8601）。默认为 `endDate` 之前 30 天。                                                                       |
| `endDate`    | string  | No       | 时间范围结束（ISO 8601）。默认为当前时间。范围不得超过 12 个月。                                                   |
| `groupBy`    | string  | No       | `day`、`month`、`endpoint`、`country` 或 `costCenter`。省略则返回分页的请求行而非分组。                      |
| `costCenter` | string  | No       | 成本中心 ID；没有成本中心的请求使用 `none`。                                                                             |
| `status`     | string  | No       | `ok`, `failed`, or `timed-out`.                                                                                                           |
| `page`       | number  | No       | 页码，从 1 开始。                                                                                                               |
| `limit`      | number  | No       | 每页条目数。分组：默认 100，最多 500。请求行（无 `groupBy`）：默认 50，最多 100。                                        |
| `format`     | string  | No       | `json`（默认）或 `csv`。CSV 响应以文件附件形式发送。                                                                   |

`country` 是所调用接口的 ISO-2 代码（`/v2/co/...` 为 `CO`）。不属于特定国家的接口（如生物识别）归入 `null`。

### 请求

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

### 响应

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

### 响应字段

| 字段                | 说明                                                                                                                                         |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `source`             | 数据来自请求日志时为 `apiRequests`；时间范围内没有请求日志、总计来自账单台账时为 `credits`。 |
| `totals`             | 整个时间范围的合计。                                                                                                                          |
| `groups[].key`       | 分组值：日期、月份、接口路径、ISO-2 国家或成本中心 ID。                                                                    |
| `groups[].ok`        | 返回了结果的请求。                                                                                                                    |
| `groups[].failed`    | 返回错误的请求，包括无效输入和未找到记录。                                                                     |
| `groups[].timedOut`  | 上游超时的请求。                                                                                                             |
| `groups[].costUSD`   | 收费金额。仅对成功请求收费，失败和超时的请求不计入。                                            |
| `groups[].costCenterCode`, `costCenterName` | 当 `groupBy=costCenter` 时出现。                                                                                           |

当 `source` 为 `credits` 时，`failed` 和 `timedOut` 等请求级明细可能为零，因为账单台账只记录已收费的调用。

### CSV 导出

添加 `format=csv` 可将相同分组下载为文件：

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

最后一行为没有成本中心的请求。没有 `groupBy` 时，CSV 每个请求一行，包含 `createdAt`、`endpoint`、`code`、`status`、`statusCode`、`country`、`costCenter`、`cost` 和 `duration`。以 `=`、`+`、`-` 或 `@` 开头的单元格会加上 `'` 前缀，防止电子表格将其作为公式执行。

### 速率限制响应头

本页用量接口（`/v2/usage…`）的每个响应都包含 `X-RateLimit-Limit`、`X-RateLimit-Remaining` 和 `X-RateLimit-Reset`（Unix 秒）。这些接口的 `429` 响应还包含以秒为单位的 `Retry-After`。其他 Verifik 接口不会在每个响应中发送这些标头。

## 获取月度可用性

### 端点

```
GET https://api.verifik.co/v2/usage/availability
```

按自然月（UTC）返回您账户的 SmartCheck 可用性，并附各服务明细。当月标记为 `partial: true`，并随时间更新。

### 参数

| 姓名     | 类型   | 必填 | 说明                                             |
| -------- | ------ | -------- | ------------------------------------------------------- |
| `months` | number | No       | 返回的月数，1 至 12。默认为 6。      |
| `code`   | string | No       | 将明细限定为一个服务代码。                |

### 可用性的衡量方式

可用性是服务作出响应的请求占比：

```
availability = successes / (successes + serviceFailures)
```

- **成功**是返回了结果的请求。
- **服务故障**包括超时、`5xx` 错误、`408` 和 `504` 响应，以及 `Endpoint_out_of_service`。
- **客户端错误**（无效参数、未找到记录、认证错误及其他 `4xx` 响应）计入 `clientErrors`，并**排除**在计算之外。

`met` 将该月与 `target` 比较。没有可衡量请求的月份为 `null`。

### 请求

```bash
curl -G "https://api.verifik.co/v2/usage/availability" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "months=3"
```

### 响应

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

相同数据显示在客户面板的 [Status Check](https://ai.verifik.co/smart-monitor/status-check) 中。衡量这些数据所依据的承诺请参阅[服务级别协议](/verifik-zh/legal/service-level-agreement)。该协议公布的 smartCHECK 参考目标为 **90%**。`target` 字段是为账户配置的数值。

额度的收费方式（包括符合条件查询的 `includeCost=true` 参数）见[计费与额度消耗政策](/verifik-zh/legal/billing-policy#include-cost)。
