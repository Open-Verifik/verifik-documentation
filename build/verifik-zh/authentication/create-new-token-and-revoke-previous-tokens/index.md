# 创建新令牌并撤销之前的令牌

> 出于安全考虑，创建新令牌并撤销之前的所有令牌
> Canonical docs: https://docs.verifik.co/verifik-zh/authentication/create-new-token-and-revoke-previous-tokens/

### Endpoint

**POST** `https://api.verifik.co/v2/auth/renew-and-revoke`

使用您当前的有效令牌，使之前的所有令牌失效，并签发一个有效期为 30 天的新 Verifik JWT。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Authorization` | `Bearer <token>` | Yes |

### Sample Responses

#### 200

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## 使令牌失效并续期（POST）

此服务执行两项操作：

1. 使之前通过上述其他服务生成的所有令牌失效。
2. 创建一个全新的令牌。与普通 Verifik 令牌一样，该令牌在 30 天后过期。

您只需提供一个有效令牌，其余由服务完成。使用此服务后，唯一可用的令牌就是它生成的新令牌。

**如果您认为某个令牌正被他人使用，或者无法确定只有您和您的团队在使用 Verifik 服务，请使用此服务。**

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/auth/renew-and-revoke
```
