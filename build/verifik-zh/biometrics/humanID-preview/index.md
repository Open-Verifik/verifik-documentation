# 预览 HumanID

> 无需执行生物识别验证即可查看 HumanID 的元数据和配置
> Canonical docs: https://docs.verifik.co/verifik-zh/biometrics/humanID-preview/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/preview`

无需执行生物识别验证或消耗额度，即可查看 HumanID 令牌的 publicData、passwordLayer 和 requireLiveness 设置。

- 免费查看（0 额度）
- 不执行生物识别验证

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `humanID` | `string` | Yes | — | 要查看的加密 HumanID 令牌。 Example: `AudwN6Jmxms3tEOYQg5fyZCEYLwiDuFF...`. |
| `os` | `string` | No | — | 可选的操作系统提示（`DESKTOP`、`ANDROID`、`IOS`）。 Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `verifierKey` | `string` | No | — | 用于额外验证的可选验证方密钥。 |

### Example Request Body

```json
{
  "os": "DESKTOP",
  "humanID": "AudwN6Jmxms3tEOYQg5fyZCEYLwiDuFFheQfYTmKQCUAJ99y4MWI..."
}
```

### Sample Responses

#### 200 OK

HumanID 的公开元数据和安全配置。

```json
{
  "data": {
    "passwordLayer": "WithPassword",
    "publicData": {
      "role": "verified_member",
      "country": "CO",
      "kycTier": "level_2"
    },
    "requireLiveness": true
  }
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 409 MissingParameter

```json
{
  "message": "\"humanID\" is required",
  "code": "MissingParameter"
}
```

## 说明

- `passwordLayer` 表示是否需要密码（`WithPassword` 或 `WithoutPassword`）。
- 私有 `metadata` 始终保持加密状态，`preview` 绝不会返回该内容。
- 预览调用不收取额度。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/human-id/preview
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填请求体：`humanID`。可选：`os`、`verifierKey`。
