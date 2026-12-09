# 厄瓜多尔身份核验

> 使用 CCEC 号码核验厄瓜多尔公民身份，对接官方数据源，适用于 KYC 与合规。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/ecuador/

### Endpoint

**GET** `https://api.verifik.co/v2/ec/cedula`

使用 documentType=CCEC 与 documentNumber 查询厄瓜多尔公民身份。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 仅 CCEC。 |
| `documentNumber` | `string` | Yes | — | 证件号码，不含空格或句点。 Example: `0102260098`. |

### Example Query

```json
{
  "documentType": "CCEC",
  "documentNumber": "0102260098"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CCEC",
    "documentNumber": "123456789",
    "firstName": "Luis",
    "lastName": "Vega",
    "fullName": "Luis Vega"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  },
  "id": "EC001"
}
```

#### 400

```json
{
  "message": "Invalid document number",
  "code": "INVALID_DOCUMENT"
}
```

Verifik 身份核验 API 可对接厄瓜多尔官方记录，核验公民身份，简化 KYC、防范欺诈并满足合规要求。

## 此 API 验证哪些内容？

- **姓名与 CCEC 号码**：支持 *Cédula de Ciudadanía Ecuatoriana*（CCEC）。
- **身份匹配**：确认姓名与证件号码一致。

## API 参考

### 备注

- 证件号码请勿包含空格或句点。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/ec/cedula
```

- Query params: `documentType`, `documentNumber`
