# 列出所有生物识别验证

> 根据指定的筛选条件和参数获取生物识别验证记录列表
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/list-all-biometric-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/biometric-validations`

获取您已认证客户端所拥有的生物识别验证记录列表，支持分页和筛选。

- 免费读取调用（0 额度）
- 支持分页与筛选

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | 页码（从 `1` 开始）。 |
| `perPage` | `number` | No | `20` | 每页条目数。 Example: `10`. |
| `offset` | `number` | No | — | `page` 的替代方式，用于跳过记录。 |
| `populates[]` | `string[]` | No | — | 要展开的关联实体。 Values: `client`, `project`, `projectFlow`. |
| `where_status` | `string` | No | — | 按验证状态筛选。 Values: `new`, `sent`, `validated`, `failed`, `expired`. Example: `validated`. |
| `where_type` | `string` | No | — | 按验证类型筛选。 Values: `validation`, `login`, `onboarding`, `oneTimeLink`. Example: `login`. |
| `where_livenessSession` | `string` | No | — | 按活体检测会话 ObjectId 筛选。 |
| `in_status` | `string[]` | No | — | 按多个状态筛选（例如 `in_status[]=validated&in_status[]=failed`）。 |
| `where>_createdAt` | `string` | No | — | 筛选在某个 ISO 日期之后创建的记录（例如 `2026-12-01`）。 |
| `sort` | `string` | No | `-createdAt` | 排序方式（加前缀 `-` 表示降序）。 Example: `-createdAt`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_status": "validated",
  "where_type": "login",
  "sort": "-createdAt"
}
```

### Sample Responses

#### 200 OK

分页的生物识别验证列表。

```json
{
  "success": true,
  "data": [
    {
      "_id": "biometric_validation_123456789",
      "status": "validated",
      "identifier": "user@example.com",
      "type": "login",
      "livenessScore": 0.95,
      "riskScore": 0.05,
      "createdAt": "2026-12-09T10:30:00Z",
      "updatedAt": "2026-12-09T10:32:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "perPage": 10,
    "total": 1,
    "pages": 1
  }
}
```

#### 401 Unauthorized

Bearer 令牌缺失或无效。

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/biometric-validations
```

- 标头：`Accept: application/json`、`Authorization: Bearer <token>`
- 查询参数：`page`、`perPage`、`offset`、`populates[]`、`where_status`、`where_type`、`where_livenessSession`、`in_status`、`where>_createdAt`、`sort`。
