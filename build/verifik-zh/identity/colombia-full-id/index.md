# 🇨🇴 哥伦比亚 — 国民身份证（扩展信息）

> 使用 CC 号码与签发日期查询扩展字段。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/colombia-full-id/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/extra`

documentType=CC、documentNumber、签发日 date（DD/MM/YYYY）。也可用 POST JSON。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 仅 CC。 |
| `documentNumber` | `string` | Yes | — | 无空格号码。 Example: `123456789`. |
| `date` | `string` | Yes | — | 证件 签发日期 DD/MM/YYYY。 Example: `10/10/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "10/10/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "gender": "HOMBRE",
    "isAlive": true
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 23, 2022 11:42 AM"
  }
}
```

#### 404 (未找到)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (上游不可用 / 参数错误)

```json
{
  "code": "Conflict",
  "message": "Endpoint_out_of_service"
}
```

#### 409 (上游不可用 / 参数错误) (2)

```json
{
  "code": "MissingParameter",
  "message": "date format required: DD/MM/YYYY\n"
}
```

### 备注

- **`date`** 为 **签发日期**，非出生日期。
- **404 与 409 语义区别**：404 仅用于已确认的不存在记录。当官方登记处宕机或超时时，API 会返回 **409 `Endpoint_out_of_service`** 且不计费。
- 可能包含敏感个人信息。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/extra
```

- Query params: `documentType`, `documentNumber`, `date`
