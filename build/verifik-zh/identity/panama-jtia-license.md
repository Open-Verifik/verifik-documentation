# 巴拿马 — 工程与建筑执照（JTIA）

> 按身份证、执照或姓名核验 JTIA 的工程、建筑或技术执照。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/panama-jtia-license/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/professional/jtia`

命中含规范化后的身份证、姓名、执照和状态。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | 巴拿马身份证，也可用 cedula。API 会规范化（例如 8-224-2444）。 |
| `licenseNumber` | `string` | Conditional | — | 适任或执照。别名 idoneidad。 Example: `JTIA-100`. |
| `fullName` | `string` | Conditional | — | 姓名，3 到 160 个字符。只发它即可。 Example: `ANA RUIZ`. |

### Example Query

```json
{
  "documentNumber": "8-224-2444",
  "licenseNumber": "JTIA-100",
  "fullName": "ANA RUIZ"
}
```

### Sample Responses

#### 200（找到记录）

```json
{
  "data": {
    "documentNumber": "8-0224-02444",
    "fullName": "ANA RUIZ",
    "licenseNumber": "JTIA-100",
    "status": "IDONEO"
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
  "message": "One of cedula/documentNumber, idoneidad/licenseNumber, or fullName must be provided."
}
```

#### 404（未找到）

```json
{
  "code": "NotFound",
  "message": "Record not found."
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

**JTIA 执照**查询读取工程师、建筑师和技术人员的适任。发送 `documentNumber`（或 `cedula`）、`licenseNumber`（或 `idoneidad`）或 `fullName` 之一。无法规范化的身份证返回 409。理事会没有记录时为 404 `NotFound`。

## 调用返回的内容

- 规范化身份证
- `licenseNumber` 与 `fullName`
- `status`

## 使用场景

- 施工许可前核验工程师。
- 没有执照号时按身份证检索。
- 只有合同时按姓名检索。

---

## API 参考

### 说明

- 发送身份证、执照或姓名。
- 格式无效的身份证为 409。
- 没有 JTIA 记录时为 404 `NotFound`。
- 在 `Authorization` 头中发送 Bearer JWT。
- JSON 示例只说明字段形状。实际调用返回你所发送数值对应的记录。
- 不要发送绕过缓存的标志。本页只记录客户端参数。

---

## 沙盒

| 场景 | 参数 | 结果 |
| :--- | :--- | :--- |
| 数据源有记录 | `documentNumber: "8-224-2444"` | 含规范化身份证和执照的 200。 |
| 缺少必填值 | Omit cédula, license, and name | 409 MissingParameter。 |
| 未知的值 | `documentNumber: "1-1-1"` | 身份证无法规范化时为 409，JTIA 没有记录时为 404。 |

401 when the bearer token is missing or rejected.

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/pa/professional/jtia
```

- Query params: `documentNumber`, `licenseNumber`, `fullName`
