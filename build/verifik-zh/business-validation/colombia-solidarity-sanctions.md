# 哥伦比亚 — 互助部门处分

> 读取合作社或个人的 Supersolidaria 处分。单纯未命中是 HTTP 200，且 isSanctioned 为 false。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/colombia-solidarity-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/supersolidaria/sanciones`

命中含 sanctionsCount 和 matches。单纯未命中是 HTTP 200，且 isSanctioned 为 false。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | NIT 或号码。别名 nit。 Example: `900123456`. |
| `businessName` | `string` | Conditional | — | 名称。别名 companyName 与 fullName。 Example: `EJEMPLO SAS`. |
| `documentType` | `string` | No | — | 可选：NIT、CC、CE、PAS、TI。 |

### Example Query

```json
{
  "documentNumber": "900555111",
  "businessName": "EJEMPLO SAS",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200（找到记录）

```json
{
  "data": {
    "documentNumber": "900555111",
    "businessName": "COOPERATIVA EJEMPLO",
    "isSanctioned": true,
    "status": "SANCIONADO",
    "sanctionsCount": 1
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
  "message": "Either documentNumber/nit or businessName/fullName must be provided."
}
```

#### 200（未命中）

```json
{
  "data": {
    "documentNumber": "800000111",
    "isSanctioned": false,
    "status": "SIN SANCIONES REGISTRADAS",
    "sanctionsCount": 0,
    "matches": []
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

**互助处分**查询读取 Supersolidaria 的受处分公告。发送号码或名称。仅当存在处分时 `isSanctioned` 为 true。单纯未命中是 HTTP 200，`isSanctioned` 为 false，`sanctionsCount` 为 0，状态为 `SIN SANCIONES REGISTRADAS`。本接口不对这种未命中返回 404。

## 调用返回的内容

- `isSanctioned` 与 `sanctionsCount`
- `status`
- `matches`

## 使用场景

- 放款前筛查合作社。
- 把干净的互助检查存为 200。
- 按 NIT 或受处分名称检索。

---

## API 参考

### 说明

- 单纯未命中是 HTTP 200，且 `isSanctioned` 为 false。
- 至少发送一个检索值。
- 不要把这个 200 映射成 404。
- 在 `Authorization` 头中发送 Bearer JWT。
- JSON 示例只说明字段形状。实际调用返回你所发送数值对应的记录。
- 不要发送绕过缓存的标志。本页只记录客户端参数。

---

## 沙盒

| 场景 | 参数 | 结果 |
| :--- | :--- | :--- |
| 数据源有记录 | `documentNumber: "900555111"` | 命中时 isSanctioned 为 true 的 200。 |
| 缺少必填值 | Omit number and name | 没有检索值时为 409。 |
| 未知的值 | `documentNumber: "800000111"` | isSanctioned 为 false 的 200。单纯未命中不是 404。 |

401 when the bearer token is missing or rejected.

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/supersolidaria/sanciones
```

- Query params: `documentNumber`, `businessName`, `documentType`
