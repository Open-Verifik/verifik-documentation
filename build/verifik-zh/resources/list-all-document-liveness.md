# 列出所有证件活体检测验证

> 获取限定在租户范围内的证件活体检测验证分页列表，可选择筛选和展开关联数据。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/list-all-document-liveness/

### Endpoint

**GET** `https://api.verifik.co/v2/document-liveness`

返回您已认证客户端（或活动的 onboarding AppRegistration）所拥有的证件活体检测验证记录分页列表。已保存的 imageUrl 字段会自动以限时预签名 URL 的形式返回。

- 免费读取调用（0 额度）
- 支持分页与筛选

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | 要获取的页码。 Example: `1`. |
| `perPage` | `number` | No | `25` | 每页记录数。 Example: `10`. |
| `sort` | `string` | No | `-createdAt` | 排序方式（例如 `-createdAt`、`aggregatedScore`）。 |
| `where_isLive` | `boolean` | No | — | 按总体判定结果筛选（`true` 或 `false`）。 |
| `where_appRegistration` | `string` | No | — | 按关联的 `AppRegistration` ObjectId 筛选。 |
| `populates[]` | `string[]` | No | — | 要展开的关联对象（可选：`client`、`appRegistration`）。 Values: `client`, `appRegistration`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_isLive": "false"
}
```

### Sample Responses

#### 200 OK

分页的证件活体检测验证记录列表。

```json
{
  "data": [
    {
      "_id": "69001b0d3440483cbaae2d69",
      "client": "68f18d25aafc7dbd2a0bd416",
      "imageSaved": false,
      "imageUrl": null,
      "validateScreenReplay": true,
      "validatePrintedCopy": true,
      "validatePortraitSubstitution": true,
      "validateDigitalManipulation": true,
      "screenReplayProbability": 0.085,
      "printedCopyProbability": 0.842,
      "portraitSubstitutionProbability": 0.911,
      "digitalManipulationProbability": 0.887,
      "isLive": false,
      "aggregatedScore": 0.085,
      "aggregateWarnings": [],
      "createdAt": "2026-12-08T17:31:00.000Z",
      "updatedAt": "2026-12-08T17:31:00.000Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 401 / 403

缺少身份验证或读取权限不足。

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/document-liveness
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 查询参数：`page`、`perPage`、`sort`、`where_isLive`、`where_appRegistration`、`populates[]`
