# 活体检测

> 检测人脸是真人还是来自静态图片/视频
> Canonical docs: https://docs.verifik.co/verifik-zh/biometrics/liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/liveness`

检测提交的人脸图像是来自真人还是伪造（打印照片、屏幕翻拍、视频重放或 3D 面具）。返回单张图像的活体分数，以及基于 liveness_min_score 的通过/不通过结果。

- 通过 iBeta 二级认证
- ISO 30107 一级和二级 PAD
- 单张图像被动检测

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `os` | `string` | Yes | — | 采集来源。建议值：`DESKTOP`、`IOS`、`ANDROID`。 Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `image` | `string` | Yes | — | Base64 image data (data URI or raw base64). If an `https` URL is provided, it will be downloaded and converted internally. Example: `<base64 or https url>`. |
| `collection_id` | `string` | No | — | 与本次活体检测关联的可选集合 ID（会针对已认证的客户进行校验）。 |
| `liveness_min_score` | `number` | No | `0.6` | 通过/不通过的阈值。是否通过由 `liveness_score > min_score` 决定。 Example: `0.6`. |

### Example Request Body

```json
{
  "os": "DESKTOP",
  "image": "<base64 or https url>",
  "liveness_min_score": 0.6
}
```

### Sample Responses

#### 200 OK

检测到真人人脸，且分数高于 liveness_min_score。

```json
{
  "id": "JQ4RM",
  "data": {
    "passed": true,
    "min_score": 0.6,
    "liveness_score": 0.98
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 401 Unauthorized

Authorization Bearer 令牌缺失或无效。

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403 Forbidden

Bearer 令牌已过期。

```json
{
  "message": "token_expired",
  "code": "FORBIDDEN"
}
```

#### 409 MissingParameter

请求体中缺少必填参数。

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

#### 500 Error

意外的服务器错误。

```json
{
  "message": "internal_error",
  "code": "ERROR"
}
```

如需以分数为主的接口，请参阅 [`POST /v2/face-recognition/liveness-score`](/verifik-zh/biometrics/liveness-score)。

> **TIP: 在寻找身份证件防伪功能？**
此接口用于验证**人脸活体**（真人还是伪造自拍）。如需验证**身份证件图像**是真实的实体证件，而非屏幕翻拍、打印副本、替换人像或数字编辑，请参阅[证件活体检测](/verifik-zh/resources/document-liveness)。

## 呈现攻击检测（PAD）

Verifik 的人脸活体检测采用我们具备呈现攻击检测（PAD）能力的生物识别技术，已通过 **iBeta Level 2 认证**，并符合 **ISO 30107 Level 1 和 Level 2**。它旨在通过单张图像的活体检查，识别**打印照片、视频重放和 3D 面具**等常见伪造手段。

## 图像要求

活体检测会在评分之前拒绝不可用的画面，因此采集质量决定通过率。画面中必须只有一张完整可见的人脸，人脸框至少为 `224x224` 像素，距图像边缘至少留白 25 像素，瞳距至少 80 像素，俯仰或偏航角不超过 ±30 度。不支持太阳镜和鱼眼镜头。

完整规则、拒绝原因代码以及针对每个代码应向用户显示的指引，请参阅[人脸图像要求](/verifik-zh/biometrics/face-image-requirements)。

## 说明

- 请确保包含 `Authorization: Bearer <token>`；否则您将收到 `401`/`403`。
- `image` 可以是 base64 或 `https` URL。如果是 URL，服务会在内部获取并转换。
- 通过/不通过由 `liveness_score > min_score` 决定（`min_score` 默认为 `0.6`，可通过 `liveness_min_score` 配置）。
- 可选的 `collection_id` 会针对已认证客户端进行验证。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/face-recognition/liveness
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填参数：`os`（`DESKTOP` | `IOS` | `ANDROID`）、`image`（base64 或 https URL）。
- 可选参数：`collection_id`（string）、`liveness_min_score`（number，默认 `0.6`）。
