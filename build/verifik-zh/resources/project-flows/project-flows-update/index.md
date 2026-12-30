# 更新项目流程

> 更新面向个人的项目流程配置
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/project-flows/project-flows-update/

### Endpoint

**PUT** `https://api.verifik.co/v3/project-flows/{id}`

更新现有项目流程的配置。此接口支持部分更新，主要针对面向个人的流程。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要更新的项目流程的唯一标识符 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "documents": {
    "attemptLimit": 5,
    "criminalHistoryVerification": true,
    "verificationMethods": [
      "SCAN_AGENT"
    ],
    "documentLiveness": {
      "enabled": true,
      "validateScreenReplay": true,
      "validatePrintedCopy": true,
      "validatePortraitSubstitution": true,
      "validateDigitalManipulation": true,
      "screenReplayCalibration": "REGULAR",
      "includeForensicReport": true
    },
    "documentTypes": [
      {
        "country": "United States",
        "configurations": [
          {
            "active": true,
            "documentCategory": "government_id"
          }
        ]
      }
    ]
  },
  "liveness": {
    "attemptLimit": 3,
    "minScore": 0.7,
    "kycType": "standard"
  },
  "humanAuthn": {
    "enabled": true,
    "mode": "human_id",
    "outputFormat": "qr_code",
    "tolerance": "REGULAR",
    "publicDataKeys": [
      "documentType",
      "country"
    ],
    "livenessAtCreation": true
  },
  "storage": {
    "provider": "cloud"
  }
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
      "showTermsAndConditions": true,
      "showPrivacyNotice": true,
      "additionalFields": [],
      "allowAdditionalFields": false
    },
    "documents": {
      "attemptLimit": 5,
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
      "minScore": 0.7,
      "searchMinScore": 0.85,
      "searchMode": "ACCURATE"
    },
    "steps": {
      "document": "mandatory",
      "liveness": "mandatory"
    },
    "integrations": {
      "redirectUrl": "https://example.com/success",
      "webhook": "64a1b2c3d4e5f6789012347",
      "source": "API",
      "strategy": "blacklist",
      "apiUrl": "https://api.example.com/check",
      "apiTestType": "email",
      "apiTestValue": "test@example.com"
    },
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T16:45:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "Invalid project flow ID format",
  "code": "BadRequest",
  "status": 400,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 401,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403 (2)

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 403,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 404

```json
{
  "message": "Project flow not found",
  "code": "NotFound",
  "status": 404,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

### 说明

- **部分更新**：您可以更新任意字段组合。只有您指定的字段会被更新，其他字段保持不变。
- **可更新字段**：`status`、`target`、`type`、`version`、`signUpForm`、`documents`（包括 `documents.documentLiveness`）、`liveness`（包括 `kycType`）、`humanAuthn`、`storage`（`provider`：`"ipfs" | "cloud" | "none"`）、`onboardingSettings`、`steps`、`integrations`。
- **证件配置**：当 `steps.document` 不为 "skip" 时，`verificationMethods` 为必填。`attemptLimit` 必须介于 1 和 5 之间。
- **活体检测配置**：`minScore` 必须介于 0.52 和 0.9 之间；`searchMinScore` 介于 0.7 和 0.95 之间；`attemptLimit` 介于 1 和 5 之间。
- **集成配置**：当 `source` 为 "API" 时，`apiUrl`、`apiTestType` 和 `apiTestValue` 为必填。
- **活动流程**：更新活动的项目流程时请谨慎，因为更改可能会影响正在进行该流程的用户。
- **验证**：所有更新都会根据完整的项目流程配置进行验证，以确保一致性和功能正常。

纯文本 Markdown 参考

### 端点

```
PUT https://api.verifik.co/v3/project-flows/{id}
```

- 路径参数：`id`
