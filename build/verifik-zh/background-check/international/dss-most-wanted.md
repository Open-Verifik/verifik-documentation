# Diplomatic Security Service（DSS）头号通缉犯

> 筛查因伪造护照、签证欺诈、反间谍和恐怖主义而被通缉，且在 Rewards for Justice 计划下有有效悬赏的逃犯和嫌疑人。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/dss-most-wanted/

### Endpoint

**GET** `https://api.verifik.co/v2/dss-most-wanted`

筛查因伪造护照、签证欺诈、反间谍和恐怖主义而被通缉，且在 Rewards for Justice 计划下有有效悬赏的逃犯和嫌疑人。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 要搜索个人的全名或已知别名。未提供证件参数时必填。 Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 证件号码。未提供 fullName 时必填。 |
| `documentType` | `string` | No | `CC` | 证件类型（如 PAS、CC、DNI）。默认：CC。 |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Fugitive Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInDSS": true,
    "details": {
      "id": 10000001,
      "title": "MARIA ELENA LOPEZ GARCIA",
      "link": "https://rewardsforjustice.net/rewards/maria-elena-lopez-garcia",
      "slug": "maria-elena-lopez-garcia",
      "summary": "Wanted by DSS Rewards for Justice for transnational criminal violations."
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
    "foundInDSS": false,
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

**Diplomatic Security Service（DSS）**是 **U.S. Department of State** 的执法和安全部门，负责调查威胁外交安全的跨国犯罪，包括国际护照和签证欺诈、偷运人口、反间谍和国际恐怖主义。

Department of State 通过 **Rewards for Justice（RFJ）** 计划，为能够促成逮捕或定罪重要国际逃犯的信息提供高额奖金。

---

## API 参考

### 使用场景

- **身份核验与旅行筛查：** 标记涉嫌篡改护照、伪造签证或使用被盗证件的个人。
- **高风险背景调查：** 识别在 Rewards for Justice 计划下有有效联邦悬赏的对象。
- **移民与准入尽职调查：** 将外国公民和承包商候选人与国际外交安全登记进行比对。

---

## 沙盒测试

| 查询对象 | 端点 | 预期结果 |
| :--- | :--- | :--- |
| 奇数证件号 `10000001` | `/v2/dss-most-wanted` | 找到记录（`foundInDSS: true`）。 |
| 偶数证件号 `10000002` | `/v2/dss-most-wanted` | 无匹配记录（`foundInDSS: false`）。 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/dss-most-wanted
```

- 查询参数：`fullName`、`documentNumber`、`documentType`
