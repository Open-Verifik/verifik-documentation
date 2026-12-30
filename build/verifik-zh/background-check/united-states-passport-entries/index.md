# 美国 - 护照与入境记录

> 使用旅客和护照字段查询与护照相关的美国出入境信息
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/united-states-passport-entries/

### Endpoint

**GET** `https://api.verifik.co/v2/passport/us/entries`

请以查询参数的形式提交 firstName、lastName、dateOfBirth、passportNumber 和 passportCountry。日期格式应符合您的集成约定（通常为 YYYY-MM-DD 或 dd/mm/yyyy）。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `firstName` | `string` | Yes | — | 护照上的旅客名字。 Example: `JOHN`. |
| `lastName` | `string` | Yes | — | 护照上的旅客姓氏。 Example: `DOE`. |
| `dateOfBirth` | `string` | Yes | — | 出生日期（使用您的项目所约定的格式）。 Example: `1990-01-15`. |
| `passportNumber` | `string` | Yes | — | 机读护照号码。 Example: `P12345678`. |
| `passportCountry` | `string` | Yes | — | 护照签发国（ISO 代码或国家名称，视集成而定）。 Example: `CO`. |

### Example Query

```json
{
  "firstName": "JOHN",
  "lastName": "DOE",
  "dateOfBirth": "1990-01-15",
  "passportNumber": "P12345678",
  "passportCountry": "CO"
}
```

### Sample Responses

#### 200

```json
{
  "data": {},
  "signature": {
    "dateTime": "October 10, 2025 7:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "EXAMPLE"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

使用此接口请求**与护照关联的美国旅行记录**（入境和出境），用于筛查和合规流程。请以查询参数的形式提供旅客的身份字段和护照标识信息。

## API 参考

### 说明

- 此产品的**可用性**可能受到限制；在生产环境中使用前，请与您的客户团队确认。
- **字段格式**（尤其是 `dateOfBirth`）必须遵循您的 Verifik 集成所用的约定。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/passport/us/entries
```

- 查询参数：`firstName`、`lastName`、`dateOfBirth`、`passportNumber`、`passportCountry`
