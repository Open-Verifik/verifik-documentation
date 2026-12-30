# 更新项目

> 按照与前端向导一致的分步方式更新项目配置
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/projects/update-a-project/

### Endpoint

**PUT** `https://api.verifik.co/v3/projects/{id}`

按照与 SmartEnroll 前端向导一致的分步方式更新项目配置。此接口支持部分更新，可让您修改特定部分而不影响其他部分。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 项目的唯一标识符 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Updated Project Name",
  "allowedCountries": [
    "United States",
    "Canada"
  ],
  "dataProtection": {
    "name": "Updated DPO",
    "email": "updated-dpo@example.com",
    "address": "789 New St",
    "city": "Toronto",
    "country": "Canada",
    "postalCode": "M5H 2N2"
  }
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "Updated Project Name",
    "identifier": null,
    "contactEmail": "new-admin@example.com",
    "privacyUrl": "https://example.com/privacy",
    "termsAndConditionsUrl": "https://example.com/terms",
    "status": "draft",
    "currentStep": 6,
    "lastStep": 6,
    "demoMode": false,
    "demoOTP": null,
    "allowedCountries": [
      "United States",
      "Canada",
      "Mexico"
    ],
    "dataProtection": {
      "name": "Updated DPO",
      "email": "updated-dpo@example.com",
      "address": "789 New St",
      "address2": "",
      "city": "Toronto",
      "country": "Canada",
      "postalCode": "M5H 2N2"
    },
    "branding": {
      "bgColor": "#1a365d",
      "tabColor": "#01236D",
      "borderColor": "#B2BDD3",
      "buttonColor": "#3182ce",
      "buttonTxtColor": "#ffffff",
      "secondaryButtonColor": "#B2BDD3",
      "secondaryButtonTextColor": "#FFFFFF",
      "txtColor": "#8091B6",
      "titleColor": "#1a202c",
      "logo": "https://example.com/logo.png",
      "rightImage": null,
      "rightImagePosition": "center center",
      "rightBackgroundColor": "white"
    },
    "projectFlows": "64a1b2c3d4e5f6789012346",
    "version": 2,
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T16:45:00.000Z"
  },
  "status": "completed"
}
```

#### 400

```json
{
  "message": "Invalid project ID format",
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
  "message": "Project not found",
  "code": "NotFound",
  "status": 404,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

### 说明

- **分步更新**：此接口支持与 SmartEnroll 前端向导相同的 6 步配置流程（数据保护、注册表单、证件、活体检测、集成、品牌设置）。
- **部分更新**：您可以更新任意字段组合。只有您指定的字段会被更新，其他字段保持不变。
- **创建项目流程**：如果您在没有 projectFlow 的项目上更新 `projectFlow` 字段，系统会自动创建一个新的项目流程。
- **演示模式**：可通过 `demoMode: true` 启用/更新。如未提供，系统会自动生成 6 位 OTP；您也可以设置自定义的 `demoOTP`。
- **验证**：更新带有 projectFlow 配置的项目时，所有字段都会根据完整配置进行验证，以确保一致性。
- **步骤值**：`steps.document` 和 `steps.liveness` 可以是 `mandatory`、`optional` 或 `skip`。
- **验证方式**：当 `steps.document` 不为 "skip" 时必填。选项：`SCAN_ZERO`、`SCAN_PROMPT`、`SCAN_STUDIO`。

纯文本 Markdown 参考

### 端点

```
PUT https://api.verifik.co/v3/projects/{id}
```

- 路径参数：`id`
