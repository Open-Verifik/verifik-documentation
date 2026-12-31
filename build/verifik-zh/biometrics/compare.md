# 人脸比对

> 用于核验身份的 1:1 人脸比对
> Canonical docs: https://docs.verifik.co/verifik-zh/biometrics/compare/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare`

将探测人脸图像与一张或多张图库人脸图像进行比对（例如自拍与身份证件照片），并返回归一化的相似度分数。

- 1:1 人脸匹配
- FAST 与 ACCURATE 模式

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string[]` | Yes | — | 至少包含一个原始 base64 人脸图像字符串的数组。 |
| `gallery` | `string[]` | Yes | — | 用于比对的原始 base64 人脸图像字符串数组。 |
| `search_mode` | `string` | Yes | — | 速度优先或精度优先的引擎模式（`FAST` 或 `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `compare_min_score` | `number` | No | `0.85` | 比对分数的通过阈值（`0.67`–`0.95`）。 Example: `0.85`. |

### Example Request Body

```json
{
  "probe": [
    "<base64>"
  ],
  "gallery": [
    "<base64>",
    "<base64>"
  ],
  "search_mode": "ACCURATE",
  "compare_min_score": 0.85
}
```

### Sample Responses

#### 200 OK

在经认证的 Verifik 封装中返回的 1:1 相似度分数。

```json
{
  "id": "AB12C",
  "data": {
    "score": 0.91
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

## 人脸匹配阈值

| 场景 | 典型值 / 允许值 |
| --- | --- |
| 托管 SmartEnroll / 项目流程默认值 | **`0.85`** (`compareMinScore`) |
| 托管 SmartEnroll / 项目流程允许范围 | **`0.65`–`0.95`** |
| 直接 API（`compare_min_score`） | **`0.67`–`0.95`**（省略时默认为 `0.85`） |

证件上的印刷肖像与实时自拍比对时，得分通常低于两张实时图像之间的比对。请参阅[人脸图像要求](/verifik-zh/biometrics/face-image-requirements)。

## 说明

- `probe` 和 `gallery` 必须是 base64 字符串；短于约 100 个字符的图像会返回 `412:only_images_in_base64`。
- 比对接口不支持服务端 `cropFace`。
- 如需读取 SmartEnroll 人脸比对结果，请使用 [`GET /v2/app-registrations/:id?populates[]=compareFaceVerification`](/verifik-zh/resources/app-registrations/retrieve-an-app-registration)。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/face-recognition/compare
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填请求体：`probe`（`string[]`）、`gallery`（`string[]`）、`search_mode`（`FAST` | `ACCURATE`）。可选：`compare_min_score`（`0.67`–`0.95`）。
