# 加密 HumanID 二维码

> 创建 HumanID 并将其封装到二维码中
> Canonical docs: https://docs.verifik.co/verifik-zh/biometrics/humanID-encrypt-qr-code/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/encrypt-qr-code`

创建零知识 HumanID 可验证凭证，并将其封装在可扫描的 base64 PNG 二维码（humanIDQR）中返回，可用于离线共享、移动钱包和实体门禁卡。

- 返回 Base64 PNG 二维码（humanIDQR）
- 不存储生物特征模板

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `publicData` | `object` | Yes | — | 与 HumanID 一起存储的公开字符串键值映射。 |
| `metadata` | `object` | Yes | — | 加密到 HumanID 中的私有字符串键值映射。 |
| `faceBase64` | `string` | Yes | — | Base64 编码的人脸图像。 Example: `<base64_image>`. |
| `os` | `string` | Yes | — | 采集所用操作系统（`DESKTOP`、`ANDROID`、`IOS`）。 Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `identifier` | `string` | Yes | — | 唯一的字母数字标识符（不含空格或特殊字符）。 Example: `usr88421`. |
| `requireLiveness` | `boolean` | Yes | `false` | 要求日后解密时必须为真人人脸。 |
| `livenessDetectionPriorCreation` | `boolean` | No | — | 要求创建 HumanID 时必须为真人人脸。 |
| `tolerance` | `string` | No | `HARDENED` | 活体检测防伪严格程度。 Values: `SOFT`, `REGULAR`, `HARDENED`, `REGULAR_HARD`, `REGULAR_SOFT`. |
| `password` | `string` | No | — | 可选的密码保护层。 |
| `storageProvider` | `string` | No | `ipfs` | 存储到 IPFS（`ipfs`）、Verifik 托管的云存储（`cloud`），或直接返回而不在 Verifik 保存（`none`）。 Values: `ipfs`, `cloud`, `none`. |

### Example Request Body

```json
{
  "faceBase64": "<base64_image>",
  "tolerance": "HARDENED",
  "os": "DESKTOP",
  "identifier": "usr88421",
  "publicData": {
    "role": "verified_member",
    "country": "CO"
  },
  "metadata": {
    "documentNumber": "1020304050"
  },
  "requireLiveness": false
}
```

### Sample Responses

#### 200 OK

Base64 PNG 二维码数据 URI（humanIDQR）及 IPFS 元数据。

```json
{
  "data": {
    "humanIDQR": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAI...",
    "ipfs": {
      "url": "https://ipfs.verifik.co/ipfs/bafkreih4rrrtpqszm66srlxnbesbwt2sxks2hpqaoovrmgz4vwsvtdtfta",
      "IpfsHash": "bafkreih4rrrtpqszm66srlxnbesbwt2sxks2hpqaoovrmgz4vwsvtdtfta",
      "PinSize": 14231,
      "pinned": true,
      "metadata": [
        "role",
        "country"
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

#### 409 MissingParameter

```json
{
  "message": "\"faceBase64\" is required",
  "code": "MissingParameter"
}
```

## 说明

- `humanIDQR` 是 `data:image/png;base64,...` 格式的图像，可直接在网页/移动端界面中显示，或保存为 PNG 文件。
- 包含与 `POST /v2/human-id/encrypt` 完全相同的加密零知识载荷。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/human-id/encrypt-qr-code
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填请求体：`publicData`、`metadata`、`faceBase64`、`os`、`identifier`、`requireLiveness`。
