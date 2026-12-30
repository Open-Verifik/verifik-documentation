# 美国国务院恐怖主义认定

> 比对美国 Department of State 的 Foreign Terrorist Organizations（FTO）、Terrorist Exclusion List（TEL）以及 Executive Order 13224 列名对象。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/us-state-terrorists/

### Endpoint

**GET** `https://api.verifik.co/v2/us-terrorists`

比对美国 Department of State 的 Foreign Terrorist Organizations（FTO）、Terrorist Exclusion List（TEL）以及 Executive Order 13224 列名对象。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 完整的实体名称、团体名称或个人成员姓名（例如 AL-QA'IDA）。 Example: `AL-QAIDA`. |
| `documentNumber` | `string` | Conditional | — | 护照号或国家登记号。 |
| `documentType` | `string` | No | — | 证件类型（例如 PAS、CC）。 |

### Example Query

```json
{
  "fullName": "AL-QAIDA"
}
```

### Sample Responses

#### 200 (Designation Detected)

```json
{
  "data": {
    "fullName": "AL-QA'IDA",
    "foundInUSTerrorists": true,
    "totalMatches": 1,
    "details": {
      "name": "Al-Qa'ida",
      "type": "Organization",
      "designationTypes": [
        "Foreign Terrorist Organization (FTO)",
        "Specially Designated Global Terrorist (SDGT)",
        "Terrorist Exclusion List (TEL)"
      ],
      "aliases": [
        "The Base",
        "Islamic Army",
        "Qa'idat al-Jihad",
        "AQ"
      ],
      "legalBasis": "INA Section 219 / E.O. 13224",
      "designationDate": "1999-10-08",
      "remarks": "Designated for transnational terrorist acts and extremist militancy."
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:55:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Designated)

```json
{
  "data": {
    "fullName": "GLOBAL TRADING LLC",
    "foundInUSTerrorists": false,
    "totalMatches": 0,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:55:00",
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

**U.S. Department of State** 会同 Department of Justice 和 Department of the Treasury，依据以下法定权限对参与全球恐怖主义的个人、团体和慈善组织进行列名：

1. **Foreign Terrorist Organizations（FTO）**：依据 **Immigration and Nationality Act（INA）第 219 条**列名。根据联邦法律（18 U.S.C. § 2339B），任何人故意向 FTO 提供物质支持或资源均属违法。
2. **Specially Designated Global Terrorists（SDGT）**：依据 **Executive Order 13224** 列名，冻结受美国管辖的所有财产和财产权益。
3. **Terrorist Exclusion List（TEL）**：依据 **USA PATRIOT Act** 第 411 条设立，禁止关联个人进入美国。

---

## API 参考

### 使用场景

- **法定 CFT 合规：** 满足联邦反恐怖融资要求，避免 18 U.S.C. § 2339B 规定的严重刑事责任。
- **跨境支付与汇款：** 阻断流向被列名恐怖主义网络、幌子组织和非法慈善机构的非法资金。
- **国防、航空航天与航运：** 确保物流和船舶租赁不会将货运舱位出租给被列名组织。

---

## 沙盒测试

| 查询对象 | 预期结果 |
| :--- | :--- |
| `AL-QAIDA` | 匹配恐怖组织（`foundInUSTerrorists: true`，FTO / SDGT）。 |
| `GLOBAL TRADING LLC` | 无匹配记录（`foundInUSTerrorists: false`）。 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/us-terrorists
```

- 查询参数：`fullName`、`documentNumber`、`documentType`
