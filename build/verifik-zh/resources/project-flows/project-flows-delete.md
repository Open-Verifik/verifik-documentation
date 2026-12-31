# 删除项目流程

> 移除项目流程及其关联配置
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/project-flows/project-flows-delete/

### Endpoint

**DELETE** `https://api.verifik.co/v3/project-flows/{id}`

永久删除项目流程及其所有关联配置。此操作无法撤销。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要删除的项目流程的唯一标识符 |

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
    "_id": "64a1b2c3d4e5f6789012346",
    "type": "onboarding",
    "target": "personal",
    "status": "deleted"
  }
}
```

#### 400

```json
{
  "message": "Invalid project flow ID format",
  "code": "BadRequest"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "Project flow not found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "Cannot delete project flow with active users",
  "code": "Conflict"
}
```

### 说明

- **不可恢复的操作**：项目流程的删除是永久性的，无法撤销。所有关联的配置数据都将从系统中永久移除。
- **软删除行为**：在开发环境中，项目流程会被软删除（标记为已删除，但仍保留在数据库中）。在生产环境中，则会被永久移除。
- **级联删除**：删除项目流程时，以下关联资源也会一并移除：配置数据、Webhook 引用、集成设置和证件模板。
- **对父项目的影响**：删除项目流程会将其从父项目的 `projectFlows` 数组中移除，并可能影响项目的整体配置状态。
- **删除前检查**：删除之前，请确保当前没有用户正在进行验证流程，检查父项目是否依赖此流程，导出必要的配置数据，并确认没有外部系统依赖此流程。
- **安全删除**：建议先将项目流程状态设为 "paused"，以防止在您准备删除期间有新用户开始该流程。
- **数据保留**：由于此操作会永久移除所有流程专属设置，请务必在删除前导出必要的配置数据。

纯文本 Markdown 参考

### 端点

```
DELETE https://api.verifik.co/v3/project-flows/{id}
```

- 路径参数：`id`
