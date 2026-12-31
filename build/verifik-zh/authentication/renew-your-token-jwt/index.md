# 续期您的令牌（JWT）

> 续期您的访问令牌以延长其有效期。此方法用于续期通过其他登录接口生成的访问令牌，该令牌的有效期为 30 天。
> Canonical docs: https://docs.verifik.co/verifik-zh/authentication/renew-your-token-jwt/

### Endpoint

**GET** `https://api.verifik.co/v2/auth/session`

在 30 天到期之前延长有效的 Verifik JWT 访问令牌的有效期。请在 Authorization 请求头中传入当前有效的令牌，并附上 origin=refresh 以及可选的 expiresIn 时长（以月为单位）。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `origin` | `string` | No | — | 定义要对令牌执行的操作。此处的操作为 "refresh"。 |
| `expiresIn` | `number` | No | — | 可从 1 到任意数字。每个单位代表一个月，即 1：1 个月，2：两个月，100：100 个月。 Example: `120`. |

### Example Query

```json
{
  "origin": "refresh",
  "expiresIn": 120
}
```

### Sample Responses

#### 200

```json
{
  "accessToken": "eyJhbGcpXVCJ9.eyJjbGllbnR...JZCIYiUzNjEaIWxYShWeBaRs",
  "tokenType": "bearer"
}
```

#### 401

```json
{
  "code": "Unauthorized",
  "message": "Invalid or expired token.",
  "signature": {
    "dateTime": "August 31, 2022 3:24 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing Authorization header"
}
```

### 功能

-   **令牌续期**：续期访问令牌以延长其有效期
-   **30 天有效期**：延长后的令牌在 30 天内有效
-   **流程简单**：只需现有的有效令牌
-   **结构化响应**：数据格式规整，便于集成
-   **多种编程语言**：支持 JavaScript、Python、PHP 和 Swift
-   **错误处理**：针对各种场景提供完整的错误响应

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/auth/session
```

- 查询参数：`origin`、`expiresIn`
