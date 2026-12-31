# 人脸搜索（1:N）

> 在集合中搜索人脸（1:N 识别）
> Canonical docs: https://docs.verifik.co/verifik-zh/biometrics/search/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search`

将一张或多张探测人脸图像与已注册的集合进行搜索比对（1:N），并按相似度分数降序返回高于 min_score 的匹配人员。

- 1:N 去重与识别
- 最多 100 个排名匹配结果

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `images` | `string[]` | Yes | — | 包含同一人 1–3 张 base64 人脸图像的数组。 |
| `min_score` | `number` | Yes | — | 匹配阈值（`0.2`–`1.0`）。必填，省略时返回 `409 MissingParameter`。 Example: `0.7`. |
| `search_mode` | `string` | Yes | — | 搜索引擎模式（`FAST` 或 `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | 用于限定搜索范围的可选集合 UUID `code`。 Example: `<collection_uuid_code>`. |
| `max_results` | `number` | No | `10` | 返回的排名匹配结果最大数量（最多 `100`）。 |

### Example Request Body

```json
{
  "images": [
    "<base64>"
  ],
  "collection_id": "<collection_uuid_code>",
  "min_score": 0.7,
  "search_mode": "FAST",
  "max_results": 10
}
```

### Sample Responses

#### 200 OK

高于 min_score 的匹配已注册人员的排名数组。

```json
{
  "id": "SRCH1",
  "data": [
    {
      "id": "person_id",
      "name": "John Doe",
      "score": 0.93,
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

## 说明

- 在 `images` 中提供同一人的 1–3 张图像可提高召回率。
- 将 `collections[].code`（36 位 UUID）用作 `collection_id`。
- 请参阅[人脸图像要求](/verifik-zh/biometrics/face-image-requirements)。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/face-recognition/search
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填请求体：`images`、`min_score`（`0.2`–`1.0`）、`search_mode`（`FAST` | `ACCURATE`）。可选：`collection_id`、`max_results`。
