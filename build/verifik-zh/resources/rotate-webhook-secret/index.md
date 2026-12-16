# 轮换 Webhook 密钥

> 轮换 Webhook 的 HMAC-SHA256 签名密钥，并提供 24 小时双签名宽限期以实现零停机切换。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/rotate-webhook-secret/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks/{id}/rotate-secret`

为 Webhook 生成新的 whsec_ HMAC-SHA256 签名密钥，并将旧密钥转入 24 小时宽限期。宽限期内 X-Verifik-Signature 会同时携带新旧两个 v1 签名，让您无停机滚动更新服务端配置。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 需要轮换密钥的 Webhook 唯一标识符（_id）。 Example: `66df272bf82f3bfab17dea9b`. |

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "66df272bf82f3bfab17dea9b",
    "signingSecret": "whsec_9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f",
    "signingSecretPreview": "whsec_••••7e6f",
    "previousSigningSecretExpiresAt": "2026-10-31T22:25:00.000Z"
  }
}
```

#### 404 Not Found

```json
{
  "code": "NotFound",
  "message": "webhook_not_found"
}
```

## 零停机双签名轮换流程

1. 调用 `POST /v2/webhooks/:id/rotate-secret`，并安全保存仅返回一次的 `signingSecret`（`whsec_...`）。此响应之后将无法再次获取。
2. 在接下来的 **24 小时**内（直至 `previousSigningSecretExpiresAt`），每次投递的 `X-Verifik-Signature` 均包含两个签名：
   ```text
   X-Verifik-Signature: t=1761863100,v1=<new_secret_hmac>,v1=<previous_secret_hmac>
   ```
3. 将新密钥部署到您的 Webhook 接收服务。由于标准校验器会验证请求头中的**每一个** `v1=` 签名，部署前后均可无缝通过校验。
4. 在 HMAC 签名上线前创建的旧版未签名 Webhook 也可调用此端点立即切换为签名投递。

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/webhooks/{id}/rotate-secret
```

- 路径参数：`id`（必填）
