# 创建报告模板

> 创建自定义的 Smart Report 模板，配置品牌风格、布局区块、主题配置及 PDF 参数
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/create-a-report-template/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates`

Smart-Agent 代理（https://ai.verifik.co）暴露了完全相同的 /v2/... 路径，并同样要求携带你自己的 Authorization: Bearer  请求头。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 模板显示名称。最多 150 个字符。 Example: `Colombia Driver Onboarding Report`. |
| `description` | `string` | No | — | 模板的可读描述。最多 500 个字符。 Example: `Themed driver verification report for fleet onboarding`. |
| `batchConfiguration` | `string` | No | — | 关联 SmartBatch 配置的 ObjectId。 |
| `country` | `string` | No | — | 国家标识符或标签。最多 60 个字符。 Example: `CO`. |
| `category` | `string` | No | — | 核验领域："citizen"、"company" 或 "vehicle"。 |
| `isActive` | `boolean` | No | — | 模板是否启用。默认为 true。 |
| `logo` | `string` | No | — | 品牌 Logo URL 或 base64 Data URI。 |
| `primaryColor` | `string` | No | — | 主品牌强调色十六进制颜色。默认为 "#4F46E5"。 |
| `identityColor` | `string` | No | — | 次要/身份识别强调色十六进制颜色。默认为 "#000000"。 Example: `#111827`. |
| `pageBackgroundColor` | `string` | No | — | 页面背景十六进制颜色。默认为 "#ffffff"。 |
| `header` | `object` | No | — | 自定义页眉布局与内容配置。 |
| `footer` | `object` | No | — | 自定义页脚布局与内容配置。 |
| `legend` | `string` | No | — | 页脚说明文字或合规声明文本。最多 2000 个字符。 |
| `legendPosition` | `string` | No | — | 说明文字对齐方式："left"、"center" 或 "right"。 |
| `termsAndConditions` | `string` | No | — | 法律条款与条件文本。最多 4000 个字符。 |
| `termsPosition` | `string` | No | — | 条款对齐方式："left"、"center" 或 "right"。 |
| `sections` | `object[]` | No | — | 定义内容区块与数据绑定的有序 ReportSection 对象数组（参见 ReportSection 属性）。 |
| `pageSize` | `string` | No | — | PDF 纸张尺寸："A4"、"Letter" 或 "Legal"。默认为 "A4"。 |
| `layoutVersion` | `integer` | No | — | 布局渲染器版本：1 或 2。 |
| `orientation` | `string` | No | — | 页面方向："portrait" 或 "landscape"。默认为 "portrait"。 |
| `margins` | `object` | No | — | 页边距对象 ` { "top": 40, "right": 40, "bottom": 40, "left": 40 } 。四边均默认为 40`。 |
| `pdfEngine` | `string` | No | — | PDF 渲染引擎："puppeteer" 或 "pdfkit"。默认为 "puppeteer"。 |
| `showPageNumbers` | `boolean` | No | — | 在渲染后的 PDF 上显示页码。 Example: `true`. |
| `pageNumberPosition` | `string` | No | — | 页码位置："top-left"、"top-center"、"top-right"、"bottom-left"、"bottom-center" 或 "bottom-right"。 |
| `pageNumberDivider` | `boolean / string` | No | — | 页码分隔符配置。 |
| `watermark` | `object` | No | — | 水印叠加设置。 |
| `security` | `object` | No | — | PDF 加密设置 ` { "enabled": true, "password": "..." } `。 |
| `signature` | `object` | No | — | 签名区块配置。 |
| `logoSettings` | `object` | No | — | Logo 尺寸与摆放配置。 |
| `sheetImages` | `object[]` | No | — | 嵌入的模板图片资源。最多 12 项。 |
| `customFonts` | `object[]` | No | — | 自定义字体声明（Google Fonts、外部 URL 或上传文件）。最多 6 项。 |
| `headerLogos` | `object[]` | No | — | 显示在页眉中的附加 Logo。最多 16 项。 |
| `bodyTopPadding` | `number` | No | — | 应用于文档正文的顶部内边距，范围 0 到 600。 |
| `sampleData` | `object` | No | — | 示例核验负载（inputData、results、batchName、rowIndex），用作预览和示例下载的默认兜底数据集。 |
| `endpointDesign` | `object` | No | — | 特定于端点的展示元数据。 |
| `reportTheme` | `string / object` | No | — | 主题预设 ID（"premium_dark"、"light_cards"、"editorial"、"dashboard"）或完整的主题配置对象（参见 主题配置）。 |

### Example Request Body

