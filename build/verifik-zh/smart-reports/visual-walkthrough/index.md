# SmartReports 图文分步指南

> 图文并茂地逐步介绍 SmartBatch 工作区、简单模式组合、Verifik Default Studio、Custom PDF Builder 和零额度预览。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/visual-walkthrough/

按照本指南，在 **Smart-Agent 门户**中创建、设计、预览并交付 SmartReport，从选择检查项目到导出可打印的 PDF。图片为英文界面。

> **TIP: 在沙盒中放心探索**
设计或预览模板时，请将顶部栏的开关切换到 **Sandbox**。沙盒预览和示例 PDF 使用模拟数据，费用为 **`$0.00`**，不会扣除正式额度，也不会查询真实的个人信息。

```mermaid
flowchart LR
    A["1. SmartBatch 工作区\n（卡片 / 表格）"] --> B["2. 选择检查项目\n（简单模式）"]
    B --> C{"3. 选择设计模式"}
    C -->|"选项 A（默认）"| D["4. Verifik Default Studio\n（固定的 A4 报告）"]
    C -->|"选项 B（高级）"| E["5. Custom PDF Builder\n（自由画布）"]
    D --> F["6. 预览（$0.00）\n并交付"]
    E --> F
```

---

## 1. 在 SmartBatch 工作区中管理和筛选流程

打开 **SmartReports → SmartBatch**（`/smart-batch/workspace`），即可在一处查看所有已保存的配置和报告模板。

- **最近更新的在前：** 您自己的配置按配置及其关联报告模板的最近更新时间排序，排在未克隆的系统预设之前。
- **快速筛选：** 按名称、ID、国家或端点搜索；按报告设计模式（**All** / **Verifik Default** / **PDF Builder**）、国家或团队筛选。
- **Cards 或 Table 视图：** 可在显示端点标签和报告缩略图的卡片与紧凑的操作表格之间切换。

![SmartBatch 工作区的 Cards 视图，显示搜索、模式筛选、排在最前的自有配置和即用模板](/img/smartreports/01-workspace-cards.png)

### Table 视图与即用模板

点击工具栏中的 **Table**，可查看包含状态、设计模式、端点数量、团队、最近更新日期和快捷操作的紧凑视图。未克隆的 **Ready-to-use templates** 显示在下方单独的区域，让您的活动流程保持整洁。

![SmartBatch 工作区的 Table 视图，即用模板位于下方的单独区域](/img/smartreports/02-workspace-table.png)

---

## 2. 在简单模式中快速选择检查项目

点击 **+ Create Configuration**（或打开 `/smart-reports/builder`），几秒钟即可组建验证流程：

- 从按用途划分的预设开始（例如 **HR / Employees**、**Landlords / Tenants**、**Compliance / AML** 或 **Quick ID Check**）。
- 开启或关闭可选的合规、PEP 或国际观察名单模块，可细化到单个数据源。
- 串联查询会自动使用主要身份检查中已验证的身份信息，最终用户只需提供证件类型和号码。

![SmartReports Builder 的简单模式，显示按用途划分的预设和可选合规模块](/img/smartreports/03-simple-mode-packs.png)

---

## 3. 选择设计模式

配置报告布局时，可在两种完全独立的设计模式中选择：

| 选项 | `renderMode` | 适合对象 |
| --- | --- | --- |
| **选项 A：Verifik Default** *（新报告的默认模式）* | `"system_dossier"` | 统一、可直接打印的 A4 报告，布局和分页始终保持完好。 |
| **选项 B：Custom PDF Builder** | `"builder"` | 定制的多页设计，支持拖放版块、图表、水印和签名。 |

![选项 A Verifik Default 与选项 B Custom PDF Builder 的选择卡片](/img/smartreports/04-design-mode-chooser.png)

---

## 4. 在 Verifik Default Studio 中自定义品牌和语言

在 **Verifik Default** 模式下，A4 报告的结构保持固定，确保每份 PDF 都能清晰打印。使用左侧面板自定义：

- **报告语言（`ES | EN`）：** 翻译报告中的标题、章节名称、字段标签和状态标记。
- **品牌：** 上传徽标，设置企业名称、强调色（`#RRGGBB`）、联系邮箱和 WhatsApp/电话。
- **Trust Score 摘要：** 开启或关闭 Trust Score 标题模块。
- **白标计费状态：** 显示移除 Verifik 徽标是包含在您的套餐中（`$0.00 / report`），还是使用 Starter/PAYG 附加功能（`+$1.00 USD / report`，在正式生成、下载、发送或创建签名链接时仅收取一次；预览和沙盒始终为 `$0.00`）。

![Verifik Default Studio，显示固定的 A4 报告预览、语言切换和白标品牌设置](/img/smartreports/05-verifik-default-studio.png)

---

## 5. 在 Custom PDF Builder 中自由编辑布局

想要完全掌控外观？使用 **Your lookups** 上方的模式开关切换到 **PDF Builder**。您可以拖动、调整大小、设置模块样式，添加自定义文本、形状和图表，配置水印或数字签名，并可随时切换回 **Verifik Default**。

![Custom PDF Builder 的拖放画布，Your lookups 上方有模式开关](/img/smartreports/06-custom-pdf-builder.png)

---

## 6. 预览、运行并交付

点击 **Continue →**（或任意配置/模板卡片上的 **Preview**），以 **`$0.00`** 查看渲染后的 A4 报告。直接在标题栏切换 `ES | EN`，然后继续到 **3 Deliver**，生成/下载 PDF、创建短期有效的签名链接或通过邮件发送报告。

![SmartReport 第 2 步 Preview，显示全宽的 Verifik Default 报告和 ES/EN 切换](/img/smartreports/07-preview-and-deliver.png)

---

## 7. 从 Report Templates 重复使用设计

切换到 **Report Templates** 标签页，管理可重复使用的设计：

- **My Templates** 优先列出您的自定义模板，按最近更新排序，并提供 `⋮` 菜单用于复制 ID、编辑、分配团队、导出 JSON 或删除。
- **System Presets** 可让您一键预览或克隆 Verifik 精选的模板。

![Report Templates 标签页，显示带预览缩略图的 My Templates 和 System Presets](/img/smartreports/08-templates-tab.png)

---

## 后续步骤

- [SmartReports 概览](/verifik-zh/smart-reports)：架构、价格表、白标计费规则和评分配置。
- [获取品牌定制权限](/verifik-zh/smart-reports/get-branding-entitlement)：通过程序检查是否可用白标（`GET /v2/smart-report-templates/branding-entitlement`）。
- [无界面 API 指南](/verifik-zh/smart-reports/headless-api-guide)：无需界面，从后端运行报告和批次。
