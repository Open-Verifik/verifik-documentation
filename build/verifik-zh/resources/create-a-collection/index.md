# 创建集合

> 创建新集合，用于存储通过 Verifik 活体检测服务生成的人脸。大多数生物识别服务都需要集合。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/create-a-collection/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/collections`

创建新的人脸识别集合，用于管理已注册人员，以进行 1:N 生物识别搜索、去重和活体检测流程。

- 人脸识别命名空间
- 客户端级别

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 集合的显示名称。 Example: `Test Example`. |
| `description` | `string` | No | — | 可选的可读说明。 Example: `Example on how to create a collection`. |

### Example Request Body

```json
{
  "name": "Test Example",
  "description": "创建集合的示例"
}
```

### Sample Responses

#### 200 OK

新创建的人脸识别集合。

```json
{
  "data": {
    "__v": 0,
    "_id": "65175da13e81e4fabc12345",
    "code": "dac2c81b-96a6-4f19-ab54-d1a72d55b64b",
    "name": "Test Example",
    "client": "65175da13e81e4fabc12345",
    "deleted": false,
    "createdAt": "2023-09-29T23:28:33.894Z",
    "updatedAt": "2023-09-29T23:28:33.894Z",
    "description": "Example on how to create a collection"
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

#### 409 MissingParameter

```json
{
  "message": "Validation message from server",
  "code": "MissingParameter"
}
```

#### 400 Bad Request

```json
{
  "error": "Invalid request"
}
```

## 说明

- **身份验证**：请发送有效的 Bearer 令牌；新集合将与您的客户端关联。
- **名称**：`name` 为必填；`description` 为可选，但建议填写以便管理。
- **错误**：`409` / `MissingParameter` 通常表示 API 校验发现请求体字段缺失或无效。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/face-recognition/collections
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- Body: `name` (required), `description` (optional).
