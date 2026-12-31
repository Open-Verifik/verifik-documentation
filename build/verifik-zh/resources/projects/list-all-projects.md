# 列出项目

> 获取已认证用户的所有项目
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/projects/list-all-projects/

### Endpoint

**GET** `https://api.verifik.co/v3/projects`

获取与已认证用户关联的所有项目的分页列表。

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
| `likename` | `string` | No | — | 项目名称搜索词 |
| `wherestatus` | `string` | No | — | 按项目状态筛选（draft、active、paused） |
| `wheretarget` | `string` | No | — | 按项目目标对象筛选（personal、business） |
| `wherecreatedAt` | `string` | No | — | 按创建日期筛选（ISO 8601 格式） |
| `instatus` | `array` | No | — | 按多个状态筛选（["active", "paused"]） |

### Example Query

```json
{
  "page": 1,
  "limit": 10
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "64a1b2c3d4e5f6789012345",
      "name": "My KYC Project",
      "identifier": "my-kyc-project",
      "contactEmail": "admin@example.com",
      "privacyUrl": "https://example.com/privacy",
      "termsAndConditionsUrl": "https://example.com/terms",
      "status": "active",
      "currentStep": 6,
      "lastStep": 6,
      "demoMode": false,
      "allowedCountries": [
        "United States",
        "Canada"
      ],
      "dataProtection": {
        "name": "John Doe",
        "email": "dpo@example.com",
        "address": "123 Main St",
        "address2": "Suite 100",
        "city": "New York",
        "country": "United States",
        "postalCode": "10001"
      },
      "branding": {
        "backgroundColor": "#01236D",
        "buttonColor": "#B2BDD3",
        "buttonTextColor": "#FFFFFF",
        "textColor": "#8091B6",
        "titleColor": "#000000",
        "logo": "https://example.com/logo.png",
        "image": "https://example.com/hero-image.png",
        "imageBackgroundColor": "white",
        "backgroundImage": null,
        "backgroundImageColor": ""
      },
      "projectFlows": [
        {
          "_id": "64a1b2c3d4e5f6789012346",
          "type": "onboarding",
          "target": "personal",
          "status": "active",
          "version": 3,
          "redirectUrl": "https://example.com/success",
          "webhookUrl": "https://example.com/webhook",
          "signUpForm": {
            "fullName": true,
            "fullNameStyle": "separate",
            "email": true,
            "emailGateway": "mailgun",
            "phone": true,
            "phoneGateway": "whatsapp",
            "countryCode": "US",
            "showTermsAndConditions": true,
            "showPrivacyNotice": true,
            "allowAdditionalFields": false,
            "additionalFields": []
          },
          "documents": {
            "attemptLimit": 3,
            "criminalHistoryVerification": true,
            "informationVerification": true,
            "screening": true,
            "verificationMethods": [
              "SCAN_PROMPT"
            ],
            "documentTypes": [
              {
                "country": "United States",
                "configurations": [
                  {
                    "active": true,
                    "documentCategory": "government_id",
                    "documentTemplates": []
                  }
                ]
              }
            ]
          },
          "liveness": {
            "attemptLimit": 3,
            "minScore": 0.65,
            "searchMinScore": 0.8,
            "searchMode": "FAST"
          },
          "steps": {
            "document": "mandatory",
            "liveness": "mandatory"
          },
          "integrations": {
            "redirectUrl": "https://example.com/success",
            "webhook": "64a1b2c3d4e5f6789012347",
            "source": "NONE",
            "strategy": "none",
            "apiUrl": "",
            "apiTestType": "email",
            "apiTestValue": ""
          }
        }
      ],
      "version": 2,
      "createdAt": "2023-07-01T10:00:00.000Z",
      "updatedAt": "2023-07-01T15:30:00.000Z"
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

- **分页**：使用 `page` 和 `limit` 参数浏览结果。默认每页 10 条，最多 100 条。
- **筛选**：组合多个查询参数以筛选结果。示例：`?where_status=active&like_name=kyc`
- **搜索**：`like_name` 参数对项目名称执行不区分大小写的搜索。
- **多个状态**：将 `in_status` 作为数组使用，可按多个状态筛选：`?in_status[]=active&in_status[]=paused`
- **响应元数据**：响应包含 `total`（总数）、`limit`、`page` 和 `pages`，用于分页控制。
- **项目流程**：每个项目都包含其关联的 `projectFlows` 数组，并附完整的配置详情。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v3/projects
```

- 查询参数：`page`、`limit`、`likename`、`wherestatus`、`wheretarget`、`wherecreatedAt`、`instatus`
