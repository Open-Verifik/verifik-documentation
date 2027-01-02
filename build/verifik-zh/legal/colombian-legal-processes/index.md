# 🇨🇴 哥伦比亚 — 司法程序

> 按证件或当事人姓名列出哥伦比亚法院案件，并可选用法院与活跃状态筛选。
> Canonical docs: https://docs.verifik.co/verifik-zh/legal/colombian-legal-processes/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/procesos`

查询 Rama Judicial 案件时，只使用 documentType + documentNumber，或只使用 name + personType。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Conditional | — | CC 或 NIT。与 documentNumber 一起必填。 |
| `documentNumber` | `string` | Conditional | — | 证件号或 NIT。与 documentType 一起必填。 Example: `10000001`. |
| `name` | `string` | Conditional | — | 当事人姓名，至少 3 个字符。与 personType 一起必填。不要与证件组同时发送。 Example: `Mateo Verifik`. |
| `personType` | `string` | Conditional | — | 自然人为 nat，法人为 jur。与 name 一起必填。 |
| `courtCode` | `string` | No | — | 可选法院代码筛选。 Example: `110019999001`. |
| `onlyActive` | `string` | No | — | true 或 false。为 true 时只返回在办案件。 |
| `page` | `string` | No | — | 结果页码，仅数字。 Example: `1`. |
| `activeWithinDays` | `string` | No | — | 只保留最近一次诉讼行为发生在该天数内的案件。 Example: `30`. |

请只发送 documentType + documentNumber，或只发送 name + personType。可选筛选：courtCode、onlyActive、page、activeWithinDays。

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

找到案件。

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [
      {
        "idProceso": "90010001",
        "idConexion": "262",
        "llaveProceso": "11001999900120260012300",
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "departamento": "BOGOTÁ",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        },
        "esPrivado": false
      }
    ],
    "pagination": {
      "records": "1",
      "recordsPerPage": "20",
      "pages": "1",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 空列表

没有匹配案件，列表为空。

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [],
    "pagination": {
      "records": "0",
      "recordsPerPage": "20",
      "pages": "0",
      "page": "1"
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

参数缺失、混用或无效。

```json
{
  "code": "MissingParameter",
  "message": "missing documentType, documentNumber"
}
```

#### 409 姓名查询

无法根据证件解析当事人姓名。

```json
{
  "code": "Conflict",
  "message": "name_lookup_failed"
}
```

#### 409 范围过大

该姓名匹配的记录超过法院检索可返回的数量。

```json
{
  "code": "Conflict",
  "message": "too_much_information_to_process"
}
```

该端点列出个人或公司的法院案件。持有 CC 或 NIT 时使用证件组。已经知道当事人姓名时使用姓名组。返回的 `idProceso` 或 `llaveProceso` 可继续用于[案件详情](/verifik-zh/legal/retrieve-details-of-a-legal-process-by-number)。

正式查询成功时收取 **$0.30**。失败或未找到结果的查询不收费。

## 输入选项

每次请求只发送一组选项，不要把两组参数放在同一次请求中。

### 选项 A：证件

- `documentType`：`CC` 或 `NIT`
- `documentNumber`

### 选项 B：姓名

- `name`（至少 3 个字符）
- `personType`：`nat` 或 `jur`

### 可选筛选条件，可与任一选项一起使用

- `courtCode`、`onlyActive`、`page`、`activeWithinDays`

### 端点

```http
GET https://api.verifik.co/v2/co/rama/procesos
```

成功调用会返回被查询主体、案件列表和分页。空列表仍是 HTTP 200。如果无法根据证件解析姓名，接口返回 409 `name_lookup_failed`，而不是空列表。

### 请求头

| 参数 | 值 | 说明 |
| --- | --- | --- |
| Accept | `application/json` | 响应格式。 |
| Authorization | `Bearer <token>` | 客户端 JWT。 |

### 参数

| 参数 | 类型 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- | --- |
| `documentType` | string | 视情况 | CC 或 NIT。与 documentNumber 一起使用。 | `CC` |
| `documentNumber` | string | 视情况 | 选项 A 的证件号。 | `10000001` |
| `name` | string | 视情况 | 选项 B 的当事人姓名，至少 3 个字符。 | `Mateo Verifik` |
| `personType` | string | 视情况 | nat 或 jur。与 name 一起必填。 | `nat` |
| `courtCode` | string | 否 | 可选法院筛选。 | `110019999001` |
| `onlyActive` | string | 否 | true 或 false。 | `true` |
| `page` | string | 否 | 页码。 | `1` |
| `activeWithinDays` | string | 否 | 最近诉讼行为的天数窗口。 | `30` |

### 请求

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/procesos", {
	params: {"documentType":"CC","documentNumber":"10000001"},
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

url = "https://api.verifik.co/v2/co/rama/procesos"
params = {"documentType":"CC","documentNumber":"10000001"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/procesos?documentType=CC&documentNumber=10000001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### 响应

#### 200

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [
      {
        "idProceso": "90010001",
        "idConexion": "262",
        "llaveProceso": "11001999900120260012300",
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "departamento": "BOGOTÁ",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        },
        "esPrivado": false
      }
    ],
    "pagination": {
      "records": "1",
      "recordsPerPage": "20",
      "pages": "1",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 空列表

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [],
    "pagination": {
      "records": "0",
      "recordsPerPage": "20",
      "pages": "0",
      "page": "1"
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
  "message": "missing documentType, documentNumber"
}
```

#### 409 姓名查询

```json
{
  "code": "Conflict",
  "message": "name_lookup_failed"
}
```

#### 409 范围过大

```json
{
  "code": "Conflict",
  "message": "too_much_information_to_process"
}
```

#### 409 数据源

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 409 超时

```json
{
  "code": "Conflict",
  "message": "timeout_data_source"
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
| 样例列表 | `documentType=CC` 且 `documentNumber=10000001` | 200，返回样例列表 |
| 姓名组 | `name=Mateo Verifik` 且 `personType=nat` | 200 样例 |
| 未提供任一组 | 两组都省略 | 409 `MissingParameter` |

### 备注

- 每次只发送一组输入。同时发送证件和姓名会返回 409。
- `documentType` 必须是 `CC` 或 `NIT`。
- 没有匹配时返回 HTTP 200 且 `list: []`。
- 在[案件详情](/verifik-zh/legal/retrieve-details-of-a-legal-process-by-number)中使用 `idProceso`。
- 价格：每次成功的正式查询 $0.30。
