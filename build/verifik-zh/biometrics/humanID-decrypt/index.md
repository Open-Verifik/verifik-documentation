# 解密 HumanID

> 通过与新的人脸图像比对来验证 HumanID
> Canonical docs: https://docs.verifik.co/verifik-zh/biometrics/humanID-decrypt/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/decrypt`

使用新采集的实时人脸验证零知识 HumanID 证明，并解密其私有元数据，全程不存储或暴露原始生物特征模板。

- 零知识生物识别验证
- 按月活跃用户计费

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `faceBase64` | `string` | Yes | — | HumanID 所有者的 Base64 编码人脸图像。 Example: `<base64_image>`. |
| `os` | `string` | Yes | — | 采集所用操作系统（`DESKTOP`、`ANDROID`、`IOS`）。 Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `humanID` | `string` | Yes | — | 由 `POST /v2/human-id/encrypt` 返回的加密 HumanID 令牌。 Example: `A39T6XGv2ld+/lwCeB11tcXKFUE2+4Lk...`. |
| `password` | `string` | No | — | 加密时设置的密码（如有）。 Example: `StrongPass#2026`. |
| `verifierKey` | `string` | No | — | 可选的验证方密钥。 |

### Example Request Body

```json
{
  "faceBase64": "<base64_image>",
  "password": "StrongPass#2026",
  "os": "DESKTOP",
  "humanID": "A39T6XGv2ld+/lwCeB11tcXKFUE2+4LkYwr2BfVwko8OvAqFCavD2S5o62IsxIH8..."
}
```

### Sample Responses

#### 200 OK

已验证的所有者和已解密的私有元数据。

```json
{
  "data": {
    "identifier": "613375a1eab2fe08527f81e2_zk_usr88421_93558",
    "metadata": {
      "documentNumber": "1020304050",
      "recoveryPhrase": "example-encrypted-payload"
    },
    "publicData": {
      "role": "verified_member",
      "country": "CO",
      "kycTier": "level_2"
    },
    "faceCropBase64": "/9j/4AAQSkZJRgABAgAAAQABAAD...",
    "difficulty": "EASY"
  },
  "credits": null,
  "charged": false,
  "requiredLiveness": false
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403 Forbidden

```json
{
  "message": "Access Forbidden",
  "code": "FORBIDDEN"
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

- `metadata` 包含已解密的私有字段，仅经过验证的人脸所有者可访问。
- `difficulty` 表示验证难度级别（`EASY`、`MEDIUM`、`HARD`）。
- 额度按活跃用户每月计费，而不是按每次解密计费。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/human-id/decrypt
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填请求体：`faceBase64`、`os`、`humanID`。可选：`password`、`verifierKey`。
