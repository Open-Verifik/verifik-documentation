# 哥伦比亚 — 金融和解与清算

> 对照金融监管局的和解与清算记录。单纯未命中是 HTTP 200，且 inConcordatoOrLiquidation 为 false。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/colombia-financial-insolvency/

### Endpoint

**GET** `https://api.verifik.co/v2/co/superfinanciera/concordatos`

命中含 status、entityType，且 inConcordatoOrLiquidation 为 true。单纯未命中保持 HTTP 200，标志为 false。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | NIT 或号码。别名 nit。没有名称时必填。 Example: `900123456`. |
| `businessName` | `string` | Conditional | — | 名称。别名 companyName 与 fullName。没有号码时必填。 Example: `EJEMPLO SAS`. |
| `documentType` | `string` | No | — | 可选：NIT、CC、CE、PAS、TI。 |

### Example Query

```json
{
  "documentNumber": "860000001",
  "businessName": "EJEMPLO SAS",
  "documentType": "NIT"
}
```

### Sample Responses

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

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/superfinanciera/concordatos
```

- Query params: `documentNumber`, `businessName`, `documentType`
