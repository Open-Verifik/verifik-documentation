# 更新报告模板

> 更新自定义 Smart Report 模板的元数据、区块、主题配置或 PDF 设置
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/update-a-report-template/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-report-templates/{id}`

Smart-Agent 代理（https://ai.verifik.co）暴露了完全相同的 /v2/... 路径，并同样要求携带你自己的 Authorization: Bearer  请求头。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Smart Report 模板 ObjectId。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 更新后的模板显示名称。最多 150 个字符。 Example: `Colombia Driver Onboarding Report v2`. |
| `description` | `string` | No | — | 更新后的模板描述。最多 500 个字符。 |
| `batchConfiguration` | `string` | No | — | 关联 SmartBatch 配置的 ObjectId。 |
| `country` | `string` | No | — | 国家标识符或标签。最多 60 个字符。 |
| `category` | `string` | No | — | 核验领域："citizen"、"company" 或 "vehicle"。 |
| `isActive` | `boolean` | No | — | 启用或停用该模板。 Example: `true`. |
| `logo` | `string` | No | — | 品牌 Logo URL 或 base64 Data URI。 |
| `primaryColor` | `string` | No | — | 主品牌强调色十六进制颜色。 Example: `#0F766E`. |
| `identityColor` | `string` | No | — | 次要/身份识别强调色十六进制颜色。 |
| `pageBackgroundColor` | `string` | No | — | 页面背景十六进制颜色。 |
| `header` | `object` | No | — | 自定义页眉布局与内容配置。 |
| `footer` | `object` | No | — | 自定义页脚布局与内容配置。 |
| `legend` | `string` | No | — | 页脚说明文字或合规声明文本。最多 2000 个字符。 |
| `legendPosition` | `string` | No | — | 说明文字对齐方式："left"、"center" 或 "right"。 |
| `termsAndConditions` | `string` | No | — | 法律条款与条件文本。最多 4000 个字符。 |
| `termsPosition` | `string` | No | — | 条款对齐方式："left"、"center" 或 "right"。 |
| `sections` | `object[]` | No | — | ReportSection 对象数组（id、type、order、dataPath、label、staticContent、columns、columnsPerRow、keyOverrides、valueRules、chartKind、style、condition、frame 等）。 |
| `pageSize` | `string` | No | — | PDF 纸张尺寸："A4"、"Letter" 或 "Legal"。 |
| `layoutVersion` | `integer` | No | — | 布局渲染器版本：1 或 2。 |
| `orientation` | `string` | No | — | 页面方向："portrait" 或 "landscape"。 |
| `margins` | `object` | No | — | 页边距对象 ` { "top": 40, "right": 40, "bottom": 40, "left": 40 } `。 |
| `pdfEngine` | `string` | No | — | PDF 渲染引擎："puppeteer" 或 "pdfkit"。 |
| `showPageNumbers` | `boolean` | No | — | 在渲染后的 PDF 上显示页码。 |
| `pageNumberPosition` | `string` | No | — | 页码位置："top-left"、"top-center"、"top-right"、"bottom-left"、"bottom-center" 或 "bottom-right"。 |
| `pageNumberDivider` | `boolean / string` | No | — | 页码分隔符配置。 |
| `watermark` | `object` | No | — | 水印叠加设置。 |
| `security` | `object` | No | — | PDF 保护设置 ` { "enabled": true, "password": "..." } 。传入 "******" 或省略 password` 将保留现有的加密密码。 |
| `signature` | `object` | No | — | 签名区块配置。 |
| `logoSettings` | `object` | No | — | Logo 尺寸与摆放配置。 |
| `sheetImages` | `object[]` | No | — | 嵌入的模板图片资源。最多 12 项。 |
| `customFonts` | `object[]` | No | — | 自定义字体声明（Google Fonts、外部 URL 或上传文件）。最多 6 项。 |
| `headerLogos` | `object[]` | No | — | 显示在页眉中的附加 Logo。最多 16 项。 |
| `bodyTopPadding` | `number` | No | — | 应用于文档正文的顶部内边距，范围 0 到 600。 |
| `sampleData` | `object` | No | — | 与模板一起保存的示例核验负载，用于预览与示例下载。 |
| `endpointDesign` | `object` | No | — | 特定于端点的展示元数据。 |
| `reportTheme` | `string / object` | No | — | 主题预设 ID（"premium_dark"、"light_cards"、"editorial"、"dashboard"）或主题配置对象（id、scoreScale、scoreEnabled、scoreProfile、locale、density、eyebrow、coverTitle、headlines、legalNote、showVerifiedBadge、showWeights、showDeductions、showFields、showHowItWorks、blocks、tokens）。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Colombia Driver Onboarding Report v2",
  "primaryColor": "#0F766E",
  "isActive": true,
  "security": {
    "enabled": true,
    "password": "******"
  },
  "reportTheme": {
    "id": "light_cards",
    "scoreEnabled": true,
    "scoreProfile": "cabify_driver",
    "scoreScale": "percent",
    "density": "compact"
  }
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report v2",
    "primaryColor": "#0F766E",
    "isActive": true,
    "security": {
      "enabled": true
    },
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent",
      "density": "compact"
    },
    "updatedAt": "2026-09-10T04:10:00.000Z"
  }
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
  "message": "system_template_readonly",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"pageSize\" must be one of [A4, Letter, Legal]",
  "code": "MissingParameter"
}
```

更新属于你客户账户的自定义 Smart Report 模板。可发送任意需要更新的元数据、布局 `sections`、`reportTheme`、`sampleData` 或 PDF 渲染选项的子集；请求负载中省略的字段将保留其原有值。

在无头与 AI 流水线中，可使用此端点迭代由 [生成模板布局](/verifik-zh/smart-reports/generate-template-layout) 产出的布局、刷新品牌资源（`logo`、`primaryColor`、`customFonts`）、更新 `SmartBatch` 绑定关系，或切换 `isActive` 状态。内置的 `"System"` 模板为只读，若将其作为目标将返回 `403`（`system_template_readonly`）。

### 注意事项

- 传入 `security.password: "******"` 或省略 `security.password` 会保留模板原有的加密密码，而不是覆盖它。
- 内置 `"System"` 模板不可更新（返回 `403` `system_template_readonly`）。如需自定义系统起步模板，请通过 [创建报告模板](/verifik-zh/smart-reports/create-a-report-template) 创建自定义副本。
- 保存更改时，请将预览辅助字段（`scoreScale`、`themeTokens`、`scoreSettings`）放入 `reportTheme`（`scoreScale`、`tokens`、`scoreEnabled`/`scoreProfile`）中。

### 相关页面

- [SmartReports 概览](/verifik-zh/smart-reports)
- [无头 API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)
- [获取报告模板](/verifik-zh/smart-reports/retrieve-a-report-template)
- [生成模板布局](/verifik-zh/smart-reports/generate-template-layout)
- [预览模板 HTML](/verifik-zh/smart-reports/preview-template-html)
- [删除报告模板](/verifik-zh/smart-reports/delete-a-report-template)

纯文本 Markdown 参考

### Endpoint

```
PUT https://api.verifik.co/v2/smart-report-templates/{id}
```

- Path params: `id`
- Body params: `name`, `description`, `batchConfiguration`, `country`, `category`, `isActive`, `logo`, `primaryColor`, `identityColor`, `pageBackgroundColor`, `header`, `footer`, `legend`, `legendPosition`, `termsAndConditions`, `termsPosition`, `sections`, `pageSize`, `layoutVersion`, `orientation`, `margins`, `pdfEngine`, `showPageNumbers`, `pageNumberPosition`, `pageNumberDivider`, `watermark`, `security`, `signature`, `logoSettings`, `sheetImages`, `customFonts`, `headerLogos`, `bodyTopPadding`, `sampleData`, `endpointDesign`, `reportTheme`
