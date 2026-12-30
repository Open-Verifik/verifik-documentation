# 加密 HumanID

> 通过加密元数据并存储到 IPFS 来创建 HumanID（可验证凭证）
> Canonical docs: https://docs.verifik.co/verifik-zh/biometrics/humanID-encrypt/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/encrypt`

将私有元数据直接加密绑定到所有者的人脸，创建零知识 HumanID 可验证凭证，磁盘上不存储任何生物特征模板。可选择将加密证明固定（pin）到 IPFS。

- 不存储生物特征模板
- 可选的 IPFS 固定
- 由 zelf.world 的 ZK 加密技术提供支持

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `publicData` | `object` | Yes | — | 与 HumanID 一起存储的公开键值映射（仅限字符串值）。 |
| `metadata` | `object` | Yes | — | 加密到 HumanID 中的私有键值映射（仅限字符串值）。 |
| `faceBase64` | `string` | Yes | — | 所有者的 Base64 编码人脸图像。 Example: `<base64_image>`. |
| `os` | `string` | Yes | — | 采集所用操作系统（`DESKTOP`、`ANDROID`、`IOS`）。 Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `identifier` | `string` | Yes | — | 唯一的字母数字标识符（不含空格或特殊字符）。 Example: `usr88421`. |
| `requireLiveness` | `boolean` | Yes | `false` | 要求日后解密此 HumanID 时必须为真人人脸。 |
| `livenessDetectionPriorCreation` | `boolean` | No | — | 要求创建 HumanID 时进行真人人脸检查。 |
| `tolerance` | `string` | No | `HARDENED` | 活体检测防伪的严格程度。当 `requireLiveness` 为 `true` 时，默认为 `HARDENED`。 Values: `SOFT`, `REGULAR`, `HARDENED`, `REGULAR_HARD`, `REGULAR_SOFT`. |
| `password` | `string` | No | — | 用于增强安全性的可选密码层。 Example: `StrongPass#2026`. |
| `referenceFaceBase64` | `string` | No | — | 可选的参考人脸图像。 |
| `verifierKey` | `string` | No | — | 可选的验证方密钥。 |
| `storageProvider` | `string` | No | `ipfs` | 存储到 IPFS（`ipfs`），或直接返回而不在 Verifik 保存（`none`）。 Values: `ipfs`, `none`. |

### Example Request Body

```json
{
  "faceBase64": "<base64_image>",
  "requireLiveness": false,
  "tolerance": "HARDENED",
  "password": "StrongPass#2026",
  "os": "DESKTOP",
  "identifier": "usr88421",
  "publicData": {
    "role": "verified_member",
    "country": "CO",
    "kycTier": "level_2"
  },
  "metadata": {
    "documentNumber": "1020304050",
    "recoveryPhrase": "example-encrypted-payload"
  }
}
```

### Sample Responses

#### 200 OK

加密的 HumanID 令牌、IPFS 固定元数据以及额度使用记录。

```json
{
  "data": {
    "humanID": "A39T6XGv2ld+/lwCeB11tcXKFUE2+4LkYwr2BfVwko8OvAqFCavD2S5o62IsxIH8...",
    "ipfs": {
      "url": "https://ipfs.verifik.co/ipfs/bafkreibu6ouy66tv7mmqbf4rxjd2tywdhfad2vri2sk562bltuz663imwu",
      "IpfsHash": "bafkreibu6ouy66tv7mmqbf4rxjd2tywdhfad2vri2sk562bltuz663imwu",
      "PinSize": 965,
      "pinned": true,
      "metadata": [
        "role",
        "country",
        "kycTier"
      ]
    }
  },
  "credits": {
    "amount": -0.84,
    "status": "approved",
    "product": "humanAuthn"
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
  "message": "\"faceBase64\" is required",
  "code": "MissingParameter"
}
```

## 说明

- HumanAuthn 使用 [zelf.world](https://zelf.world) 的加密技术。Verifik 的产品字段为 `humanID`。
- `humanID` 令牌包含加密的私有 `metadata`，仅人脸所有者可访问。
- `identifier` 只能包含字母和数字；`publicData` 和 `metadata` 仅接受字符串键值对。
- 请使用 `tolerance`（而非 `livenessLevel`，此代理会忽略该参数）。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/human-id/encrypt
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填请求体：`publicData`、`metadata`、`faceBase64`、`os`、`identifier`、`requireLiveness`。可选：`livenessDetectionPriorCreation`、`tolerance`、`password`、`referenceFaceBase64`、`verifierKey`、`storageProvider`。
