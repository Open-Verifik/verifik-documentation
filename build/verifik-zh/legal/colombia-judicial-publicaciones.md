# 哥伦比亚 — 司法公告

> 按日期范围、法院、地点、类别或 radicado 列出 Rama Judicial 程序公告。
> Canonical docs: https://docs.verifik.co/verifik-zh/legal/colombia-judicial-publicaciones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/publicaciones`

fromDate 和 toDate 为必填。可选筛选：courtCode、department、city、category、radicado、page。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fromDate` | `string` | Yes | — | 开始日期，YYYY-MM-DD。 Example: `2026-12-01`. |
| `toDate` | `string` | Yes | — | 结束日期，YYYY-MM-DD。 Example: `2026-12-05`. |
| `courtCode` | `string` | No | — | 可选的 12 位法院代码。 Example: `520013110004`. |
| `department` | `string` | No | — | 可选省份筛选。 Example: `NARIÑO`. |
| `city` | `string` | No | — | 可选城市筛选。 Example: `PASTO`. |
| `category` | `string` | No | — | 可选类别名称或数字 id。 Example: `Edictos`. |
| `radicado` | `string` | No | — | 可选的 23 位 radicado。用于缩小法院范围并保留匹配公告。 Example: `11001999900120260012300`. |
| `page` | `string` | No | — | 结果页。 Example: `1`. |

### Example Query

```json
{
  "fromDate": "2026-12-01",
  "toDate": "2026-12-05",
  "courtCode": "520013110004"
}
```

### Sample Responses

#### 200 有结果

找到公告。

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

#### 200 无结果

没有匹配的公告。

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

#### 409 参数

参数缺失或无效。

```json
{
  "code": "MissingParameter",
  "message": "\"fromDate\" is required"
}
```

#### 409 类别

未知类别。

```json
{
  "code": "Conflict",
  "message": "unknown_category"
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

该端点列出程序公告。每条记录可包含稳定 id、类别、法院、公告日期、文件链接，以及从附件 PDF 读取的案件编号。详情和 PDF 仅为当页前 10 条补全。

正式查询成功时收取 **$0.10**。失败或未找到结果的查询不收费。

### 端点

```http
GET https://api.verifik.co/v2/co/rama/publicaciones
```

没有匹配公告时返回 HTTP 200 且 `found: false`。未知类别返回 409 `unknown_category`。

### 请求头

| 参数 | 值 | 说明 |
| --- | --- | --- |
| Accept | `application/json` | 响应格式。 |
| Authorization | `Bearer <token>` | 客户端 JWT。 |

### 参数

| 参数 | 类型 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- | --- |
| `fromDate` | string | 是 | YYYY-MM-DD。 | `2026-12-01` |
| `toDate` | string | 是 | YYYY-MM-DD。 | `2026-12-05` |
| `courtCode` | string | 否 | 12 位法院代码。 | `520013110004` |
| `department` | string | 否 | 省份名称。 | `NARIÑO` |
| `city` | string | 否 | 城市名称。 | `PASTO` |
| `category` | string | 否 | 类别名称或 id。 | `Edictos` |
| `radicado` | string | 否 | 23 位 radicado。 | `11001999900120260012300` |
| `page` | string | 否 | 页码。 | `1` |

### 请求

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

### 响应

#### 200 有结果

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

#### 200 无结果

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

#### 409 参数

```json
{
  "code": "MissingParameter",
  "message": "\"fromDate\" is required"
}
```

#### 409 类别

```json
{
  "code": "Conflict",
  "message": "unknown_category"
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

沙盒返回一条样例公告，不访问数据源。`fromDate` 和 `toDate` 仍然必填。

### 备注

- 日期必须是 YYYY-MM-DD。
- 已知类别包括 Edictos、Notificaciones por Estados、Sentencias 和 Traslados especiales y ordinarios。
- 可以只发送 23 位 radicado 而不发送 courtCode；前 12 位会作为法院代码。
- 价格：每次成功的正式查询 $0.10。
