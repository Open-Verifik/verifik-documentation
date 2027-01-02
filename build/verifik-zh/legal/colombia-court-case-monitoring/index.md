# 哥伦比亚 — 法院案件组合监控

> 创建法院案件组合，添加 radicado 或主体条目，执行巡检，并接收变更 webhook。
> Canonical docs: https://docs.verifik.co/verifik-zh/legal/colombia-court-case-monitoring/

### Endpoint

**POST** `https://api.verifik.co/v2/court-monitoring/portfolios`

先创建组合，再添加条目。每个启用案件每个 UTC 月收费 $0.10。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 组合名称。 Example: `Cartera demo`. |
| `scheduleHours` | `number` | No | — | 自动巡检间隔小时数。最小 1，默认 24。 |
| `active` | `boolean` | No | — | 默认为 true。未启用的组合不计费。 |

条目接口使用另一种请求体。radicado 条目发送 type=radicado 和 20 至 25 位 radicado。subject 条目发送 type=subject、documentType 和 documentNumber。

### Example Request Body

```json
{
  "name": "Cartera demo",
  "scheduleHours": 24,
  "active": true
}
```

### Sample Responses

#### 200 创建

组合已创建。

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

#### 200 巡检

巡检摘要。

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

流程令牌以及缺少客户范围的请求会被拒绝。

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404

当前账户找不到该组合。

```json
{
  "code": "NotFound",
  "message": "portfolio_not_found"
}
```

#### 409 名称

缺少组合名称。

```json
{
  "code": "Conflict",
  "message": "missing_name"
}
```

法院案件监控会跟踪一组 radicado 或主体。创建组合不收费。向已启用的组合添加案件时，按当前 UTC 月收取 **$0.10**。同一案件会在之后每个 UTC 月的第一次调度运行时再收取一次。读取组合、读取变更和执行巡检不按次收费。一次巡检最多检查 25 个本月已计费的案件。这些接口需要账户所有者令牌。

### 端点

```http
POST https://api.verifik.co/v2/court-monitoring/portfolios
```

相关接口：`GET /v2/court-monitoring/portfolios`、`GET /v2/court-monitoring/portfolios/:id`、`POST /v2/court-monitoring/portfolios/:id/items`、`GET /v2/court-monitoring/portfolios/:id/changes?since=`、`POST /v2/court-monitoring/portfolios/:id/sweep`。

### 请求头

| 参数 | 值 | 说明 |
| --- | --- | --- |
| Accept | `application/json` | 响应格式。 |
| Authorization | `Bearer <token>` | 客户端 JWT。 |

### 参数

| 参数 | 类型 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- | --- |
| `name` | string | 是 | 组合名称。 | `Cartera demo` |
| `scheduleHours` | number | 否 | 巡检间隔小时数。 | `24` |
| `active` | boolean | 否 | 组合是否启用。 | `true` |

### 请求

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

### 响应

#### 200 创建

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

#### 200 巡检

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

#### 409 名称

```json
{
  "code": "Conflict",
  "message": "missing_name"
}
```

#### 409 条目

```json
{
  "code": "Conflict",
  "message": "invalid_radicado"
}
```

## 沙盒

这些监控接口没有单独的沙盒样例。沙盒令牌仍会通过认证，但控制器不会切换到样例组合。

### 备注

- 计费：每个启用的监控案件每个 UTC 月 $0.10。
- radicado 条目需要 20 至 25 位数字。subject 条目需要 documentType 和 documentNumber。
- 第一次成功快照不会发出变更。之后出现新的诉讼行为时发出 `court_monitoring.case.new_action`。主体之后出现新案件时发出 `court_monitoring.subject.new_case`。
- 数据源检查失败会保存并发送 `court_monitoring.item.check_failed`，不会被当成无变更。
- Webhook 正文：`{ "type": "court_monitoring.case.new_action", "object": { "radicado": "...", "previousActionId": "...", "lastActionId": "..." } }`。
- 如果添加条目时月度扣费失败，刚添加的条目会被删除。
