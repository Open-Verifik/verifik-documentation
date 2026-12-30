# 更新集合

> 通过唯一 ID 更新现有的人脸识别集合。您可以修改名称、描述和项目，还可以选择同步属于该集合的人员。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/update-a-collection/

### Endpoint

**PUT** `https://api.verifik.co/v2/face-recognition/collections/{id}`

通过唯一 _id 更新您拥有的人脸识别集合。支持重命名、更新描述或项目关联，并可通过可选的 people 数组调整集合成员。

- 与人脸引擎同步
- 可选的人员数据协调

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要更新的集合的唯一标识符（响应中的 `_id`）。 Example: `65b9592267cc4f096dbe743d`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 集合的显示名称（每次更新请求均为必填）。 Example: `Updated name`. |
| `description` | `string` | No | — | 可选说明。 Example: `Updated description`. |
| `project` | `string` | No | — | 要与集合关联的项目 ObjectId（可选）。 |
| `people` | `object[]` | No | — | 包含 `_id` 或 `id` 的人员对象列表（可选）；发送后，集合成员将据此调整。 |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Example Request Body

```json
{
  "name": "Updated name",
  "description": "更新后的说明"
}
```

### Sample Responses

#### 200 OK

更新后的集合对象。

```json
{
  "data": {
    "__v": 0,
    "_id": "65b9592267cc4f096dbe743d",
    "code": "d96db430-27d2-4f43-bcff-c4b239ac6d2e",
    "name": "Updated name",
    "client": "6158e492dd0767a2b8b3f829",
    "deleted": false,
    "createdAt": "2024-01-30T20:16:34.841Z",
    "updatedAt": "2024-01-30T21:00:00.000Z",
    "description": "Updated description"
  }
}
```

#### 401 / 403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404 Not Found

```json
{
  "message": "invalid_collection",
  "code": "ERROR"
}
```

#### 409 MissingParameter

```json
{
  "message": "Validation message from server",
  "code": "MissingParameter"
}
```

## 说明

- **`name`**：每次更新请求的请求体中均为必填。
- **`people`**：提供此字段时，API 会根据所列人员 ID 调整集合成员。
- **人脸识别同步**：当名称或描述发生变化时，服务器还会将集合元数据同步到 Verifik 的人脸识别服务。

纯文本 Markdown 参考

### 端点

```
PUT https://api.verifik.co/v2/face-recognition/collections/{id}
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 路径参数：`id`（必填）。请求体：`name`（必填）、`description`、`project`、`people`。
