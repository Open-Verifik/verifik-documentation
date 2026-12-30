# 通过活体检测创建人员

> 注册人员，并进行活体检测、人脸查重搜索，还可选择合并到现有的匹配记录。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/create-a-person-with-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/persons/search-live-face`

在一次原子调用中完成人员注册，集被动人脸活体检测、针对目标集合的 1:N 相似度去重和人员创建于一体。

- 活体检测 + 1:N 去重 + 注册
- 重复保护（409）

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 全名（服务器端会去除数字）。 Example: `Jane Doe`. |
| `images` | `string[]` | Yes | — | 原始 base64 人脸图像（不含 `data:` URL 前缀）。 |
| `gender` | `string` | Yes | — | 性别代码（`M` 或 `F`）。 Values: `M`, `F`. |
| `date_of_birth` | `string` | Yes | — | 出生日期（`YYYY-MM-DD`）。 Example: `1990-01-15`. |
| `collection_id` | `string` | Yes | — | 要注册到并据以去重的集合的唯一 `_id`。 Example: `65b9592267cc4f096dbe743d`. |
| `liveness_min_score` | `number` | Yes | — | 最低活体检测分数（`0.5`–`1.0`）。 Example: `0.65`. |
| `min_score` | `number` | Yes | — | 内部去重搜索所用的最低人脸匹配分数（`0.5`–`1.0`）。 Example: `0.8`. |
| `search_mode` | `string` | Yes | — | 搜索引擎模式（`FAST` 或 `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `nationality` | `string` | No | — | 可选的国籍。 Example: `CO`. |

### Example Request Body

```json
{
  "name": "Jane Doe",
  "gender": "F",
  "date_of_birth": "1990-01-15",
  "nationality": "CO",
  "collection_id": "65b9592267cc4f096dbe743d",
  "liveness_min_score": 0.65,
  "min_score": 0.8,
  "search_mode": "FAST",
  "images": [
    "<base64>",
    "<base64>"
  ]
}
```

### Sample Responses

#### 200 OK

活体检测通过，未发现重复，人员已注册。

```json
{
  "id": "PL8A2",
  "data": {
    "_id": "65175da13e81e4fabc12345",
    "name": "Jane Doe",
    "gender": "F",
    "date_of_birth": "1990-01-15T00:00:00.000Z",
    "collections": [
      "65b9592267cc4f096dbe743d"
    ],
    "deleted": false,
    "createdAt": "2024-01-30T20:16:34.841Z",
    "updatedAt": "2024-01-30T20:16:34.841Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 409 Duplicate / Liveness

```json
{
  "message": "409:duplicated_person",
  "code": "ERROR"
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

- 路由为 `POST /v2/face-recognition/persons/search-live-face`（而非 `/persons/liveness`）。
- `collection_id` 是单个集合的 `_id`（而非 `collections` 数组）。
- `liveness_min_score` 和 `min_score` 必须介于 `0.5` 和 `1` 之间；`search_mode` 必须为 `FAST` 或 `ACCURATE`。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/face-recognition/persons/search-live-face
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填请求体：`name`、`images`、`gender`、`date_of_birth`、`collection_id`、`liveness_min_score`、`min_score`、`search_mode`。
