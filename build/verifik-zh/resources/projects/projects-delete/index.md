# 删除项目

> 移除项目及其关联的项目流程
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/projects/projects-delete/

### Endpoint

**DELETE** `https://api.verifik.co/v3/projects/{id}`

永久删除项目及其所有关联的项目流程。此操作无法撤销。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要删除的项目的唯一标识符 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "Deleted Project",
    "status": "deleted"
  }
}
```

#### 400

```json
{
  "message": "Invalid project ID format",
  "code": "BadRequest",
  "status": 400,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 401,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403 (2)

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "Project not found",
  "code": "NotFound"
}
```

### 说明

- **不可恢复的操作**：项目的删除是永久性的，无法撤销。所有关联数据都将从系统中永久移除。
- **级联删除**：删除项目时，以下关联资源也会一并移除：项目流程、Webhook、项目成员和配置数据。
- **删除前检查**：删除之前，请确保当前没有用户正在进行 KYC 流程，导出必要的数据，检查外部系统依赖，并确保删除符合数据保留要求。
- **项目状态**：只有状态为 `draft` 或 `paused` 的项目才能删除。活动项目必须先暂停。
- **安全删除**：建议先将项目状态设为 "paused"，以防止在您准备删除期间有新用户开始该流程。
- **数据保留**：由于此操作会永久移除所有项目数据，请务必在删除前导出必要的数据。

纯文本 Markdown 参考

### 端点

```
DELETE https://api.verifik.co/v3/projects/{id}
```

- 路径参数：`id`
