# 列出应用注册

> 获取所有应用注册，可选筛选和分页
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/app-registrations/list-all-app-registrations/

### Endpoint

**GET** `https://api.verifik.co/v2/app-registrations`

获取与已认证用户关联的所有应用注册的分页列表。您可以按状态、项目及其他条件进行筛选。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `integer` | No | `1` | 页码（默认：1） |
| `limit` | `integer` | No | `10` | 每页条目数（默认：10，最大：100） |
| `wherestatus` | `string` | No | — | 按状态筛选（STARTED、ONGOING、COMPLETED、COMPLETED_WITHOUT_KYC、FAILED、NEEDS_MANUAL_VERIFICATION、EXPIRED） |
| `whereproject` | `string` | No | — | 按项目 ID 筛选 |
| `whereprojectFlow` | `string` | No | — | 按项目流程 ID 筛选 |
| `instatus` | `array` | No | — | 按多个状态筛选（["ONGOING", "COMPLETED"]） |
| `populates[]` | `array` | No | — | 填充关联对象。可用值：project、projectFlow、emailValidation、phoneValidation、biometricValidation、documentValidation、informationValidation、person |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "where_status": "ONGOING"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "674de8df21c72be3cc42b8a7",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "ONGOING",
      "email": "user@example.com",
      "phone": "1234567890",
      "countryCode": "+1",
      "currentStep": "1",
      "language": "en",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "Invalid parameter: limit must be between 1 and 100",
  "code": "MissingParameter"
}
```

### 说明

-   **分页**：使用 `page` 和 `limit` 参数浏览结果。默认每页 10 条，最多 100 条。
-   **筛选**：组合多个查询参数来筛选结果。示例：`?where_status=ONGOING&where_project=507f1f77bcf86cd799439011`
-   **多个状态**：将 `in_status` 作为数组使用，可按多个状态筛选：`?in_status[]=ONGOING&in_status[]=COMPLETED`
-   **响应元数据**：响应包含用于分页控制的 `total`（总数）、`limit`、`page` 和 `pages`。
-   **Populates**：使用 `populates[]` 在响应中包含相关对象，减少额外的 API 调用。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/app-registrations
```

- 查询参数：`page`、`limit`、`wherestatus`、`whereproject`、`whereprojectFlow`、`instatus`、`populates[]`
