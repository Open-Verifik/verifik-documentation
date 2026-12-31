# 世界银行除名企业与个人

> 筛查因腐败、欺诈或串通行为而被禁止参与世界银行资助合同的供应商、承包商和个人。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/world-bank/

### Endpoint

**GET** `https://api.verifik.co/v2/world-bank`

筛查因腐败、欺诈或串通行为而被禁止参与世界银行资助合同的供应商、承包商和个人。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 要搜索的公司名称或个人姓名。未提供证件参数时必填。 Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 税务登记号或国民身份号码。未提供 fullName 时必填。 |
| `documentType` | `string` | No | `CC` | 证件类型（例如 NIT、EIN、CC、PAS）。默认：CC。 |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Debarment Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInWorldBank": true,
    "details": {
      "supplierId": 999999,
      "name": "MARIA ELENA LOPEZ GARCIA",
      "type": "F",
      "country": "United States",
      "address": "1818 H Street NW, Washington, DC 20433",
      "debarFromDate": "2022-01-01",
      "debarToDate": "2027-01-01",
      "debarReason": "Fraudulent Practices",
      "ineligibilityStatus": "Debarred"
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
    "foundInWorldBank": false,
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

**World Bank Listing of Ineligible Firms & Individuals** 收录受到制裁并被宣布无资格获得世界银行资助合同的企业和个人。禁入决定依据世界银行集团制裁程序，针对欺诈、腐败、串通、胁迫或阻挠行为作出。

根据 2010 年的 **Agreement for Mutual Enforcement of Debarment Decisions（多边交叉禁入协议）**，超过一年的禁入决定由参与的多边开发银行（IDB、ADB、EBRD 和 AfDB）相互执行。

---

## API 参考

### 使用场景

- **采购与招标合规：** 在授予合同之前，核实投标的工程公司和顾问未受到多边禁入。
- **多边融资合规：** 遵守国际开发项目中禁止向被禁入实体分包的准则。
- **企业供应商准入：** 筛查公共工程和基础设施项目中的全球供应商和联合体合作伙伴。

---

## 沙盒测试

| 查询对象 | 端点 | 预期结果 |
| :--- | :--- | :--- |
| 奇数证件号 `10000001` | `/v2/world-bank` | 找到禁入记录（`foundInWorldBank: true`）。 |
| 偶数证件号 `10000002` | `/v2/world-bank` | 无匹配记录（`foundInWorldBank: false`）。 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/world-bank
```

- 查询参数：`fullName`、`documentNumber`、`documentType`