```json
{
  "name": "Colombia Driver Onboarding Report",
  "description": "Themed driver verification report for fleet onboarding",
  "country": "CO",
  "category": "citizen",
  "isActive": true,
  "pageSize": "A4",
  "layoutVersion": 2,
  "orientation": "portrait",
  "margins": {
    "top": 40,
    "right": 40,
    "bottom": 40,
    "left": 40
  },
  "pdfEngine": "puppeteer",
  "primaryColor": "#4F46E5",
  "identityColor": "#111827",
  "pageBackgroundColor": "#ffffff",
  "showPageNumbers": true,
  "pageNumberPosition": "bottom-right",
  "reportTheme": {
    "id": "light_cards",
    "scoreEnabled": true,
    "scoreProfile": "cabify_driver",
    "scoreScale": "percent",
    "locale": "en",
    "showVerifiedBadge": true
  },
  "sections": [
    {
      "id": "sec-header",
      "type": "header",
      "order": 0,
      "label": "Driver Verification Report"
    },
    {
      "id": "sec-score",
      "type": "scoreGauge",
      "order": 1,
      "label": "Verification Score"
    },
    {
      "id": "sec-subject",
      "type": "keyValueGrid",
      "order": 2,
      "label": "Subject Details",
      "dataPath": "inputData",
      "columnsPerRow": 2
    }
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report",
    "description": "Themed driver verification report for fleet onboarding",
    "country": "CO",
    "category": "citizen",
    "isActive": true,
    "pageSize": "A4",
    "layoutVersion": 2,
    "orientation": "portrait",
    "margins": {
      "top": 40,
      "right": 40,
      "bottom": 40,
      "left": 40
    },
    "pdfEngine": "puppeteer",
    "primaryColor": "#4F46E5",
    "identityColor": "#111827",
    "pageBackgroundColor": "#ffffff",
    "showPageNumbers": true,
    "pageNumberPosition": "bottom-right",
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent",
      "locale": "en",
      "showVerifiedBadge": true
    },
    "sections": [
      {
        "id": "sec-header",
        "type": "header",
        "order": 0,
        "label": "Driver Verification Report"
      },
      {
        "id": "sec-score",
        "type": "scoreGauge",
        "order": 1,
        "label": "Verification Score"
      },
      {
        "id": "sec-subject",
        "type": "keyValueGrid",
        "order": 2,
        "label": "Subject Details",
        "dataPath": "inputData",
        "columnsPerRow": 2
      }
    ],
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:32:00.000Z"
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

#### 409

```json
{
  "message": "\"name\" is required",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "Validation failed",
  "code": "UnprocessableEntity"
}
```

创建一个归属于已认证客户的自定义 Smart Report 模板。仅 `name` 为必填项；所有品牌视觉、布局 `sections`、`reportTheme`、`sampleData` 以及 PDF 引擎选项均为可选，后续也可随时通过 [更新报告模板](/verifik-zh/smart-reports/update-a-report-template) 修改。

在无头与 AI 驱动流水线中，可使用此端点持久化由 [生成模板布局](/verifik-zh/smart-reports/generate-template-layout) 产出的布局、克隆并品牌化来自 [列出主题起步模板](/verifik-zh/smart-reports/list-theme-starters) 的内置起步模板，或通过代码为 `SmartBatch` 流水线预置特定环境的 PDF 模板。保存模板会触发异步缩略图生成，并返回 **HTTP `200`**（而非 `201`），新建的文档位于 `{ "data": ... }` 中。

#### `ReportSection` 属性

`sections` 中的每个元素描述报告中的一个区块。常见属性包括 `id`、`type`、`order`、`dataPath`、`label`、`staticContent`、`columns`、`columnsPerRow`、`keyOverrides`、`valueRules`、`chartKind`、`style`、`condition` 与 `frame`。

支持的 `type` 取值包括：

- **核心布局**：`header`、`text`、`table`、`field`、`image`、`divider`、`spacer`、`shape`
- **结构化区块**：`dataTable`、`card`、`badge`、`keyValueGrid`、`repeater`、`reportBlocks`、`themeBlock`
- **主题化核验区块**：`coverPage`、`scoreGauge`、`categoryBreakdown`、`checkTable`、`findings`、`sources`、`sourceCards`

#### 主题配置

`reportTheme` 既可接受预设字符串（`"premium_dark"`、`"light_cards"`、`"editorial"`、`"dashboard"`），也可接受包含以下字段的对象：

`{ id, scoreScale, scoreEnabled, scoreProfile, locale, density, eyebrow, coverTitle, headlines, legalNote, showVerifiedBadge, showWeights, showDeductions, showFields, showHowItWorks, blocks, tokens }`

当迁移已在 [预览模板 HTML](/verifik-zh/smart-reports/preview-template-html) 测试过的负载时，请在保存前将顶层预览辅助字段（`scoreScale`、`themeTokens`、`scoreSettings`）移入 `reportTheme`（`reportTheme.scoreScale`、`reportTheme.tokens`、`reportTheme.scoreEnabled` 与 `reportTheme.scoreProfile`）。

### 注意事项

- 创建成功返回 HTTP **`200`**（而非 `201`），并在后台触发异步缩略图生成。
- 供 [预览模板 HTML](/verifik-zh/smart-reports/preview-template-html) 使用的顶层预览辅助字段（`scoreScale`、`themeTokens`、`scoreSettings`）不会作为顶层模板字段存储。在持久化模板时，请将它们放入 `reportTheme`（`scoreScale`、`tokens`、`scoreEnabled`/`scoreProfile`）中。
- 请保存返回的 `_id`，以便渲染示例 PDF、向相关方发送预览，或将该模板绑定至自动化的 `SmartBatch` 任务。

### 相关页面

- [SmartReports 概览](/verifik-zh/smart-reports)
- [无头 API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)
- [列出报告模板](/verifik-zh/smart-reports/list-report-templates)
- [生成模板布局](/verifik-zh/smart-reports/generate-template-layout)
- [预览模板 HTML](/verifik-zh/smart-reports/preview-template-html)
- [列出主题起步模板](/verifik-zh/smart-reports/list-theme-starters)

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates
```

- Body params: `name`, `description`, `batchConfiguration`, `country`, `category`, `isActive`, `logo`, `primaryColor`, `identityColor`, `pageBackgroundColor`, `header`, `footer`, `legend`, `legendPosition`, `termsAndConditions`, `termsPosition`, `sections`, `pageSize`, `layoutVersion`, `orientation`, `margins`, `pdfEngine`, `showPageNumbers`, `pageNumberPosition`, `pageNumberDivider`, `watermark`, `security`, `signature`, `logoSettings`, `sheetImages`, `customFonts`, `headerLogos`, `bodyTopPadding`, `sampleData`, `endpointDesign`, `reportTheme`
