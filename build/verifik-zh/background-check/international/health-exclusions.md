# 美国医疗排除名单（HHS OIG LEIE）

> 将医疗服务提供者和实体与美国 HHS Office of Inspector General 的 List of Excluded Individuals and Entities（LEIE）进行比对。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/health-exclusions/

### Endpoint

**GET** `https://api.verifik.co/v2/health-exclusions`

将医疗服务提供者和实体与美国 HHS Office of Inspector General 的 List of Excluded Individuals and Entities（LEIE）进行比对。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 要搜索的医疗服务提供者全名或公司名称。未提供证件参数时必填。 Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | National Provider Identifier（NPI）、税号或身份证件号码。未提供 fullName 时必填。 |
| `documentType` | `string` | No | `CC` | 证件类型（例如 NPI、EIN、PAS、CC）。默认：CC。 |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Exclusion Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInHealthExclusions": true,
    "details": {
      "id": "us-hhs-10000001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "LOPEZ GARCIA, MARIA ELENA",
      "birthDate": "1980-05-15",
      "addresses": "123 Federal Way, Miami, FL 33101",
      "identifiers": "NPI:10000001",
      "sanctions": "1128(a)(1) - Conviction of program-related crimes",
      "firstSeen": "2016-07-20",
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
    "foundInHealthExclusions": false,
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

**List of Excluded Individuals and Entities（LEIE）**由 **U.S. Department of Health and Human Services Office of Inspector General（HHS OIG）** 依据 Social Security Act 第 1128 条和第 1156 条管理。

被列入 LEIE 的医疗从业者、诊所、药房和账单代理机构，不得参与包括 Medicare、Medicaid 和 TRICARE 在内的联邦医疗项目，也不得从中获得付款。医疗机构若雇用被排除方或与其签约，将面临强制性民事罚款（Civil Monetary Penalties，CMP）。

---

## API 参考

### 使用场景

- **医疗服务提供者资质审查：** 在入职前以及任职期间定期筛查医生、护士、专科医师和行政人员。
- **供应商筛查：** 确保医疗设备供应商、药房和账单代理机构有资格向联邦医疗项目收费。
- **预防 CMP 监管处罚：** 避免因与被联邦排除的医疗实体签约而受到法定处罚。

---

## 沙盒测试

| 查询对象 | 端点 | 预期结果 |
| :--- | :--- | :--- |
| 奇数证件号 `10000001` | `/v2/health-exclusions` | 找到排除记录（`foundInHealthExclusions: true`）。 |
| 偶数证件号 `10000002` | `/v2/health-exclusions` | 无匹配记录（`foundInHealthExclusions: false`）。 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/health-exclusions
```

- 查询参数：`fullName`、`documentNumber`、`documentType`
