# 人脸搜索 1:N（活跃用户）

> 面向活跃会话的无活体检测 1:N 搜索
> Canonical docs: https://docs.verifik.co/verifik-zh/biometrics/search-active-user/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search-active-user`

使用单张探测图像进行快速 1:N 人脸识别，不含活体检测，专为可信的活跃用户会话和重复身份验证流程设计。

- 活跃会话快速 1:N 搜索
- 无活体检测开销

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Base64 人脸图像字符串。 Example: `<base64>`. |
| `os` | `string` | Yes | — | 采集来源（`ANDROID`、`IOS` 或 `DESKTOP`）。 Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `min_score` | `number` | Yes | — | 匹配阈值（`0.5`–`1.0`）。 Example: `0.7`. |
| `search_mode` | `string` | Yes | — | 搜索引擎模式（`FAST` 或 `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | 用于限定搜索范围的可选集合 UUID `code`。 Example: `<collection_uuid_code>`. |

### Example Request Body

```json
{
  "image": "<base64>",
  "collection_id": "<collection_uuid_code>",
  "os": "DESKTOP",
  "min_score": 0.7,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

高于 min_score 的活跃用户匹配结果（按排名）。

```json
{
  "id": "SAU01",
  "data": [
    {
      "id": "person_id",
      "score": 0.93
    }
  ],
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

## 说明

- 不执行活体检测；请在您已信任采集环境时使用。
- 请参阅[人脸图像要求](/verifik-zh/biometrics/face-image-requirements)。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/face-recognition/search-active-user
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填请求体：`image`、`os`、`min_score`、`search_mode`。可选：`collection_id`。
