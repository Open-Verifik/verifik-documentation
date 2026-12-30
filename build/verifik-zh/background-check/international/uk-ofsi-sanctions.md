# 英国 OFSI 综合制裁名单

> 比对英国 Office of Financial Sanctions Implementation（OFSI）和 FCDO 的综合名单，满足脱欧后的 SAMLA 制裁合规要求。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/uk-ofsi-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/ofsi`

比对英国 Office of Financial Sanctions Implementation（OFSI）和 FCDO 的综合名单，满足脱欧后的 SAMLA 制裁合规要求。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 对象或企业名称（例如 ROMAN ABRAMOVICH）。 Example: `ROMAN ARKADYEVICH ABRAMOVICH`. |
| `documentNumber` | `string` | Conditional | — | 护照号、国民身份证号或公司注册号。 |
| `documentType` | `string` | No | — | 证件类型（例如 PAS、CC）。 |

### Example Query

```json
{
  "fullName": "ROMAN ARKADYEVICH ABRAMOVICH"
}
```

### Sample Responses

#### 200 (Designated Target Detected)

```json
{
  "data": {
    "fullName": "ROMAN ARKADYEVICH ABRAMOVICH",
    "firstName": "ROMAN",
    "lastName": "ABRAMOVICH",
    "foundInOFSI": true,
    "details": {
      "groupID": "14212",
      "name": "Roman Arkadyevich ABRAMOVICH",
      "nameNonLatinScript": "Роман Аркадьевич Абрамович",
      "regimeName": "Russia (Sanctions) (EU Exit) Regulations 2019",
      "sanctionsImposed": [
        "Asset freeze",
        "Disqualification from acting as a company director",
        "Trust services sanctions",
        "Travel ban"
      ],
      "individualOrEntity": "Individual",
      "dob": "1966-10-24",
      "nationality": "Russia, Israel, Portugal",
      "passportNumber": "4509******",
      "lastUpdated": "2026-04-12"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 21:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Found)

```json
{
  "data": {
    "fullName": "DAVID WILLIAMS",
    "firstName": "DAVID",
    "lastName": "WILLIAMS",
    "foundInOFSI": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 21:00:00",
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

**Office of Financial Sanctions Implementation（OFSI）**隶属于 **HM Treasury**，是依据 **Sanctions and Anti-Money Laundering Act 2018（SAMLA）** 负责在英国实施和执行金融制裁的法定机构。

英国金融制裁适用于英国领土和领海内的所有人，以及位于世界任何地方的所有英国人（英国国民和在英国注册成立的实体）。违反金融制裁属于严重刑事犯罪，最高可判处七年监禁，并处以最高 £1 million（100 万英镑）或违规金额 50% 的民事罚款。

---

## 涵盖的英国制裁制度

OFSI 综合名单涵盖依据不同地缘政治和专题制裁制度列名的 8,900 多个个人、企业、船舶和飞机：

- **地域制裁制度：** 俄罗斯、白俄罗斯、伊朗、朝鲜（DPRK）、叙利亚、委内瑞拉、缅甸。
- **专题制裁制度：** 全球反腐败、全球人权（*马格尼茨基式*）、反恐、网络、化学武器和虚假信息。

---

## API 参考

### 使用场景

- **英国与英镑金融交易：** 确保以 GBP 计价或通过英国清算机构进行的付款、贷款和托管存款不涉及被列名人员。
- **企业与财富咨询：** 筛查受益所有人和信托受益人，以遵守英国关于信托服务的禁令。
- **海事与航空保险：** 防止为 OFSI 列名名单上的船舶和飞机承保。

---

## 沙盒测试

| 查询对象 | 预期结果 |
| :--- | :--- |
| `ROMAN ABRAMOVICH` | 匹配被指定对象（`foundInOFSI: true`，资产冻结和取消董事资格）。 |
| `DAVID WILLIAMS` | 无匹配记录（`foundInOFSI: false`）。 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/ofsi
```

- 查询参数：`fullName`、`documentNumber`、`documentType`
