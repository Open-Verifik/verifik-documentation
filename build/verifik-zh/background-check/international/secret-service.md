# U.S. Secret Service 头号通缉逃犯

> 筛查因重大金融欺诈、勒索软件团伙、银行欺诈和伪造货币而被 U.S. Secret Service 通缉的逃犯。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/secret-service/

### Endpoint

**GET** `https://api.verifik.co/v2/secret-service`

筛查因重大金融欺诈、勒索软件团伙、银行欺诈和伪造货币而被 U.S. Secret Service 通缉的逃犯。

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
    "foundInSecretService": true,
    "details": {
      "name": "MARIA ELENA LOPEZ GARCIA",
      "reward": "$1,000,000",
      "image": "https://www.secretservice.gov/sites/default/files/styles/wanted/sample.jpg",
      "link": "https://www.secretservice.gov/investigations/mostwanted/maria-elena-lopez-garcia"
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
    "foundInSecretService": false,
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

**United States Secret Service（USSS）**是 **Department of Homeland Security** 下属机构，负责调查重大金融犯罪、跨国网络犯罪、支付系统欺诈、勒索软件攻击、身份盗用和伪造货币。

USSS Most Wanted 名单追踪面临联邦起诉、有有效逮捕令且悬赏数百万美元的国际嫌疑人和网络犯罪分子。

---

## API 参考

### 使用场景

- **反欺诈与金融犯罪筛查：** 发现因大规模电信欺诈、利用支付处理商漏洞或入侵银行系统而被通缉的嫌疑人。
- **网络安全与高管尽职调查：** 将关键技术人员和第三方承包商与联邦网络犯罪观察名单进行比对。
- **AML / SAR 调查：** 将标记的交易与 Secret Service 通缉逃犯进行交叉比对。

---

## 沙盒测试

| 查询对象 | 端点 | 预期结果 |
| :--- | :--- | :--- |
| 奇数证件号 `10000001` | `/v2/secret-service` | 重点通缉逃犯（`foundInSecretService: true`）。 |
| 偶数证件号 `10000002` | `/v2/secret-service` | 无匹配记录（`foundInSecretService: false`）。 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/secret-service
```

- 查询参数：`fullName`、`documentNumber`、`documentType`
