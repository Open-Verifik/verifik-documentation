# 哥伦比亚 — SAMAI 案件查询

> 按 23 位 radicado 和机构代码查询公开的 SAMAI 行政案件。
> Canonical docs: https://docs.verifik.co/verifik-zh/legal/colombia-samai-procesos/

### Endpoint

**GET** `https://api.verifik.co/v2/co/samai/procesos`

发送 radicado 和 corporacion。page 可选。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `radicado` | `string` | Yes | — | 23 位 radicado。 Example: `11001999900020260022300`. |
| `corporacion` | `string` | Yes | — | 来自 SAMAI 目录的机构代码，4 至 12 位。 Example: `1100103`. |
| `page` | `string` | No | — | 结果页。每页 10 条。 |

### Example Query

```json
{
  "radicado": "11001999900020260022300",
  "corporacion": "1100103"
}
```

### Sample Responses

#### 200

找到行政案件。

```json
{
  "data": {
    "radicado": "11001999900020260022300",
    "corporacion": "1100103",
    "found": true,
    "processes": [
      {
        "radicado": "11001999900020260022300",
        "corporacion": "1100103",
        "despacho": "DESPACHO DEMO",
        "ponente": "PONENTE DEMO",
        "clase": "ACCIONES DE TUTELA",
        "asunto": "ASUNTO DEMO",
        "demandante": "MATEO VERIFIK",
        "demandado": "ENTIDAD DEMO",
        "fechaIngreso": "2026-03-01",
        "vigente": true,
        "esPrivado": false,
        "guid": "demo-guid-001"
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "total": 1,
      "pages": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

未找到记录。

```json
{
  "code": "NotFound",
  "message": "No registra información en SAMAI."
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

#### 409 查询无效

数据源拒绝了该查询。

```json
{
  "code": "Conflict",
  "message": "invalid_samai_query"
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

该端点查询公开行政案件。`corporacion` 来自 [SAMAI 机构目录](/verifik-zh/legal/colombia-samai-corporaciones)。响应包含法院、当事人、类别、案由、立案日期和不公开标记。不返回诉讼行为。

正式查询成功时收取 **$0.10**。失败或未找到结果的查询不收费。

### 端点

```http
GET https://api.verifik.co/v2/co/samai/procesos
```

命中时返回 `found: true`，每页最多 10 条。没有匹配时返回 404。

### 请求头

| 参数 | 值 | 说明 |
| --- | --- | --- |
| Accept | `application/json` | 响应格式。 |
| Authorization | `Bearer <token>` | 客户端 JWT。 |

### 参数

| 参数 | 类型 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- | --- |
| `radicado` | string | 是 | 23 位 radicado。 | `11001999900020260022300` |
| `corporacion` | string | 是 | 4 至 12 位机构代码。 | `1100103` |
| `page` | string | 否 | 页码。 | `1` |

### 请求

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/samai/procesos", {
	params: {"radicado":"11001999900020260022300","corporacion":"1100103"},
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

url = "https://api.verifik.co/v2/co/samai/procesos"
params = {"radicado":"11001999900020260022300","corporacion":"1100103"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/samai/procesos?radicado=11001999900020260022300&corporacion=1100103" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### 响应

#### 200

```json
{
  "data": {
    "radicado": "11001999900020260022300",
    "corporacion": "1100103",
    "found": true,
    "processes": [
      {
        "radicado": "11001999900020260022300",
        "corporacion": "1100103",
        "despacho": "DESPACHO DEMO",
        "ponente": "PONENTE DEMO",
        "clase": "ACCIONES DE TUTELA",
        "asunto": "ASUNTO DEMO",
        "demandante": "MATEO VERIFIK",
        "demandado": "ENTIDAD DEMO",
        "fechaIngreso": "2026-03-01",
        "vigente": true,
        "esPrivado": false,
        "guid": "demo-guid-001"
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "total": 1,
      "pages": 1
    }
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
  "message": "No registra información en SAMAI."
}
```

#### 409 参数

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
}
```

#### 409 查询无效

```json
{
  "code": "Conflict",
  "message": "invalid_samai_query"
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

| 场景 | 参数 | 结果 |
| --- | --- | --- |
| 样例 | `radicado=11001999900020260022300` 且 `corporacion=1100103` | 200，返回一条样例案件 |
| 无效 radicado | `radicado=123` | 409 `MissingParameter` |

### 备注

- `radicado` 和 `corporacion` 都是必填。
- 不包含诉讼行为。
- 价格：每次成功的正式查询 $0.10。
- 通过 [SAMAI 机构目录](/verifik-zh/legal/colombia-samai-corporaciones) 获取代码。
