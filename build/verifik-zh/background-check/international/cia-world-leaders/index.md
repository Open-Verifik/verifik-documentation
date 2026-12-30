# CIA World Leaders — 国家元首和内阁成员

> 通过官方 Chiefs of State 名录筛查全球外国国家元首、内阁部长和央行行长，满足政治公众人物（PEP）合规要求。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/cia-world-leaders/

### Endpoint

**GET** `https://api.verifik.co/v2/cia-world-leaders`

通过官方 Chiefs of State 名录筛查全球外国国家元首、内阁部长和央行行长，满足政治公众人物（PEP）合规要求。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 要搜索对象的全名（例如 GUSTAVO PETRO）。 |
| `documentNumber` | `string` | Conditional | — | 证件号码。与 documentType 一起提供时，Verifik 会在筛查前获取公民姓名。 |
| `documentType` | `string` | No | — | 证件类型（例如 CC、PAS）。 |
| `country` | `string` | No | — | 按国家名称或 ISO-2 代码筛选（例如 Colombia、CO）。 |

### Example Query

```json
{
  "fullName": "GUSTAVO PETRO",
  "country": "Colombia"
}
```

### Sample Responses

#### 200 (PEP Detected)

```json
{
  "data": {
    "fullName": "GUSTAVO FRANCISCO PETRO URREGO",
    "firstName": "GUSTAVO FRANCISCO",
    "lastName": "PETRO URREGO",
    "foundInWorldLeaders": true,
    "totalMatches": 1,
    "details": [
      {
        "name": "Gustavo PETRO Urrego",
        "country": "Colombia",
        "title": "President",
        "department": "Office of the President",
        "updatedAt": "2026-08-15"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:35:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Not Found / Clean)

```json
{
  "data": {
    "fullName": "JOHN DOE",
    "firstName": "JOHN",
    "lastName": "DOE",
    "foundInWorldLeaders": false,
    "totalMatches": 0,
    "details": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:35:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

根据 **FATF 第 12 项建议**，金融机构、金融科技公司和受监管实体必须识别外国**政治公众人物（PEP）**、其直系亲属和密切关系人。

**Central Intelligence Agency（CIA）的 Chiefs of State and Cabinet Members of Foreign Governments** 名录提供 190 多个国家高级政府领导层的权威全球信息，收录国家元首、总理、内阁部长、央行行长和外交领导人。

---

## API 参考

### 使用场景

- **外国 PEP 筛查：** 在客户准入过程中识别高风险政府人物，以便采取强化尽职调查（EDD）措施。
- **跨境银行与财富管理：** 在国际交易中识别主权财富管理人、财政部长和央行领导层。
- **反腐败合规（FCPA 与 UK Bribery Act）：** 降低与国有企业（SOE）和外国政府官员往来时的风险。

---

## 沙盒测试

| 查询值 | 国家 | 预期结果 |
| :--- | :--- | :--- |
| `GUSTAVO PETRO` | `Colombia` | 匹配外国 PEP（`foundInWorldLeaders: true`，职务："President"）。 |
| `JOHN DOE` | 任意 | 无匹配记录（`foundInWorldLeaders: false`）。 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/cia-world-leaders
```

- 查询参数：`fullName`、`documentNumber`、`documentType`、`country`
