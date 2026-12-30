# 列出所有应用登录

> 获取所有应用登录尝试的列表及详细验证信息
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/list-all-app-logins/

### Endpoint

**GET** `https://api.verifik.co/v2/app-logins`

获取所有应用登录尝试的列表及详细验证信息

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | 指定要获取的结果页码。默认为 1 |
| `populates[]` | `array` | No | — | 指定要包含哪些验证的数组（例如 emailValidation、phoneValidation、biometricValidation） |
| `sort` | `string` | No | `by` | 用于对结果排序的字段。默认按创建日期（-createdAt）排序 |
| `where-existsemailValidation` | `number` | No | — | 筛选存在邮箱验证的结果（1 表示包含） |
| `where-existsphoneValidation` | `number` | No | — | 筛选存在电话验证的结果（1 表示包含） |
| `where-existsbiometricValidation` | `number` | No | — | 筛选存在生物识别验证的结果（1 表示包含） |
| `likename` | `string` | No | — | 按姓名搜索结果（支持部分匹配） |

### Example Query

```json
{
  "page": 1,
  "populates[]": [
    "emailValidation",
    "phoneValidation",
    "biometricValidation"
  ],
  "sort": "-createdAt"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "66e49e46dbfa9731ceb9d477",
      "client": "613375a1eab2fe08527f81e2",
      "name": "Verifik Main Account",
      "status": "validated",
      "project": "6266193db77ccc8111730c90",
      "projectFlow": "658ed28b0990f300134d7b78",
      "type": "email",
      "emailValidation": {
        "_id": "66e49e45dbfa9731ceb9d475",
        "client": "613375a1eab2fe08527f81e2",
        "project": "6266193db77ccc8111730c90",
        "projectFlow": "658ed28b0990f300134d7b78",
        "status": "validated",
        "validationMethod": "verificationCode",
        "email": "alex.rivera@example.com",
        "emailData": {
          "firstName": "Alex Rivera",
          "title": "Acme Client App",
          "projectName": "Acme Client App",
          "contactEmail": "support@example.com",
          "logo": "https://cdn.verifik.co/projects/example-logo.png",
          "authLink": "https://access.verifik.co/sign-in/6266193db77ccc8111730c90?email=alex.rivera@example.com&otp=",
          "buttonColor": "#14AE5C",
          "buttonTxtColor": "#FFF"
        },
        "otp": "<bcrypt_hashed_otp>",
        "expiresAt": "2024-09-13T20:29:17.000Z",
        "extraParams": [],
        "type": "login",
        "redirectUrl": "https://example.com/dashboard",
        "requires2FA": false,
        "ipAddress": "::ffff:172.17.0.1",
        "updatedAt": "2024-09-13T20:19:47.927Z",
        "createdAt": "2024-09-13T20:19:18.660Z",
        "__v": 0
      }
    }
  ]
}
```

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/app-logins
```

- 查询参数：`page`、`populates[]`、`sort`、`where-existsemailValidation`、`where-existsphoneValidation`、`where-existsbiometricValidation`、`likename`
