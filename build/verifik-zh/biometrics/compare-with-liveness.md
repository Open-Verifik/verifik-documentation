# 带活体检测的比对（顺序执行）

> 带阈值的 1:1 比对与活体检测
> Canonical docs: https://docs.verifik.co/verifik-zh/biometrics/compare-with-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare-with-liveness`

先执行 1:1 人脸比对，如果达到 compare_min_score（或省略该参数），则接着对探测图像执行被动活体检测。图库支持 HTTPS URL。

- 依次比对 → 活体检测
- 图库接受 Base64 或 HTTPS URL

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string` | Yes | — | 实时采集图像的 base64 字符串。 Example: `<base64>`. |
| `gallery` | `string[]` | Yes | — | base64 图像字符串或 `https` URL 的数组（由系统内部获取并转换）。 |
| `search_mode` | `string` | Yes | — | 比对引擎模式（`FAST` 或 `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `liveness_min_score` | `number` | No | `0.6` | 被动活体检测阈值。 Example: `0.6`. |
| `compare_min_score` | `number` | No | — | 可选的比对阈值（`0.67`–`0.95`）。托管版 SmartEnroll 的默认值为 `0.85`。 |

### Example Request Body

```json
{
  "probe": "<base64>",
  "gallery": [
    "<base64>"
  ],
  "search_mode": "FAST",
  "liveness_min_score": 0.6,
  "compare_min_score": 0.8
}
```

### Sample Responses

#### 200 OK

比对与活体检测的综合结果。

```json
{
  "id": "CWL01",
  "data": {
    "comparison": {
      "score": 0.88
    },
    "liveness": {
      "liveness_score": 0.91,
      "min_score": 0.6,
      "passed": true
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "\"search_mode\" is required",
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

## 说明

- 先执行比对；当达到或省略 `compare_min_score` 时，对 `probe` 执行活体检测。
- `gallery` 支持 `https` URL，并在内部下载和转换。
- 采集指南请参阅[人脸图像要求](/verifik-zh/biometrics/face-image-requirements)。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/face-recognition/compare-with-liveness
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填请求体：`probe`、`gallery`、`search_mode`。可选：`liveness_min_score`（默认 `0.6`）、`compare_min_score`（`0.67`–`0.95`）。
