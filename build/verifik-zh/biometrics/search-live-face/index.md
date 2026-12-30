# 人脸搜索 1:N（实时）

> 对探测图像进行活体检测的 1:N 搜索
> Canonical docs: https://docs.verifik.co/verifik-zh/biometrics/search-live-face/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search-live-face`

对单张探测图像执行被动人脸活体验证，如果达到 liveness_min_score，则在您的已注册集合中执行 1:N 相似度搜索。

- 活体检测 + 1:N 搜索
- iBeta 二级 PAD

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | 单张 Base64 人脸图像字符串。 Example: `<base64>`. |
| `os` | `string` | Yes | — | 采集来源（`ANDROID`、`IOS` 或 `DESKTOP`）。 Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `liveness_min_score` | `number` | Yes | — | 被动活体检测阈值（`0.5`–`1.0`）。 Example: `0.6`. |
| `min_score` | `number` | Yes | — | 人脸匹配阈值（`0.5`–`1.0`）。 Example: `0.7`. |
| `search_mode` | `string` | Yes | — | 搜索引擎模式（`FAST` 或 `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | 用于限定搜索范围的可选集合 UUID `code`。 Example: `<collection_uuid_code>`. |

### Example Request Body

```json
{
  "image": "<base64>",
  "collection_id": "<collection_uuid_code>",
  "os": "DESKTOP",
  "liveness_min_score": 0.6,
  "min_score": 0.7,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

活体分数以及匹配人员的排名列表。

```json
{
  "id": "SLF01",
  "data": {
    "persons": [
      {
        "id": "person_id",
        "score": 0.97
      }
    ],
    "liveness_score": 0.92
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
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

## 图像要求

适用更严格的活体检测采集规则（人脸框 `>= 224x224`、边距 `>= 25px`、瞳距 `>= 80px`、俯仰/偏航角 `<= ±30°`）。请参阅[人脸图像要求](/verifik-zh/biometrics/face-image-requirements)。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/face-recognition/search-live-face
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填请求体：`image`、`os`、`liveness_min_score`、`min_score`、`search_mode`。可选：`collection_id`。
