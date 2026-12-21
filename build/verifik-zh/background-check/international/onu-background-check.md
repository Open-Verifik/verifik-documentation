# 联合国（ONU）背景核查

> 该 API 提供一种简便高效的方式，用于核验某人或机构是否被列入联合国制裁名单。通过提交证件类型与证件号码等身份信息，用户可快速判断个人或组织是否受到国际制裁。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/onu-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/onu`

通过 documentType 与 documentNumber，或直接使用 fullName，查询联合国制裁名单中是否存在某人或某机构。返回结果可用于全球合规、KYC、AML 等流程，对交易对手进行筛查。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | 待请求的证件类型。 Example: `CC`. |
| `documentNumber` | `string` | No | — | 待查询的证件号码，不含空格或圆点。 Example: `80251972`. |
| `fullName` | `string` | No | — | 可不传 documentType 与 documentNumber，而直接传入个人或企业的姓名/名称。 |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80251972"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1234567894",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInONU": true
  },
  "signature": {
    "dateTime": "August 4, 2022 3:57 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

> **INFO: 计费说明**
- **按姓名查询（提供 `fullName`）：** 即使同时传入证件参数，也按 `world_api_onu`（标准费率 **$0.10**）计费。
- **按证件查询（未提供 `fullName`，仅提供 `documentType` + `documentNumber`）：** Verifik 会先通过官方渠道解析姓名，再筛查联合国制裁名单，按 `world_api_onu_document`（标准费率 **$0.30**，记录为 `dynamic_query_premium`）计费。
- **名单不可用时：** 若官方名单下载或解析失败，API 返回 **HTTP 409（`data_source_unavailable_try_again`）**，**费用为 $0**（不扣除积分）。

> **INFO**
有关支持的**证件类型**及其专属必填参数的完整清单，请参阅 [证件类型](/background-check/document-types) 指南。

## API 参考

### 使用场景

- **国际合规：** 在客户开通或交易前对照联合国制裁名单核验个人与实体。
- **风险评估：** 降低与受制裁对象相关的财务与声誉风险。
- **监管项目：** 满足银行、金融、保险等行业的 KYC/AML 要求。

### 备注

- **联合国制裁名单核验**：覆盖个人与实体。
- **结构化响应**：便于集成；上文提供 JavaScript、Python、PHP、Swift 等示例。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/onu
```

- Query params: `documentType`, `documentNumber`, `fullName`
