# 获取集合

> 使用特定的 _id 获取已生成的集合，请勿与 code 参数混淆。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/retrieve-a-collection/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/collections/{id}`

使用唯一的 MongoDB _id（而非 UUID 形式的 code 参数）获取单个人脸识别集合。

- 免费读取调用（0 额度）
- 使用 _id（而非 UUID code）

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 集合的唯一标识符（响应中的 `_id`，而非 `code`）。 Example: `65b9592267cc4f096dbe743d`. |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Sample Responses

#### 200 OK

包装在 data 中的单个集合对象。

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

- **`id` 与 `code` 的区别**：此路由使用集合文档中的 `_id`，而非 `code` 字段。
- **单个对象**：响应会将一个集合包装在 `data` 中。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/face-recognition/collections/{id}
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 路径参数：`id`（必填的 `_id`）。
