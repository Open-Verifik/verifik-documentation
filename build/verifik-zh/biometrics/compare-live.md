# 人脸比对（实时）

> 使用实时探测图像和活体阈值的 1:1 比对
> Canonical docs: https://docs.verifik.co/verifik-zh/biometrics/compare-live/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare-live`

将单张实时探测图像与参考人脸图库进行比对，同时对探测图像执行可配置的被动活体检测阈值。

- 1:1 比对 + 活体检测组合
- iBeta 二级 PAD

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string` | Yes | — | 实时采集图像的单个 base64 字符串。 Example: `<base64>`. |
| `gallery` | `string[]` | Yes | — | 用于比对的 base64 图片字符串数组。 |
| `os` | `string` | Yes | — | 采集来源（`DESKTOP`、`IOS`、`ANDROID`）。 Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `search_mode` | `string` | Yes | — | 比对引擎模式（`FAST` 或 `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `liveness_min_score` | `number` | Yes | — | 必填的被动活体检测阈值（`0.52`–`1.0`）。 Example: `0.65`. |
| `compare_min_score` | `number` | No | — | 可选的比对通过阈值（`0.67`–`0.95`）。 Example: `0.8`. |

### Example Request Body

```json
{
  "probe": "<base64>",
  "gallery": [
    "<base64>"
  ],
  "os": "DESKTOP",
  "search_mode": "ACCURATE",
  "liveness_min_score": 0.65,
  "compare_min_score": 0.8
}
```

### Sample Responses

#### 200 OK

1:1 比对分数，同时进行被动活体检测评估。

```json
{
  "id": "XYZ12",
  "data": {
    "score": 0.89,
    "liveness": {
      "liveness_score": 0.92,
      "min_score": 0.65,
      "passed": true
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 409 Validation Error

```json
{
  "message": "\"liveness_min_score\" must be greater than or equal to 0.52",
  "code": "MissingParameter"
}
```

#### 412 Base64 Required

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

## 图像要求

实时 `probe` 帧适用更严格的活体采集规则（人脸框 `>= 224x224`、边缘留白 `>= 25px`、瞳距 `>= 80px`、俯仰/偏航角 `<= ±30°`）。请参阅[人脸图像要求](/verifik-zh/biometrics/face-image-requirements)。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/face-recognition/compare-live
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填请求体：`probe`（string）、`gallery`（`string[]`）、`os`、`search_mode`、`liveness_min_score`（`0.52`–`1.0`）。可选：`compare_min_score`（`0.67`–`0.95`）。
