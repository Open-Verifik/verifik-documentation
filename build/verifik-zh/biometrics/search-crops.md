# 人脸搜索 1:N（裁剪图）

> 针对小尺寸人脸裁剪图优化的 1:N 搜索（例如最大 ~120×120）
> Canonical docs: https://docs.verifik.co/verifik-zh/biometrics/search-crops/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search/crops`

专门针对检测流水线或低分辨率摄像头生成的紧凑人脸裁剪图（约 120×120）调优的 1:N 人脸识别。支持 Base64 裁剪图或 HTTPS 图像 URL。

- 针对紧凑人脸裁剪图调优（~120×120）
- 接受 Base64 或 HTTPS URL

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `images` | `string[]` | Yes | — | 同一人的 Base64 人脸裁剪图和/或 HTTPS 图像 URL。 |
| `min_score` | `number` | Yes | — | 匹配阈值（`0.5`–`1.0`）。 Example: `0.7`. |
| `search_mode` | `string` | Yes | — | 搜索引擎模式（`FAST` 或 `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | 可选的集合 UUID `code`。 Example: `<collection_uuid_code>`. |
| `max_results` | `number` | No | `10` | 返回的最大结果数（最多 `100`）。 |

### Example Request Body

```json
{
  "images": [
    "<base64-small>"
  ],
  "collection_id": "<collection_uuid_code>",
  "min_score": 0.7,
  "search_mode": "FAST",
  "max_results": 10
}
```

### Sample Responses

#### 200 OK

与人脸裁剪图匹配的候选人员排名列表。

```json
{
  "id": "SC01",
  "data": [
    {
      "id": "person_id",
      "name": "John Doe",
      "score": 0.91,
      "thumbnails": [
        {
          "id": "thumb_id",
          "thumbnail": "<base64>"
        }
      ]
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
  "message": "\"min_score\" is required",
  "code": "MissingParameter"
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

## 相关文档

1. **[人脸搜索（1:N）](/verifik-zh/biometrics/search)** — 使用完整人脸图像的标准图库搜索（`min_score` `0.2`–`1`）。
2. **[人脸搜索 1:N（实时）](/verifik-zh/biometrics/search-live-face)** — 先对探测图像进行活体检测，再执行 1:N 搜索。
3. **[人脸搜索 1:N（活跃用户）](/verifik-zh/biometrics/search-active-user)** — 面向活跃会话流程的无活体检测 1:N 搜索。
4. **[人脸验证（1:1）](/verifik-zh/biometrics/verify-face)** — 将裁剪图或图像与已注册的人员 ID 进行匹配。
5. **[人脸检测](/verifik-zh/biometrics/face-validation)** — 在调用搜索之前检测图像中的人脸。
6. **[列出所有人员](/verifik-zh/resources/list-all-persons)** — 查看您客户账户下已注册的人员和元数据。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/face-recognition/search/crops
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填请求体：`images`、`min_score`（`0.5`–`1.0`）、`search_mode`。可选：`collection_id`、`max_results`。
