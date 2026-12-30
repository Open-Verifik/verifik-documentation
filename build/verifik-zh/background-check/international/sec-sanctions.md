# 美国 SEC 制裁与执法

> 将个人和实体与 U.S. Securities and Exchange Commission 的执法行动、交易暂停以及 PAUSE 警示名单进行比对。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/sec-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/sec`

*别名路由：* GET https://api.verifik.co/v2/sec-sanctions

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 个人姓名（高管、经纪人、顾问）或已注册的法律实体名称。未提供证件参数时必填。 Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 税务识别号或企业注册代码。未提供 fullName 时必填。 |
| `documentType` | `string` | No | `CC` | 证件类型（例如 EIN、PAS、CC）。默认：CC。 |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Enforcement Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInSEC": true,
    "details": {
      "id": "us-sec-10000001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "LegalEntity",
      "aliases": "LOPEZ GARCIA CAPITAL CORP",
      "addresses": "100 Wall Street, New York, NY",
      "phones": "+1-800-555-0199",
      "emails": "compliance@sample-sec-entity.com",
      "sanctions": "SEC PAUSE Alert and Enforcement Action",
      "dataset": "us_sec_pause",
      "firstSeen": "2019-02-14",
      "lastSeen": "2024-01-01"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Found)

```json
{
  "data": {
    "fullName": "JOHN DOE",
    "firstName": "JOHN",
    "lastName": "DOE",
    "foundInSEC": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

**U.S. Securities and Exchange Commission（SEC）**是联邦监管机构，负责保护投资者，维护公平、有序和高效的市场，并促进资本形成。

SEC 执法登记涵盖民事禁令诉讼、行政程序、交易暂停，以及用于识别谎称在美国已注册或持牌实体的 **PAUSE 名单**（*Public Alert: Unregistered Soliciting Entities*）。

---

## API 参考

### 使用场景

- **资本市场尽职调查：** 在机构准入之前，筛查经纪交易商、投资顾问和基金经理。
- **投资者保护：** 识别来自 SEC PAUSE 名单中未注册实体的招揽行为。
- **并购高管筛查：** 确保目标公司的高管和董事不存在有效的 SEC 任职资格取消或低价股（penny stock）禁令。

---

## 沙盒测试

| 查询对象 | 端点 | 预期结果 |
| :--- | :--- | :--- |
| 奇数证件号 `10000001` | `/v2/sec` | 找到 SEC 记录（`foundInSEC: true`）。 |
| 偶数证件号 `10000002` | `/v2/sec` | 无匹配记录（`foundInSEC: false`）。 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/sec
```

- 查询参数：`fullName`、`documentNumber`、`documentType`
