# 哥伦比亚 — 按 radicado 查询庭审

> 列出某个 23 位 radicado 的 Rama Judicial 庭审。
> Canonical docs: https://docs.verifik.co/verifik-zh/legal/colombia-judicial-audiencias/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/audiencias`

发送 23 位 radicado。page 可选。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `radicado` | `string` | Yes | — | 23 位 radicado。 Example: `11001999900120260012300`. |
| `page` | `string` | No | — | 结果页。每页 20 条。 Example: `1`. |

### Example Query

```json
{
  "radicado": "11001999900120260012300"
}
```

### Sample Responses

#### 200 有结果

找到庭审。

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

#### 200 无结果

没有匹配的庭审。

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

#### 409 参数

参数缺失或无效。

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
}
```

#### 409 数据源

数据源不可用。

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 402 额度

额度不足。

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

该端点列出某个 radicado 的庭审，包括状态、时间、法院、法庭，以及可用时的公开加入或录像链接。申请人联系方式不会返回。法院日程请使用[庭审日程](/verifik-zh/legal/colombia-judicial-audiencias-agenda)。

正式查询成功时收取 **$0.10**。失败或未找到结果的查询不收费。

### 端点

```http
GET https://api.verifik.co/v2/co/rama/audiencias
```

没有庭审时返回 HTTP 200 且 `found: false`。

### 请求头

| 参数 | 值 | 说明 |
| --- | --- | --- |
| Accept | `application/json` | 响应格式。 |
| Authorization | `Bearer <token>` | 客户端 JWT。 |

### 参数

| 参数 | 类型 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- | --- |
| `radicado` | string | 是 | 23 位 radicado。 | `11001999900120260012300` |
| `page` | string | 否 | 页码。 | `1` |

### 请求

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

### 响应

#### 200 有结果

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

#### 200 无结果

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

#### 409 参数

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
}
```

#### 409 数据源

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 402 额度

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

## 沙盒

沙盒令牌返回下方固定样例，不扣减额度。请求校验仍然生效。

沙盒对有效的 23 位 radicado 返回一条样例庭审。

### 备注

- `radicado` 必须正好是 23 位数字。
- 价格：每次成功的正式查询 $0.10。
- 法院日程：[庭审日程](/verifik-zh/legal/colombia-judicial-audiencias-agenda)。
