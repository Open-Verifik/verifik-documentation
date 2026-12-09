# 哥伦比亚 — 金融和解与清算

> 对照金融监管局的和解与清算记录。单纯未命中是 HTTP 200，且 inConcordatoOrLiquidation 为 false。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/colombia-financial-insolvency/

**金融和解**查询读取金融监管局的和解与清算记录。发送 NIT 或名称。仅当存在程序时 `inConcordatoOrLiquidation` 为 true。没有程序仍是 HTTP 200，标志为 false。本接口不对这种单纯未命中使用 404。

## 调用返回的内容

- `inConcordatoOrLiquidation`
- `status` 与 `entityType`
- 单纯未命中时 `matches` 为空

## 使用场景

- 停止已在清算中的金融机构的准入。
- 把干净的金融筛查存为 200。
- 按 NIT 或法定名称检索。

---

## API 参考

### Endpoint

```http
GET https://api.verifik.co/v2/co/superfinanciera/concordatos
```

命中含 `status`、`entityType`，且 `inConcordatoOrLiquidation` 为 true。单纯未命中保持 HTTP 200，标志为 false。

### Headers

| 名称 | 值 | 说明 |
| :--- | :--- | :--- |
| Content-Type | `application/json` | 请求格式 |
| Accept | `application/json` | 响应格式 |
| Authorization | `Bearer <token>` | 客户端 JWT |

### Parameters

| 名称 | 类型 | 必填 | 示例 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **条件必填** | `900123456` | NIT 或号码。别名 `nit`。没有名称时必填。 |
| `businessName` | string | **条件必填** | `EJEMPLO SAS` | 名称。别名 `companyName` 与 `fullName`。没有号码时必填。 |
| `documentType` | string | 否 | `NIT` | 可选：`NIT`、`CC`、`CE`、`PAS`、`TI`。 |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/superfinanciera/concordatos",
  params: {
    documentNumber: "860000001",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/co/superfinanciera/concordatos"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "860000001",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/superfinanciera/concordatos?documentNumber=860000001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200（找到记录）

```json
{
  "data": {
    "documentNumber": "860000001",
    "businessName": "FINANCIERA EJEMPLO SA",
    "inConcordatoOrLiquidation": true,
    "status": "EN LIQUIDACION FORZOSA ADMINISTRATIVA",
    "entityType": "Sociedad comisionista"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409（缺少参数）

```json
{
  "code": "MissingParameter",
  "message": "missing parameter"
}
```

#### 200（未命中）

```json
{
  "data": {
    "documentNumber": "800000111",
    "matches": [],
    "inConcordatoOrLiquidation": false,
    "status": "ACTIVA / SIN PROCESO DE CONCORDATO O LIQUIDACION"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 401（未授权）

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500（数据源不可用）

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

---

### 说明

- 单纯未命中是 HTTP 200，且 `inConcordatoOrLiquidation` 为 false。
- 发送号码或名称。
- 不要把这个 200 映射成 404。
- 在 `Authorization` 头中发送 Bearer JWT。
- JSON 示例只说明字段形状。实际调用返回你所发送数值对应的记录。
- 不要发送绕过缓存的标志。本页只记录客户端参数。

---

## 沙盒

| 场景 | 参数 | 结果 |
| :--- | :--- | :--- |
| 数据源有记录 | `documentNumber: "860000001"` | 命中时 inConcordatoOrLiquidation 为 true 的 200。 |
| 缺少必填值 | Omit number and name | 没有检索值时为 409。 |
| 未知的值 | `documentNumber: "800000111"` | inConcordatoOrLiquidation 为 false 的 200。单纯未命中不是 404。 |

401 when the bearer token is missing or rejected.
