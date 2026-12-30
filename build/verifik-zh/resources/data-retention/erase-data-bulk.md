# 批量清除数据

> 触发对各项目中已存储 KYC 媒体和记录的异步批量删除
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/data-retention/erase-data-bulk/

### Endpoint

**POST** `https://api.verifik.co/v2/data-retention/erase`

启动异步批量删除操作。永久删除目标前缀下存储的 DigitalOcean Spaces 键，并清除 MongoDB 中的个人身份信息字段。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scope` | `string` | Yes | — | 目标范围："project" 或 "client" Example: `<scope>`. |
| `projectId` | `string` | Conditional | — | 当 scope 为 "project" 时必填 |
| `before` | `string (ISO 8601)` | No | — | 截止时间戳（可选）。删除在该日期之前创建的数据。 |
| `types` | `array` | No | — | 按特定媒体类型筛选（可选，例如 ["documentImages", "faceImages"]） |

### Example Request Body

```json
{
  "scope": "<scope>"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "jobId": "erase_6add0c680b29eb28766c82ce",
    "status": "QUEUED",
    "scope": "project",
    "projectId": "6266193db77ccc8111730c90",
    "estimatedRecords": 1420
  }
}
```

#### 403

```json
{
  "message": "Manual erase is disabled by policy",
  "code": "Forbidden"
}
```

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/data-retention/erase
```

- 请求体参数：`scope`、`projectId`、`before`、`types`
