# 哥伦比亚 — Fiscalía 案件查询

> 按刑事立案号查询公开的 Fiscalía 案件。
> Canonical docs: https://docs.verifik.co/verifik-zh/legal/colombia-fiscalia-caso/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fiscalia/caso`

发送 21 位或 23 位 registrationNumber。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `registrationNumber` | `string` | Yes | — | 刑事立案号，21 位或 23 位。 Example: `11001999900020260012345`. |

### Example Query

```json
{
  "registrationNumber": "11001999900020260012345"
}
```

### Sample Responses

#### 200

找到公开案件。

```json
{
  "data": {
    "caseId": "1001",
    "registrationNumber": "11001999900020260012345",
    "status": "ACTIVO",
    "stage": "INDAGACIÓN",
    "law": "Ley 906",
    "office": "FISCALÍA DEMO",
    "unit": "UNIDAD DEMO",
    "section": "DIRECCIÓN SECCIONAL DEMO",
    "department": "CUNDINAMARCA",
    "city": "BOGOTÁ",
    "assignedAt": "2026-01-10",
    "factsDate": "2026-01-02",
    "factsDepartment": "CUNDINAMARCA",
    "factsCity": "BOGOTÁ",
    "lastAction": "ACTUACIÓN DEMO",
    "lastActionAt": "2026-06-01",
    "lastActionRegisteredAt": "2026-06-02",
    "offences": [
      {
        "offence": "DELITO DEMO",
        "qualifier": "NINGUNO",
        "status": "ACTIVO",
        "flag": "SI"
      }
    ],
    "actions": [
      {
        "date": "01-JAN-26",
        "name": "ACTUACIÓN DEMO"
      }
    ]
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
  "message": "not_found"
}
```

#### 409 参数

参数缺失或无效。

```json
{
  "code": "MissingParameter",
  "message": "\"registrationNumber\" is required"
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

该端点返回公开刑事案件的状态、阶段、法律、办案机关、单位、地点、罪名和诉讼行为。不公开的案件返回 404，且不包含案件字段。

正式查询成功时收取 **$0.10**。失败或未找到结果的查询不收费。

### 端点

```http
GET https://api.verifik.co/v2/co/fiscalia/caso
```

公开命中时返回案件记录。不存在或不公开的案件返回 404 `not_found`。

### 请求头

| 参数 | 值 | 说明 |
| --- | --- | --- |
| Accept | `application/json` | 响应格式。 |
| Authorization | `Bearer <token>` | 客户端 JWT。 |

### 参数

| 参数 | 类型 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- | --- |
| `registrationNumber` | string | 是 | 21 位或 23 位。 | `11001999900020260012345` |

### 请求

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/fiscalia/caso", {
	params: {"registrationNumber":"11001999900020260012345"},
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

url = "https://api.verifik.co/v2/co/fiscalia/caso"
params = {"registrationNumber":"11001999900020260012345"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/fiscalia/caso?registrationNumber=11001999900020260012345" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### 响应

#### 200

```json
{
  "data": {
    "caseId": "1001",
    "registrationNumber": "11001999900020260012345",
    "status": "ACTIVO",
    "stage": "INDAGACIÓN",
    "law": "Ley 906",
    "office": "FISCALÍA DEMO",
    "unit": "UNIDAD DEMO",
    "section": "DIRECCIÓN SECCIONAL DEMO",
    "department": "CUNDINAMARCA",
    "city": "BOGOTÁ",
    "assignedAt": "2026-01-10",
    "factsDate": "2026-01-02",
    "factsDepartment": "CUNDINAMARCA",
    "factsCity": "BOGOTÁ",
    "lastAction": "ACTUACIÓN DEMO",
    "lastActionAt": "2026-06-01",
    "lastActionRegisteredAt": "2026-06-02",
    "offences": [
      {
        "offence": "DELITO DEMO",
        "qualifier": "NINGUNO",
        "status": "ACTIVO",
        "flag": "SI"
      }
    ],
    "actions": [
      {
        "date": "01-JAN-26",
        "name": "ACTUACIÓN DEMO"
      }
    ]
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
  "message": "not_found"
}
```

#### 409 参数

```json
{
  "code": "MissingParameter",
  "message": "\"registrationNumber\" is required"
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
| 样例 | `registrationNumber=11001999900020260012345` | 200，返回样例案件 |
| 未找到 | `registrationNumber=11001999900020260012404` | 404，因为沙盒样例以 404 结尾 |
| 长度无效 | `registrationNumber=123` | 409 `MissingParameter` |

### 备注

- `registrationNumber` 必须是 21 位或 23 位数字。
- 不公开案件与不存在案件返回相同的 404。
- 价格：每次成功的正式查询 $0.10。
