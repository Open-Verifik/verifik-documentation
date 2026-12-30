# Project 对象

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/projects/the-project-object/
### 概述

Project 对象表示您 Verifik 账户中的项目。项目用于存储将使用 Verifik 身份验证和验证服务的公司或实体的所有相关信息，以确保在使用 Verifik 服务时正确呈现您的品牌。

### 属性

#### `name`
**类型：** String
**必填：** 是

项目名称。

#### `allowedCountries`
**类型：** String 数组
**必填：** 是

允许注册的国家（地理白名单）。使用具体国家名称（例如 `"Colombia"`、`"United States"`），或使用 `"All"` 允许所有国家。这**不会**自动配置接受的证件类型，证件类型需在项目流程的证件步骤中按国家设置。

#### `contactEmail`
**类型：** String
**必填：** 是

项目所有者的主要电子邮箱。

#### `privacyUrl`
**类型：** String
**必填：** 是

您的隐私政策链接。

#### `termsAndConditionsUrl`
**类型：** String
**必填：** 是

您的条款与条件链接。

#### `client`
**类型：** string（引用 ID）
**必填：** 是

拥有该项目的客户的引用。

#### `status`
**类型：** String
**必填：** 否

项目状态，可为：
* `active` - 项目已启用
* `inactive` - 项目未启用
* `pending` - 项目等待审批

#### `branding`
**类型：** Object
**必填：** 否

项目的品牌信息：
* `logo` - 项目徽标 URL
* `primaryColor` - 品牌主色
* `secondaryColor` - 品牌辅助色
* `customDomain` - 项目的自定义域名

#### `settings`
**类型：** Object
**必填：** 否

项目专属设置（部分文档示例中的旧版嵌套对象）：
* `timezone` - 项目时区
* `webhookUrl` - 通知的默认 Webhook URL

#### `defaultLanguage`
**类型：** String
**必填：** 否

当请求未包含 `language` 且用户未在浏览器中保存其他偏好时，SmartEnroll / SmartAccess 注册界面和 OTP 邮件的默认语言。常用值：`en`、`es`、`br`、`fr`、`ja`、`kr`、`cn`。默认：`"en"`。注册者仍可通过流程内的语言选择器更改，SDK 随后会在 OTP 请求中发送该 `language`。

#### `createdAt`
**类型：** Date
**必填：** 是

项目创建时间。

#### `updatedAt`
**类型：** Date
**必填：** 是

项目最后更新时间。

### 允许的国家

使用 `"All"` 可允许来自所有国家的注册。常用国家包括：

| 国家 | 国家 | 国家 |
|---------|---------|---------|
| "Argentina" | "Germany" | "Portugal" |
| "Australia" | "Guatemala" | "Puerto Rico" |
| "Austria" | "Honduras" | "Russia" |
| "Belgium" | "Ireland" | "Spain" |
| "Brazil" | "Italy" | "Sweden" |
| "Canada" | "Mexico" | "Switzerland" |
| "Chile" | "Netherlands" | "Trinidad and Tobago" |
| "Colombia" | "Nicaragua" | "United Kingdom" |
| "Costa Rica" | "Norway" | "United States" |
| "Ecuador" | "Panama" | "Uruguay" |
| "El Salvador" | "Paraguay" | "Venezuela" |
| "France" | "Peru" | "Vietnam" |
| "Yemen" | "Uzbekistan" | |

### 对象示例

```json
{
  "_id": "project_123456789",
  "name": "Example Project",
  "allowedCountries": ["Colombia", "United States"],
  "defaultLanguage": "en",
  "contactEmail": "test@verifik.co",
  "privacyUrl": "https://example.com/privacy",
  "termsAndConditionsUrl": "https://example.com/terms",
  "client": "client_123456789",
  "status": "active",
  "branding": {
    "logo": "https://example.com/logo.png",
    "primaryColor": "#007bff",
    "secondaryColor": "#6c757d",
    "customDomain": "auth.example.com"
  },
  "settings": {
    "timezone": "UTC",
    "webhookUrl": "https://example.com/webhook"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```
