# 哥伦比亚 — 按 radicado 查询案件

> 列出登记在 20 至 25 位 radicado 下的全部 Rama Judicial 案件。
> Canonical docs: https://docs.verifik.co/verifik-zh/legal/colombia-judicial-radicado/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/radicado`

发送 20 至 25 位 radicado。可选筛选：onlyActive 和 page。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `radicado` | `string` | Yes | — | 20 至 25 位 radicado。仅数字。 Example: `11001999900120260012300`. |
| `onlyActive` | `string` | No | — | true 或 false。为 true 时只返回在办案件。 |
| `page` | `string` | No | — | 结果页。 Example: `1`. |

### Example Query

```json
{
  "radicado": "11001999900120260012300"
}
```

### Sample Responses

#### 200

该 radicado 下登记的案件。

```json
{
  "data": {
    "found": true,
    "pagination": {
      "page": "1",
      "pages": "1",
      "records": "1",
      "recordsPerPage": "20"
    },
    "processes": [
      {
        "departamento": "BOGOTÁ",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "esPrivado": false,
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "idConexion": "180",
        "idProceso": "90010001",
        "llaveProceso": "11001999900120260012300",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        }
      }
    ],
    "radicado": "11001999900120260012300"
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
  "message": "No registra información en Procesos Judiciales."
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

该端点返回某个 radicado 下登记的全部案件，包括 `idProceso` 和 `esPrivado`。请在[案件详情](/verifik-zh/legal/retrieve-details-of-a-legal-process-by-number)中使用 `idProceso`。

正式查询成功时收取 **$0.10**。失败或未找到结果的查询不收费。

### 端点

```http
GET https://api.verifik.co/v2/co/rama/radicado
```

命中时返回 `found: true`、案件列表和分页。没有案件的 radicado 返回 404。

### 请求头

| 参数 | 值 | 说明 |
| --- | --- | --- |
| Accept | `application/json` | 响应格式。 |
| Authorization | `Bearer <token>` | 客户端 JWT。 |

### 参数

| 参数 | 类型 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- | --- |
| `radicado` | string | 是 | 20 至 25 位 radicado。 | `11001999900120260012300` |
| `onlyActive` | string | 否 | true 或 false。 | `true` |
| `page` | string | 否 | 页码。 | `1` |

### 请求

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/radicado", {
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

url = "https://api.verifik.co/v2/co/rama/radicado"
params = {"radicado":"11001999900120260012300"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/radicado?radicado=11001999900120260012300" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### 响应

#### 200

```json
{
  "data": {
    "found": true,
    "pagination": {
      "page": "1",
      "pages": "1",
      "records": "1",
      "recordsPerPage": "20"
    },
    "processes": [
      {
        "departamento": "BOGOTÁ",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "esPrivado": false,
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "idConexion": "180",
        "idProceso": "90010001",
        "llaveProceso": "11001999900120260012300",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        }
      }
    ],
    "radicado": "11001999900120260012300"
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
  "message": "No registra información en Procesos Judiciales."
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

| 场景 | 参数 | 结果 |
| --- | --- | --- |
| 样例 | `radicado=11001999900120260012300` | 200，返回一条样例案件 |
| 无效 radicado | `radicado=123` | 409 `MissingParameter` |

### 备注

- `radicado` 必须是 20 至 25 位数字。
- 不公开案件会带 `esPrivado: true` 返回。
- 价格：每次成功的正式查询 $0.10。
- 用[案件详情](/verifik-zh/legal/retrieve-details-of-a-legal-process-by-number)打开案卷。
