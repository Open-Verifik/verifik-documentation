# 哥伦比亚 — 国民身份证高级核验 (CC)

> 用哥伦比亚国民身份证（CC）做“可读的本人画像”核验：只填证号。签发日由平台代查，结果丰富度与 cédula extra 相当；比基础核验消耗更多会议费/额度。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity-validation/colombia/colombian-cedula-premium/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/premium`

响应： 返回 data（针对所提交证号、来源可返回的本人属性）、signature（对本响应载荷的认证元数据）、id（请求标识符）。HTTP 404 表示在本工作流下无法为该证号组装完整身份记录。HTTP 409 表示在进入上游处理前未通过输入校验（例如 documentNumber 长度）。每请求额度高于基础 /v2/co/cedula（链式解析）。仅 CC；证号一般 5～10 位数字（规范化后）。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 哥伦比亚 CC 国民身份证证号。非数字字符会在服务端剥除。规范化后须为 5～10 位数字，以通过接口校验。 Example: `1234567890`. |

### Example Query

```json
{
  "documentNumber": "1234567890"
}
```

### Sample Responses

#### 200

示例结构（占位字段，非真实人物）：

```json
{
  "data": {
    "arrayName": [
      "GIVEN",
      "MIDDLE",
      "PATERNAL",
      "MATERNAL"
    ],
    "dateOfBirth": "1990-05-20",
    "documentNumber": "1234567890",
    "documentType": "CC",
    "expeditionDate": "2015-08-12",
    "expeditionPlace": {
      "municipio": "示例市",
      "departamento": "示例省"
    },
    "firstName": "GIVEN MIDDLE",
    "fullName": "GIVEN MIDDLE PATERNAL MATERNAL",
    "gender": "HOMBRE",
    "isAlive": true,
    "lastName": "PATERNAL MATERNAL"
  },
  "signature": {
    "dateTime": "April 21, 2026 9:34 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "XXXXX"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "documentNumber maximum length: 10\n"
}
```

#### 403 Forbidden

```json
{
  "code": "FORBIDDEN",
  "reason": "subscription_required",
  "message": "This premium endpoint requires an active Verifik subscription, starting with the Basic plan at USD 129/month, and access approval from Verifik. Subscribe at https://ai.verifik.co and request activation with a support ticket."
}
```

**用途：** 将 **哥伦比亚国民身份证（CC）证号** 与**官方来源**核对，返回适用于 **KYC/合规** 的**结构化身份信息**（**登记姓名、出生日期、签发地及签发时间**；来源返回时可能包含**性别、生存状态**等），并包含**可审计的签名字段**。**请求仅提供证号**；**签发日期在服务端完成解析**（**无需**在请求中提供证件类型或签发日期）。信息粒度与 **cédula extra** 相当；**单次额度消耗**高于**基础** `/v2/co/cedula` 路径，因含链式解析步骤。

## API 参考

### 直接高级路由与动态定价

本页说明**显式高级端点**（`/v2/co/cedula/premium`）。直接调用始终按**高级定价**计费。

**动态定价**适用于调用标准 [**基础身份证端点**](/verifik-zh/identity-validation/colombia/colombian-citizen#dynamic-pricing)（`/v2/co/cedula`）且动态查询自动升级至扩展验证路径的情况。若升级返回 **HTTP 200**，则按与本路由相同的**高级层级**计费，而非标准层级。计费规则见[积分计费与消耗政策 — 动态定价](/verifik-zh/legal/billing-policy#dynamic-pricing-billing)。

### 相关

- [国民身份证（基础）](/identity-validation/colombia/colombian-citizen) — `GET/POST /v2/co/cedula`（`CC` / `PPT`）。
- 英文规范页面：[Colombian cédula premium](https://docs.verifik.co/identity-validation/colombia/colombian-cedula-premium)。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/premium
```

- Query params: `documentNumber`
