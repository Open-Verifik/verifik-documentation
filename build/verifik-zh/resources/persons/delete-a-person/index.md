# 删除人员

> 从人脸识别系统中删除人员记录
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/persons/delete-a-person/

### Endpoint

**DELETE** `https://api.verifik.co/v2/face-recognition/persons/{id}`

从人脸识别索引中永久删除人员及其已注册的人脸编码；也可传入可选查询参数 collection，仅将其从某一个集合中移出。

- 永久清除生物特征
- MCP: face_recognition_persons_delete

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 人员的 MongoDB `_id`。 Example: `person_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `collection` | `string` | No | — | 可选的集合 ID：当该人员仍属于其他集合时，仅将其从该集合中移出，而不删除整条记录。 |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Sample Responses

#### 200 OK

已删除人员的确认信息。

```json
{
  "id": "PD5M1",
  "data": {
    "_id": "person_123456789"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 404 Not Found

```json
{
  "error": "Person not found",
  "message": "PERSON_NOT_FOUND"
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

- **永久删除**：完整移除人员时，其人脸编码和相关注册数据将被永久删除。
- **`collection` 查询参数**：仅需解除与某一个集合的归属关系时使用。

纯文本 Markdown 参考

### 端点

```
DELETE https://api.verifik.co/v2/face-recognition/persons/{id}
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 路径参数：`id`（必填）。可选查询参数：`collection`。
