# 玻利维亚身份核验

> 使用 CI 号码与出生日期核验玻利维亚公民身份，对接官方数据源，适用于 KYC 与合规。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/bolivia/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/cedula`

使用 documentType=CI、documentNumber、dateOfBirth（DD/MM/YYYY）查询玻利维亚公民身份。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 仅 CI。 |
| `documentNumber` | `string` | Yes | — | CI 证件号码。 Example: `123456789`. |
| `dateOfBirth` | `string` | Yes | — | 出生日期，格式 DD/MM/YYYY。 Example: `15/03/1990`. |

### Example Query

```json
{
  "documentType": "CI",
  "documentNumber": "123456789",
  "dateOfBirth": "15/03/1990"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CI",
    "documentNumber": "123456789",
    "firstName": "María",
    "lastName": "González",
    "fullName": "María González",
    "dateOfBirth": "1990-03-15"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  },
  "id": "BO001"
}
```

#### 400

```json
{
  "message": "Invalid document number",
  "code": "INVALID_DOCUMENT"
}
```

Verifik 身份核验 API 可对接玻利维亚官方记录，核验公民身份，简化 KYC、防范欺诈并满足合规要求。

## 此 API 验证哪些内容？

- **姓名与 CI 号码**：支持 *Cédula de Identidad*（CI）。
- **身份匹配**：确认姓名与 CI 号码一致。
- **出生日期**：须与官方记录一致。

## API 参考

### 备注

- 出生日期为必填项，须与 CI 记录一致。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/bo/cedula
```

- Query params: `documentType`, `documentNumber`, `dateOfBirth`
