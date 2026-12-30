# 创建项目

> 创建新的 KYC 项目，可选择附带项目流程配置
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/projects/projects-create/

### Endpoint

**POST** `https://api.verifik.co/v3/projects`

创建配置完整的新 KYC 项目。您可以用最少的字段创建基本项目，也可以在单次请求中包含完整的项目流程配置。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 项目名称（最多 60 个字符） Example: `My KYC Project`. |
| `allowedCountries` | `array` | Yes | — | 允许注册的国家/地区。请使用国家/地区名称（例如 "United States"），或使用 "All" 表示所有国家/地区。可接受的证件仍需在项目流程中按国家/地区配置。 |
| `defaultLanguage` | `string` | No | `en` | 请求省略 language 时，注册者界面 / OTP 使用的默认语言（例如 en、es）。默认值："en"。 |
| `contactEmail` | `string` | Yes | — | 联系邮箱（有效的邮箱格式） Example: `admin@example.com`. |
| `privacyUrl` | `string` | Yes | — | 隐私政策 URL（有效的 URL 格式） Example: `https://example.com/privacy`. |
| `termsAndConditionsUrl` | `string` | Yes | — | 条款与条件 URL（有效的 URL 格式） Example: `https://example.com/terms`. |
| `dataProtection` | `object` | Yes | — | 数据保护官信息 |
| `identifier` | `string` | No | — | 项目标识符 |
| `currentStep` | `number` | No | — | 当前配置步骤 |
| `lastStep` | `number` | No | — | 最后完成的步骤 |
| `demoMode` | `boolean` | No | — | 启用演示模式以进行测试 |
| `demoOTP` | `string` | No | — | 演示 OTP（6 位数字）- 如未提供则自动生成 |
| `branding` | `object` | No | — | 项目品牌配置 |
| `projectFlow` | `object` | No | — | 项目流程配置 |
| `projectFlowType` | `string` | No | — | 项目流程类型（提供 projectFlow 时必填） |

### Example Request Body

```json
{
  "name": "My KYC Project",
  "allowedCountries": [
    "United States"
  ],
  "contactEmail": "admin@example.com",
  "privacyUrl": "https://example.com/privacy",
  "termsAndConditionsUrl": "https://example.com/terms",
  "dataProtection": {
    "name": "John Doe",
    "email": "dpo@example.com",
    "address": "123 Main St",
    "city": "New York",
    "country": "United States",
    "postalCode": "10001"
  }
}
```

### Sample Responses

#### 201

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "My KYC Project",
    "identifier": null,
    "contactEmail": "admin@example.com",
    "privacyUrl": "https://example.com/privacy",
    "termsAndConditionsUrl": "https://example.com/terms",
    "status": "draft",
    "currentStep": 0,
    "lastStep": 0,
    "demoMode": false,
    "demoOTP": null,
    "allowedCountries": [
      "United States",
      "Canada"
    ],
    "dataProtection": {
      "name": "John Doe",
      "email": "dpo@example.com",
      "address": "123 Main St",
      "address2": "",
      "city": "New York",
      "country": "United States",
      "postalCode": "10001"
    },
    "branding": {
      "bgColor": "#01236D",
      "tabColor": "#01236D",
      "borderColor": "#B2BDD3",
      "buttonColor": "#B2BDD3",
      "buttonTxtColor": "#FFFFFF",
      "secondaryButtonColor": "#B2BDD3",
      "secondaryButtonTextColor": "#FFFFFF",
      "txtColor": "#8091B6",
      "titleColor": "#000000",
      "logo": null,
      "rightImage": null,
      "rightImagePosition": "center center",
      "rightBackgroundColor": "white"
    },
    "projectFlows": "64a1b2c3d4e5f6789012346",
    "version": 2,
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T10:00:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "Invalid request body",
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

#### 409

```json
{
  "message": "Country not supported. contact support to help you include your country to our list.",
  "code": "MissingParameter",
  "status": 409,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 数据保护对象

| 姓名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `name` | string | 是 | DPO 姓名 |
| `email` | string | 是 | DPO 邮箱（有效的邮箱格式） |
| `address` | string | 是 | 主要地址 |
| `address2` | string | No | 次要地址 |
| `city` | string | 是 | 城市 |
| `country` | string | 是 | 国家 |
| `postalCode` | string | 是 | 邮政编码（3–12 个字符，可包含字母、数字、空格和连字符） |

#### 项目流程对象

| 姓名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `target` | string | 是 | 目标对象（`personal`） |
| `type` | string | 是 | 流程类型（`onboarding`） |
| `signUpForm` | object | No | 注册表单配置 |
| `documents` | object | No | 证件验证设置 |
| `liveness` | object | No | 生物识别验证设置 |
| `steps` | object | No | 步骤配置 |
| `integrations` | object | No | 集成设置 |

### 说明

- **演示模式**：当 `demoMode: true` 且未提供 `demoOTP` 时，系统会自动生成随机的 6 位 OTP。在开发环境中，演示模式会自动启用。
- **项目流程**：用于生产环境时，请在单次请求中创建包含 projectFlow 配置的完整项目，以确保一致性。
- **验证**：所有字段都会进行校验；缺少必填字段或值无效会导致校验错误。
- **数据保护**：`postalCode` 必须为 3–12 个字符，由字母和数字组成，允许使用空格和连字符。
- **证件类型**：当 `steps.document` 不为 "skip" 时，`verificationMethods` 和 `documentTypes` 为必填。
- **活体检测**：`minScore` 范围：0.52–0.9；`searchMinScore` 范围：0.7–0.95。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v3/projects
```

- 请求体参数：`name`、`allowedCountries`、`defaultLanguage`、`contactEmail`、`privacyUrl`、`termsAndConditionsUrl`、`dataProtection`、`identifier`、`currentStep`、`lastStep`、`demoMode`、`demoOTP`、`branding`、`projectFlow`、`projectFlowType`
