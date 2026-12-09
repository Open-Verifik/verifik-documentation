# 列出 Smart Batch

> 列出已认证客户下的 Smart Batch，支持筛选、搜索、排序以及可选分页。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/list-smart-batches/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches`

也可以通过 Smart-Agent 代理 https://ai.verifik.co/v2/smart-batches 访问，并使用你自己的客户专属 Authorization: Bearer 。共享 x402 执行会被拒绝并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | No | — | 按 BatchConfiguration ObjectId 筛选批次。 |
| `status` | `string` | No | — | 按批次状态筛选："draft"、"pending"、"processing"、"paused"、"completed"、"failed" 或 "cancelled"。 |
| `page` | `number` | No | — | 页码（>= 1）。启用分页并在响应中添加 total、limit、page 和 pages。 |
| `limit` | `number` | No | — | 每次响应的最大条目数（1 到 200）。 |
| `perPage` | `number` | No | — | 当设置了 page 时的每页大小（1 到 200）。默认为 20。 |
| `includeRows` | `boolean` | No | — | 设为 true 时，在每个返回的批次中包含 rows。省略或设为 false 时将排除 rows。 |
| `search` | `string` | No | — | 对批次 name 执行不区分大小写的正则搜索。 Example: `Colombia`. |
| `sort` | `string` | No | — | 排序字段与方向。默认为 "-createdAt"。 |
| `sortBy` | `string` | No | — | 与 sortOrder 配对使用的排序字段名。 |
| `sortOrder` | `string` | No | — | sortBy 的排序方向："asc" 或 "desc"。 |

### Example Query

```json
{
  "status": "processing",
  "page": 1,
  "perPage": 20,
  "search": "Colombia",
  "sort": "-createdAt"
}
```

### Sample Responses

#### 200 OK（分页）

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d4",
        "name": "Colombia Identity Check"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "browser",
      "source": "smart_batch",
      "headlessRun": false,
      "creditsSpent": 0.4,
      "totalRows": 25,
      "completedRows": 10,
      "failedRows": 0,
      "partialRows": 0,
      "startedAt": "2026-11-24T19:50:00.000Z",
      "createdAt": "2026-11-24T19:48:00.000Z",
      "updatedAt": "2026-11-24T19:52:00.000Z"
    }
  ],
  "total": 1,
  "limit": 20,
  "page": 1,
  "pages": 1
}
```

#### 200 OK（不分页）

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d4",
        "name": "Colombia Identity Check"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "browser",
      "source": "smart_batch",
      "headlessRun": false,
      "creditsSpent": 0.4,
      "totalRows": 25,
      "completedRows": 10,
      "failedRows": 0,
      "partialRows": 0,
      "startedAt": "2026-11-24T19:50:00.000Z",
      "createdAt": "2026-11-24T19:48:00.000Z",
      "updatedAt": "2026-11-24T19:52:00.000Z"
    }
  ]
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 403

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "\"status\" must be one of [draft, pending, processing, paused, completed, failed, cancelled]",
  "code": "MissingParameter"
}
```

列出属于已认证客户账户的 `SmartBatch` 记录。结果默认按最新创建时间降序排列（`-createdAt`），并且除非显式传入 `includeRows=true`，否则不会包含 `rows` 数组，以保持列表响应精简紧凑。

发送 `page` 可启用包含 `total`、`limit`、`page` 和 `pages` 元数据的分页输出。若省略 `page`，则会收到不包含分页字段的 `{ data }` 批次数组响应。列出批次不会执行核验，也不会消耗积分。

### 注意事项

- 结果仅限于已认证客户（JWT 中的 `clientId`）作用域。
- 省略 `includeRows` 或将其设为 `false` 可保持列表响应轻量；如需获取单个批次的完整 `rows`，请调用[查询 Smart Batch](/verifik-zh/smart-reports/retrieve-a-smart-batch)。
- 无效的查询值或未知的查询键将无法通过 Joi 校验，并返回 `409 MissingParameter`。
- 当提供 `page`（`>= 1`）时，`perPage` 默认为 `20`，支持 `1` 至 `200`。

### 相关文档

- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
- [创建 Smart Batch](/verifik-zh/smart-reports/create-a-smart-batch)
- [查询 Smart Batch](/verifik-zh/smart-reports/retrieve-a-smart-batch)

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches
```

- Query params: `batchConfiguration`, `status`, `page`, `limit`, `perPage`, `includeRows`, `search`, `sort`, `sortBy`, `sortOrder`
