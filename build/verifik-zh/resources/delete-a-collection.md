# 删除集合

> 通过唯一 ID 永久删除人脸识别集合。移除集合记录，并解除其与相关项目和人员的关联。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/delete-a-collection/

### Endpoint

**DELETE** `https://api.verifik.co/v2/face-recognition/collections/{id}`

通过唯一 _id 永久删除您的客户端所拥有的人脸识别集合。该操作会硬删除集合文档，并彻底解除其与相关项目和人员的关联。

- 永久硬删除
- 解除与项目和人员的关联

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要删除的集合的唯一标识符（响应中的 `_id`）。 Example: `65b9592267cc4f096dbe743d`. |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Sample Responses

#### 200 OK

已删除集合文档的快照。

```json
{
  "data": {
    "_id": "65b9592267cc4f096dbe743d",
    "deleted": false,
    "name": "Ejemplo Ene 30",
    "project": "65b955fe0577440932c77481",
    "description": "default collection for project 65b955fe0577440932c77481",
    "client": "6158e492dd0767a2b8b3f829",
    "code": "d96db430-27d2-4f43-bcff-c4b239ac6d2e",
    "updatedAt": "2024-01-30T20:16:34.841Z",
    "createdAt": "2024-01-30T20:16:34.841Z",
    "__v": 0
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

## 说明

- **不可恢复**：删除操作会移除集合记录，并解除其与项目和人员的关联。
- **无请求体**：只需提供路径中的 `id`；请勿发送 JSON 请求体。
- **响应**：`data` 包含已删除集合对象的快照，可用于审计或界面确认。

纯文本 Markdown 参考

### 端点

```
DELETE https://api.verifik.co/v2/face-recognition/collections/{id}
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 路径参数：`id`（必填）。
