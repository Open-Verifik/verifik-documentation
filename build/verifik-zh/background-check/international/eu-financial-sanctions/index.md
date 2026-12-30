# 欧盟综合金融制裁（FSF）

> 将个人和实体与 EEAS 和 DG FISMA 维护的欧盟综合金融制裁文件（FSF）进行比对。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/eu-financial-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/eu-financial-sanctions`

将个人和实体与 EEAS 和 DG FISMA 维护的欧盟综合金融制裁文件（FSF）进行比对。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 要搜索的全名或公司名称。未提供证件参数时必填。 Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 证件号码。未提供 fullName 时必填。 |
| `documentType` | `string` | No | `CC` | 证件类型（例如 PAS、CC、DNI、NIT）。默认：CC。 |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Sanctions Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInEUFinancialSanctions": true,
    "details": {
      "id": "NK-EU-FSF-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "EU SANCTIONS ALIAS",
      "birthDate": "1980-05-12",
      "countries": "eu",
      "addresses": "Rue de la Loi 175, 1048 Brussels, Belgium",
      "identifiers": "FSF-12345",
      "programs": "EU-GLOBAL",
      "sanctions": "Council Regulation (EU) 2020/1998",
      "firstSeen": "2020-12-07T00:00:00",
      "lastSeen": "2026-10-30T00:00:00"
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
    "foundInEUFinancialSanctions": false,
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

**欧盟综合金融制裁数据库（FSF）**是由**欧洲对外行动署（EEAS）**以及金融稳定、金融服务和资本市场联盟总司（**DG FISMA**）维护的官方数据库。

其中包含依据理事会条例受到欧盟金融制裁的所有个人、团体和实体，制裁措施包括资产冻结、禁止提供资金或经济资源以及针对特定行业的限制。

---

## API 参考

### 使用场景

- **强制性欧盟制裁筛查：** 确保金融机构遵守欧盟的资产冻结令和贸易限制。
- **贸易与出口尽职调查：** 筛查贸易伙伴、收货人和买方，避免与受欧盟制裁方进行被禁止的交易。
- **供应商与企业 KYC：** 将受益所有人和企业实体与欧洲限制性措施进行比对。

---

## 沙盒测试

| 查询对象 | 端点 | 预期结果 |
| :--- | :--- | :--- |
| 奇数证件号 `10000001` | `/v2/eu-financial-sanctions` | 找到制裁记录（`foundInEUFinancialSanctions: true`）。 |
| 偶数证件号 `10000002` | `/v2/eu-financial-sanctions` | 无匹配记录（`foundInEUFinancialSanctions: false`）。 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/eu-financial-sanctions
```

- 查询参数：`fullName`、`documentNumber`、`documentType`
