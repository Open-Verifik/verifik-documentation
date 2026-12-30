# 删除证件活体检测验证

> 永久删除已存储的证件活体检测验证记录，并从私有对象存储中清除其关联的证件图像。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/delete-a-document-liveness/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-liveness/{id}`

永久删除您已认证客户端所拥有的证件活体检测记录。如果创建时使用了 saveImage: true，Verifik 还会从私有存储中移除已保存的证件图像对象。

- 永久清除，不可恢复
- 移除已存储的图像与元数据

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要删除的证件活体检测记录的 24 位十六进制 MongoDB ObjectId。格式错误的 ID 会返回 `400:invalid_id`。 Example: `69001b0d3440483cbaae2d68`. |

### Example Path Parameters

```json
{
  "id": "69001b0d3440483cbaae2d68"
}
```

### Sample Responses

#### 200 OK

证件活体检测记录的删除确认。

```json
{
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": true,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "createdAt": "2026-12-08T17:30:00.000Z",
    "updatedAt": "2026-12-08T17:30:00.000Z"
  }
}
```

#### 400 Invalid ID

ObjectId 参数格式错误。

```json
{
  "code": "BadRequest",
  "message": "invalid_id"
}
```

#### 403 Forbidden

员工/令牌缺少删除权限。

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404 Not Found

未找到记录，或记录归其他租户所有。

```json
{
  "code": "NotFound",
  "message": "The endpoint does not contain the data requested"
}
```

> **WARNING: 永久性操作**
删除不可恢复，会立即移除验证记录以及与之关联的所有已保存图像文件。

纯文本 Markdown 参考

### 端点

```
DELETE https://api.verifik.co/v2/document-liveness/{id}
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 路径参数：`id`（24 位十六进制 ObjectId，必填）
