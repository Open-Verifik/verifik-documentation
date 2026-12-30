# 美洲开发银行（IDB）制裁

> 筛查因腐败、欺诈或胁迫行为而受到美洲开发银行集团制裁的企业和个人。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/iadb-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/iadb-sanctions`

筛查因腐败、欺诈或胁迫行为而受到美洲开发银行集团制裁的企业和个人。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 要搜索的企业或个人全名。未提供证件参数时必填。 Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 企业税号或国民身份号码。未提供 fullName 时必填。 |
| `documentType` | `string` | No | `CC` | 证件类型（例如 NIT、EIN、CC、PAS）。默认：CC。 |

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
    "foundInIADB": true,
    "details": {
      "id": "NK-IADB-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "LegalEntity",
      "aliases": "IADB SANCTIONED ALIAS",
      "countries": "us",
      "sanctions": "Sanctioned for Prohibited Practices - Fraud",
      "programs": "IDB-SANCTIONS",
      "firstSeen": "2022-06-01T00:00:00",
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
    "foundInIADB": false,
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

**美洲开发银行（IDB / BID）**制裁名单包含因在 IDB 资助的活动中从事被禁止行为（包括欺诈、腐败、串通和胁迫）而受到 IDB 集团制裁委员会制裁的企业和个人。

IDB 集团实施的制裁包括公开禁入、附条件不禁入和谴责，并通过 2010 年《交叉禁入协议》在各参与的多边开发银行（MDB）中全球执行。

---

## API 参考

### 使用场景

- **拉丁美洲基础设施尽职调查：** 筛查竞标拉丁美洲和加勒比地区基础设施项目的承包商和工程公司。
- **交叉禁入核验：** 在签订联合体或合资协议之前，确保符合多边银行的制裁规定。
- **供应商诚信计划：** 依据机构反腐败准则，为供应商合规保留自动化审计记录。

---

## 沙盒测试

| 查询对象 | 端点 | 预期结果 |
| :--- | :--- | :--- |
| 奇数证件号 `10000001` | `/v2/iadb-sanctions` | 找到制裁记录（`foundInIADB: true`）。 |
| 偶数证件号 `10000002` | `/v2/iadb-sanctions` | 无匹配记录（`foundInIADB: false`）。 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/iadb-sanctions
```

- 查询参数：`fullName`、`documentNumber`、`documentType`
