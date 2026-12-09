# 哥伦比亚警方犯罪记录核查

> 通过 GET 或 POST /v2/co/policia/consultar 查询哥伦比亚警方犯罪记录。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/colombia-police-record-check/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/consultar`

哥伦比亚警方犯罪记录核查根据宪法第 248 条，确认当事人是否与司法机关存在未决事项。通过 GET（查询参数）或 POST（JSON 正文）发送 documentType 和 documentNumber。成功的 data 包含 documentType、documentNumber、firstName、lastName、fullName、arrayName 和 details。适用于招聘、入职和尽职调查背景核验。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 证件类型。有效值：CC、CE、PPT、PA、DP。DP 为 Documento Diplomático（外交证件）。PPT 可接受；警方门户将其按护照映射。 |
| `documentNumber` | `string` | Yes | — | 待查询人员的证件号码，不含空格或圆点。 Example: `1032386359`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1032386359"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1032386359",
    "firstName": "LILIA MANUELA",
    "lastName": "LESPORT FERNANDEZ",
    "fullName": "LILIA MANUELA LESPORT FERNANDEZ",
    "arrayName": [
      "LILIA",
      "MANUELA",
      "LESPORT",
      "FERNANDEZ"
    ],
    "details": "NO TIENE ASUNTOS PENDIENTES CON LAS AUTORIDADES JUDICIALES de conformidad con lo establecido en el artículo 248 de la Constitución Política de Colombia."
  },
  "signature": {
    "dateTime": "March 13, 2024 10:48 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "7QS69"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409（缺少参数）

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409（无效证件类型）

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,CE,PPT,PA,DP]"
}
```

#### 409（上游不可用）

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

> **INFO**
有关支持的**证件类型**及其专属必填参数的完整清单，请参阅 [证件类型](/background-check/document-types) 指南。

## API 参考

### 备注（Notes）

- 同时支持 **GET** 和 **POST**。POST 在 JSON 正文中发送相同字段。
- 警方门户按 **姓（apellidos）在前、名（nombres）在后** 显示。Verifik 先返回名：`firstName` 为 `LILIA MANUELA`，`lastName` 为 `LESPORT FERNANDEZ`，`fullName` 为 `LILIA MANUELA LESPORT FERNANDEZ`，`arrayName` 为名在前、姓在后。
- 生产环境的 `data.details` 仅包含 **NO TIENE** / **REGISTRA ASUNTOS** 那一句。宪法说明文字会被去除。
- 沙箱响应可能还包含 `legend`。不要将 `legend` 视为生产环境保证字段。
- 允许的 `documentType` 为 **CC**、**CE**、**PPT**、**PA**、**DP**（Documento Diplomático）。**PPT** 可接受；门户按护照映射。
- 此路由不需要签发 `date`（RNMC 需要）。
- 上游或验证码临时故障会返回 **409**，代码为 `Endpoint_out_of_service` 或 `captcha_failed`。
- 查询待履行矫正措施请使用 [哥伦比亚 — RNMC 纠正措施](/verifik-zh/background-check/colombia-police-compliance-corrective-measures)（`GET /v2/co/policia/rnmc`）。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/policia/consultar
```

- Query params: `documentType`, `documentNumber`
