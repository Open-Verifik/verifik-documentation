# RUNT 的 SOAT 与 RTM 验证

> 核验哥伦比亚车辆的强制保险（SOAT）和技术检验（RTM）状态。用于交通合规的实时 API。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/runt-vehicle-soat-rtm/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehiculo`

核验哥伦比亚车辆的强制保险（SOAT）和技术检验（RTM）状态。用于交通合规的实时 API。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 证件类型。允许的值：CC、CE、PA、RC、NIT。 |
| `documentNumber` | `string` | Yes | — | 车辆所有人的证件号码，不含空格或句点。 Example: `123456789`. |
| `plate` | `string` | Yes | — | 要查询的车牌。 Example: `ABC123`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "plate": "XXXXX",
    "vehicleInformation": {
      "color": "PLATEADO",
      "brand": "CHERY",
      "line": "QQ3 SQR7080 S116",
      "status": "ACTIVO",
      "enrollmentDate": "07/10/2010",
      "plate": "XXXXX"
    },
    "soat": {
      "valid": true,
      "expeditionDate": "10/09/2021",
      "dueDate": "11/09/2022",
      "coverageStartDate": "12/09/2021",
      "soatNumber": "XXXXXX"
    },
    "techReview": {
      "valid": true,
      "reviewNumber": "XXXXX",
      "expeditionDate": "12/09/2021",
      "dueDate": "12/09/2022",
      "requireTechReview": true
    },
    "consultationDateTime": "2022-03-03T17:10:00.568Z"
  },
  "signature": {
    "dateTime": "March 3, 2022 12:10 PM",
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
  "message": "missing documentType\n. missing documentNumber\n. missing plate\n"
}
```

#### 409 - Invalid Document Type

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC]"
}
```

Verifik 的 SOAT 与 RTM 验证 API 可实时查询在哥伦比亚登记车辆的强制性文件状态：交通事故强制保险（SOAT）和机械技术检验（RTM）。

此服务对确保车辆符合哥伦比亚交通法规至关重要，有助于避免罚款和法律问题。

## API 返回哪些信息？

使用车牌和所有人证件进行查询时，API 返回：

-   **SOAT 状态**：有效性、保单号、保险公司、签发日期和到期日期。
-   **RTM 状态**：有效性、证书编号、检测中心、签发日期和到期日期。
-   **车辆详情**：品牌、系列、型号、颜色和登记状态。
-   **所有人核验**：确认与车辆关联的证件号码。

## 业务使用场景

RUNT 的 SOAT 与 RTM 查询 API 广泛用于：

-   **保险公司**：在签发新保单或处理理赔之前核实当前承保情况。
-   **车队管理**：自动监控到期日期并安排续期。
-   **网约车应用**：确保司机车辆合法合规运营。
-   **交通管理部门**：自动化合规检查和执法。

## 合规与数据质量

### 合规性、可用性与准确性

API 直接连接 RUNT 等官方来源，确保：

-   经过核实的最新信息。
-   高可用性和最佳响应时间。
-   符合交通法规。

### 其他技术信息

-   **方法**：GET
-   **响应格式**：JSON
-   **更新频率**：实时
-   **官方来源**：哥伦比亚 RUNT
-   **覆盖范围**：全国

## 关于 Verifik

Verifik 是一个身份核验与合规平台，将企业与拉丁美洲各地的官方数据源连接起来。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/co/runt/vehiculo
```

- 查询参数：`documentType`、`documentNumber`、`plate`
