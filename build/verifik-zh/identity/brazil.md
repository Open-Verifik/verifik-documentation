# 巴西身份核验

> 使用 Verifik KYC API，将巴西个人 CPF 与官方来源比对并完成身份核验。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/brazil/

### Endpoint

**GET** `https://api.verifik.co/v2/br/cedula`

将巴西自然人的 CPF 与官方来源比对。请提供 CPF、出生日期（DD/MM/YYYY）以及带或不带分隔符的证件号码；数据一致时，响应返回规范化姓名组成部分与标识符。适用于 KYC、反欺诈与受监管入驻。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 证件类型。允许值：CPF。 |
| `documentNumber` | `string` | Yes | — | CPF 号码（可含或不含分隔符）。 Example: `012.345.678-01`. |
| `dateOfBirth` | `string` | Yes | — | 出生日期，格式：DD/MM/YYYY。 Example: `17/02/2002`. |

### Example Query

```json
{
  "documentType": "CPF",
  "documentNumber": "012.345.678-01",
  "dateOfBirth": "17/02/2002"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "RAISSA",
      "LARA",
      "ROCHA",
      "ALVES",
      "FERREIRA"
    ],
    "dateOfBirth": "2002-02-17",
    "documentNumber": "01916658601",
    "documentType": "CPF",
    "firstName": "RAISSA LARA ROCHA",
    "fullName": "RAISSA LARA ROCHA ALVES FERREIRA",
    "lastName": "ALVES FERREIRA"
  },
  "signature": {
    "dateTime": "October 8, 2025 6:44 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "AMARG"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "FORBIDDEN"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

Verifik 身份核验 API 使用 **Cadastro de Pessoas Físicas（CPF）** 认证巴西国民，旨在简化 KYC、防范欺诈并满足合规要求。

## 本 API 核验什么？

连接官方登记数据以核验：

- **全名与 CPF 号码**：支持 *Cadastro de Pessoas Físicas*（CPF）。
- **身份一致性**：提供的姓名是否与 CPF 号码一致。
- **出生日期**：出生日期是否与官方记录一致。

## API 参考

### 备注

- CPF 必须有效；出生日期为必填且须与记录一致。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/br/cedula
```

- Query params: `documentType`, `documentNumber`, `dateOfBirth`
