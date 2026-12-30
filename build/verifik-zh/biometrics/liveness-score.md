# 活体检测分数

> 单张人脸图像的活体分数（稳定的公开 API）
> Canonical docs: https://docs.verifik.co/verifik-zh/biometrics/liveness-score/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/liveness-score`

使用 Verifik 通过 iBeta Level 2 认证的生物识别技术，返回单张图像的被动呈现攻击检测（PAD）活体分数以及通过/不通过结果。

- 通过 iBeta 二级认证
- ISO 30107 一级和二级 PAD
- 与 /liveness 相同的 AppFeature 计费

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `os` | `string` | Yes | — | 采集来源（`DESKTOP`、`IOS`、`ANDROID`）。 Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `image` | `string` | Yes | — | Base64 图像数据（data URI 或原始 base64）或 `https` URL（在内部下载并转换）。 Example: `<base64 or https url>`. |
| `collection_id` | `string` | No | — | 与活体检测尝试关联的可选集合。 |
| `liveness_min_score` | `number` | No | `0.6` | 通过/不通过的阈值（`liveness_score > min_score`）。 Example: `0.6`. |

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

被动人脸活体分数以及通过/不通过判定。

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

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 409 MissingParameter

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

## vs `/liveness`

| | `POST .../liveness` | `POST .../liveness-score` |
| --- | --- | --- |
| 用途 | 标准活体检测 | 以分数为主的活体检测响应 |
| 计费 | 活体检测 AppFeature | 相同的活体检测 AppFeature（为计算额度而重写路径） |
| 请求体 | `os`、`image`，可选：`collection_id`、`liveness_min_score` | 相同 |

## 图像要求

画面中必须只有一张完整可见的人脸，人脸框至少为 `224x224` 像素，边缘留白至少 25 像素，瞳距至少 80 像素，俯仰或偏航角不超过 ±30°。请参阅[人脸图像要求](/verifik-zh/biometrics/face-image-requirements)。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/face-recognition/liveness-score
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填请求体：`os`、`image`。可选：`collection_id`、`liveness_min_score`（默认 `0.6`）。
