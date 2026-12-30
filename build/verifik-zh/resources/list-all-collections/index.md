# 列出所有集合

> 获取特定客户端生成的所有集合。唯一需要的参数是访问令牌。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/list-all-collections/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/collections`

获取已认证客户端拥有的所有人脸识别集合。无需任何查询参数或路径参数，范围由您的 Bearer 令牌确定。

- 免费读取调用（0 额度）
- 按令牌范围返回列表

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Sample Responses

#### 200 OK

您的客户端可见的集合数组。

```json
{
  "data": [
    {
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
    },
    {
      "_id": "65c2a9364d8e8d3917eaf383",
      "deleted": false,
      "name": "Ejemplo Feb 6",
      "project": "65c2a9271ff6bd3955eececd",
      "description": "default collection for project 65c2a9271ff6bd3955eececd",
      "client": "6158e492dd0767a2b8b3f829",
      "code": "548574d7-748c-4a75-8838-aa9aa59b00d5",
      "updatedAt": "2024-02-06T21:48:39.240Z",
      "createdAt": "2024-02-06T21:48:39.240Z",
      "__v": 0
    }
  ]
}
```

#### 401 / 403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

## 说明

- **身份验证**：Bearer 令牌决定返回哪个客户端的集合。
- **结构**：成功响应会将数组包装在 `data` 中。
- **筛选**：此接口返回已认证客户端可见的所有集合。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/face-recognition/collections
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
