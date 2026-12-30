# ICIJ Offshore Leaks 数据库

> 在 Panama Papers、Pandora Papers 和 Paradise Papers 中筛查最终受益所有人、秘密离岸空壳公司、董事和信托。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/icij-offshore-leaks/

### Endpoint

**GET** `https://api.verifik.co/v2/offshore-leaks`

在 Panama Papers、Pandora Papers 和 Paradise Papers 中筛查最终受益所有人、秘密离岸空壳公司、董事和信托。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 个人姓名（高管、股东、受益人）或离岸法律实体名称（例如 MOSSACK FONSECA）。 |
| `documentNumber` | `string` | Conditional | — | 税务识别号或国家登记号。 |
| `documentType` | `string` | No | — | 证件类型（例如 NIT、CC、PAS）。 |

### Example Query

```json
{
  "fullName": "MOSSACK FONSECA"
}
```

### Sample Responses

#### 200 (Offshore Links Detected)

```json
{
  "data": {
    "fullName": "MOSSACK FONSECA & CO.",
    "foundInOffshoreLeaks": true,
    "totalMatches": 1,
    "details": [
      {
        "entityName": "MOSSACK FONSECA & CO. (BVI) LTD.",
        "sourceLeak": "Panama Papers",
        "role": "Intermediary / Corporate Service Provider",
        "jurisdiction": "British Virgin Islands",
        "linkedTo": "Over 14,000 offshore entities registered in Tortola and Panama",
        "serviceProvider": "Mossack Fonseca",
        "status": "Active / Historical records",
        "nodeId": "10000001"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 21:10:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / No Offshore Records)

```json
{
  "data": {
    "fullName": "BOGOTA LOGISTICS S.A.S.",
    "foundInOffshoreLeaks": false,
    "totalMatches": 0,
    "details": []
  },
  "signature": {
    "dateTime": "2026-10-30 21:10:00",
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

揭示隐藏在离岸保密司法辖区中的**最终受益所有权（UBO）**和不透明的公司架构，是欧盟第 5 号/第 6 号 AML 指令、FinCEN Corporate Transparency Act 以及国际税务透明标准（FATCA / CRS）的监管要求。

**International Consortium of Investigative Journalists（ICIJ）Offshore Leaks Database** 收录了在多次重大调查披露中泄露的超过 **800,000 家离岸公司、基金会、信托和中介机构**：

- **Panama Papers** (Mossack Fonseca)
- **Pandora Papers**（14 家离岸公司服务提供商）
- **Paradise Papers**（Appleby 和 Asiaciti Trust）
- **Offshore Leaks 与 Bahamas Leaks**
- **FinCEN Files**

---

## API 参考

### 使用场景

- **最终受益所有人（UBO）识别：** 层层追溯公司架构，找出不记名股票和名义董事背后真正的个人受益所有人。
- **避税天堂与空壳公司风险：** 发现位于英属维尔京群岛（BVI）、巴拿马、巴哈马、萨摩亚和塞浦路斯的未披露离岸账户和资产。
- **强化尽职调查（EDD）：** 识别与避税调查相关的政治人物、企业高管和商业交易对手。

---

## 沙盒测试

| 查询对象 | 预期结果 |
| :--- | :--- |
| `MOSSACK FONSECA` | 找到离岸中介机构记录（`foundInOffshoreLeaks: true`，Panama Papers）。 |
| `BOGOTA LOGISTICS` | 无匹配记录（`foundInOffshoreLeaks: false`）。 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/offshore-leaks
```

- 查询参数：`fullName`、`documentNumber`、`documentType`
