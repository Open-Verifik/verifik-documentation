# U.S. Consolidated Screening List（CSL）

> 将个人和公司与美国商务部、国务院和财政部维护的 12 份联邦出口管制和受限方名单进行比对。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/us-consolidated-screening-list/

### Endpoint

**GET** `https://api.verifik.co/v2/csl`

将个人和公司与美国商务部、国务院和财政部维护的 12 份联邦出口管制和受限方名单进行比对。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 完整的企业实体名称或个人姓名（例如 HUAWEI TECHNOLOGIES）。 |
| `documentNumber` | `string` | Conditional | — | 税号、国家登记号或护照号。 |
| `documentType` | `string` | No | — | 证件类型（例如 NIT、PAS、EIN）。 |

### Example Query

```json
{
  "fullName": "HUAWEI TECHNOLOGIES"
}
```

### Sample Responses

#### 200 (Target Found on CSL)

```json
{
  "data": {
    "fullName": "HUAWEI TECHNOLOGIES CO., LTD.",
    "foundInCSL": true,
    "totalMatches": 1,
    "details": {
      "sourceList": "BIS Entity List (EL)",
      "entityId": "CSL-83921",
      "name": "Huawei Technologies Co., Ltd.",
      "type": "Entity",
      "programs": [
        "EAR Part 744 Supp. 4"
      ],
      "federalRegisterNotice": "84 FR 22961",
      "standardOrder": "For all items subject to the EAR, see license requirement specifics in 744.11.",
      "addresses": [
        {
          "address": "Bantian, Longgang District",
          "city": "Shenzhen",
          "country": "China"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:45:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not on CSL)

```json
{
  "data": {
    "fullName": "ACME LOGISTICS CORP",
    "foundInCSL": false,
    "totalMatches": 0,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:45:00",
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

> **INFO: 计费说明**
- **按姓名查询（提供 `fullName`）：** 即使同时传入证件参数，也按 `world_api_csl`（标准费率 **$0.10**）计费。
- **按证件查询（未提供 `fullName`，仅提供 `documentType` + `documentNumber`）：** Verifik 会先通过官方渠道解析姓名，再筛查美国 CSL 名单，按 `world_api_csl_document`（标准费率 **$0.30**，记录为 `dynamic_query_premium`）计费。
- **名单不可用时：** 若官方 CSL 数据下载或解析失败，API 返回 **HTTP 409（`data_source_unavailable_try_again`）**，**费用为 $0**（不扣除积分）。

**Consolidated Screening List（CSL）**由 **U.S. International Trade Administration（ITA）** 与商务部、国务院和财政部合作维护，将 **12 份不同的出口筛查和贸易限制名单**整合到统一的联邦信息库中。

与 CSL 所列方开展业务可能违反美国 Export Administration Regulations（EAR）、International Traffic in Arms Regulations（ITAR）或贸易制裁制度，并导致严厉的民事和刑事处罚、货物被扣押以及丧失美国出口权限。

---

## 整合的 12 份联邦名单

Verifik 的 CSL API 可同时筛查全部 12 份官方名单：

| 机构 | 名单名称 | 缩写 | 监管目的 |
| :--- | :--- | :--- | :--- |
| **DOC (BIS)** | **Entity List** | `EL` | 存在将物项转用于大规模杀伤性武器或军事最终用途风险的各方。 |
| **DOC (BIS)** | **Denied Persons List** | `DPL` | 被拒绝给予美国出口权限的个人和实体。 |
| **DOC (BIS)** | **Unverified List** | `UVL` | BIS 无法完成最终用途核查的各方。 |
| **DOC (BIS)** | **Military End User List** | `MEU` | 受特殊出口许可要求约束的军事最终用户。 |
| **DOS (DDTC)** | **ITAR Debarred** | `DTC` | 被取消参与国防物品和服务出口资格的实体。 |
| **DOS (ISN)** | **Nonproliferation Sanctions** | `ISN` | 因违反化学、生物或导弹不扩散规定而受到制裁。 |
| **Treasury (OFAC)** | **Sectoral Sanctions Identifications** | `SSI` | 在俄罗斯特定经济领域（能源、国防、金融）运营的目标。 |
| **Treasury (OFAC)** | **Foreign Sanctions Evaders** | `FSE` | 协助规避对叙利亚和伊朗制裁的非美国人士。 |
| **Treasury (OFAC)** | **Non-SDN CMIC** | `CMIC` | 中国军工复合体的国防和监控技术企业。 |
| **Treasury (OFAC)** | **Non-SDN Palestinian Legislative Council** | `PLC` | 以哈马斯名单当选、受到禁令限制的巴勒斯坦立法委员会成员。 |
| **Treasury (OFAC)** | **CAPTA List** | `CAPTA` | 受代理行账户限制的外国金融机构。 |
| **Treasury (OFAC)** | **Non-SDN Menu-Based Sanctions** | `NS-MBS` | 由 Executive Order 规定的特定制裁禁令。 |

---

## API 参考

### 使用场景

- **全球贸易与供应链合规：** 防止被禁止的硬件、软件和技术出口、转让及转运。
- **承包商与供应商筛查：** 确保国际供应商和分销商未受到 BIS 或 ITAR 禁止令。
- **跨境并购：** 核实收购目标实体未违反 EAR 出口管制规定。

---

## 沙盒测试

| 查询对象 | 预期结果 |
| :--- | :--- |
| `HUAWEI TECHNOLOGIES` | 被列名实体（`foundInCSL: true`，名单：`BIS Entity List`）。 |
| `ACME LOGISTICS CORP` | 无贸易限制匹配记录（`foundInCSL: false`）。 |

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/csl
```

- 查询参数：`fullName`、`documentNumber`、`documentType`
