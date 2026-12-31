# 欧盟恐怖分子制裁（CP931）

> 筛查依据欧盟关于打击恐怖主义的第 2001/931/CFSP 号共同立场被列名的个人和团体。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/eu-terrorists/

### Endpoint

**GET** `https://api.verifik.co/v2/eu-terrorists`

筛查依据欧盟关于打击恐怖主义的第 2001/931/CFSP 号共同立场被列名的个人和团体。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 要搜索的个人或团体全名。未提供证件参数时必填。 Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 证件号码。未提供 fullName 时必填。 |
| `documentType` | `string` | No | `CC` | 证件类型（如 PAS、CC、DNI）。默认：CC。 |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Designation Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInEUTerrorists": true,
    "details": {
      "id": "NK-EU-TERR-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "TERRORIST ALIAS 1;TERRORIST ALIAS 2",
      "birthDate": "1975-01-01",
      "countries": "eu",
      "identifiers": "EU99887766",
      "programs": "EU-TERR",
      "sanctions": "Common Position 2001/931/CFSP",
      "firstSeen": "2020-01-01T00:00:00",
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
    "foundInEUTerrorists": false,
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

欧盟关于打击恐怖主义的限制性措施，对所有欧盟个人、依据欧盟成员国法律设立的法律实体以及在欧盟境内开展的任何业务均具有法律约束力。

**欧盟第 2001/931/CFSP 号共同立场**和第 (EC) No 2580/2001 号理事会条例针对参与恐怖行为的个人、团体和实体规定了具体的限制性措施，实施资产冻结并禁止向其提供资金。

---

## API 参考

### 使用场景

- **制裁与 CTF 合规：** 遵守欧盟反恐怖融资法规和资产冻结义务。
- **跨境支付筛查：** 在执行 SEPA 和 SWIFT 电汇之前，筛查收款人和汇款人姓名。
- **客户准入：** 防止被列名的恐怖主义实体或关联个人通过准入。

---

## 沙盒测试

| 查询对象 | 端点 | 预期结果 |
| :--- | :--- | :--- |
| 奇数证件号 `10000001` | `/v2/eu-terrorists` | 找到列名记录（`foundInEUTerrorists: true`）。 |
| 偶数证件号 `10000002` | `/v2/eu-terrorists` | 无匹配记录（`foundInEUTerrorists: false`）。 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/eu-terrorists
```

- 查询参数：`fullName`、`documentNumber`、`documentType`
