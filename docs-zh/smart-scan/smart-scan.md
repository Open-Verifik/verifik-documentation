---
id: smart-scan
title: "Smart Scan"
description: "AI 驱动的证件提取：Scan Agent（POST /v2/ocr/scan-agent）、Scan Prompt、证件活体检测集成以及 SmartScan 验证历史（/v2/document-validations）。"
slug: /smart-scan
---

# Smart Scan

**Smart Scan** 是 Verifik 的证件提取、真伪鉴别与审计套件。它结合了用于全球身份证件和商业文件智能 OCR 的 **Scan Agent**（`POST /v2/ocr/scan-agent`）、基于自定义模板提取的 **Scan Prompt**（`POST /v2/ocr/scan-prompt`）、用于防伪的**证件活体检测**（`POST /v2/document-liveness`），以及用于搜索、审计和人工审核提取记录的 **SmartScan 证件验证历史 API**（`/v2/document-validations`）。

:::tip 将 OCR 与证件活体检测结合使用
在提取字段或查询官方登记之前，请使用[证件活体检测](/verifik-zh/resources/document-liveness)确认提交的证件照片是真实的实体证件，而非屏幕翻拍、复印件、换脸照片或数字编辑图像。您也可以传入 `documentValidationId`，对任何已存储的 SmartScan 记录重新运行证件活体检测。
:::

---

## OCR 引擎

| 引擎 | 端点 | 适合对象 | 状态 |
| --- | --- | --- | --- |
| **[Scan Agent](/verifik-zh/ocr-engines/scan-agent)** *（推荐）* | `POST /v2/ocr/scan-agent` | 主要引擎：全球身份证件、护照、驾照、MRZ、哥伦比亚 PDF417 条码（`colombianBarcodeValidation`）及结构化 JSON 提取 | **首选（推荐）** |
| **[Scan Prompt](/verifik-zh/ocr-engines/scan-prompt)** | `POST /v2/ocr/scan-prompt` | 基于自定义提示/模板提取发票、证书、合同及任意文件 | **可用** |
| **[Scan Studio](/verifik-zh/ocr-engines/scan-studio)** | `POST /v3/ocr/scan-studio` | 旧版 OCR 接口 | **已弃用：请迁移到 Scan Agent** |

### 快速入门：Scan Agent（`POST /v2/ocr/scan-agent`）

```bash
curl -X POST https://api.verifik.co/v2/ocr/scan-agent \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "image": "<base64_front_image>",
    "backImage": "<base64_back_image>",
    "documentType": "CC",
    "country": "CO"
  }'
```

有关支持的证件类型、响应结构以及哥伦比亚 PDF417 条码交叉核对，请参阅完整的 [Scan Agent API 参考](/verifik-zh/ocr-engines/scan-agent)。

---

## SmartScan 证件验证历史（`/v2/document-validations`）

通过 SmartScan 或 SmartEnroll 处理的每份证件都会创建一条持久的 `DocumentValidation` 记录，包含提取的 OCR 字段、预签名图片 URL、官方来源核验结果以及关联的 `documentLiveness` 取证信息。

### 主要接口

| 方法 | 端点 | 用途 |
| --- | --- | --- |
| `GET` | `/v2/document-validations` | 列出并搜索证件扫描记录，支持分页和活体筛选 |
| `GET` | `/v2/document-validations/summary` | 获取 KPI 汇总计数及证件活体检测通过/伪造明细 |
| `GET` | `/v2/document-validations/:id` | 获取单条扫描记录，包含 OCR 字段、预签名图片 URL、登记匹配及已填充的 `documentLiveness` |
| `PUT` | `/v2/document-validations/:id/manual-verification` | 人工批准或拒绝证件验证 |
| `PUT` | `/v2/document-validations/:id/manual-name-review` | 记录人工姓名匹配决定（`namesMatch`、`note`）；触发 `document_validation_manual_name_reviewed` Webhook |

### `GET /v2/document-validations` 的查询筛选条件

| 查询参数 | 类型 | 说明 |
| --- | --- | --- |
| `search` | `string` | 按提取的全名、证件号码或记录 ID 搜索 |
| `status` | `string` | 按验证状态筛选（如 `VALIDATED`、`FAILED`、`NEEDS_MANUAL_VERIFICATION`、`ASSESSING`） |
| `documentType` | `string` | 按证件类型筛选（`CC`、`CE`、`PA`、`DNI`、`INE`、`RG` 等） |
| `hasDocumentLiveness` | `boolean` | 筛选具有（`true`）或没有（`false`）关联 `DocumentLiveness` 检查的记录 |
| `livenessStatus` | `string` | 按证件活体检测结论筛选：`live`、`spoof` 或 `none` |
| `page` / `perPage` | `number` | 分页控制 |

```bash
# List SmartScan records where Document Liveness flagged a spoof
curl -X GET "https://api.verifik.co/v2/document-validations?hasDocumentLiveness=true&livenessStatus=spoof&page=1&perPage=20" \
  -H "Authorization: Bearer <your_jwt_token>"

# Fetch KPI summary counts across your workspace
curl -X GET "https://api.verifik.co/v2/document-validations/summary" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### 对现有扫描重新运行证件活体检测

要对之前捕获的 SmartScan 记录运行或重新运行证件活体检测，请携带 `documentValidationId` 调用 `POST /v2/document-liveness`：

```bash
curl -X POST https://api.verifik.co/v2/document-liveness \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "image": "<presigned_verifik_url_or_base64>",
    "documentValidationId": "674f9e2b1d8c3a001f4b9012",
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "includeForensicReport": true
  }'
```

新的 `DocumentLiveness` 记录会自动关联到 `DocumentValidation.documentLiveness`，更新 SmartScan 筛选条件（`hasDocumentLiveness`、`livenessStatus`），并向已订阅的 Webhook 发送 `document_liveness_completed` 或 `document_liveness_failed`。

---

## 通过 Verifik MCP 使用 SmartScan

连接到 `https://mcp.verifik.co/mcp` 的 AI 智能体可以使用专用工具直接管理 SmartScan 历史：
- `verifik_list_document_scans` · `verifik_document_scans_summary` · `verifik_get_document_scan`
- `verifik_manual_verify_scan` · `verifik_manual_name_review`
- `verifik_document_liveness`（支持使用 `documentValidationId` 重新运行）

设置说明请参阅 [AI 与 MCP 指南](/verifik-zh/ai/mcp)。

---

## 相关文档

- [Scan Agent API 参考](/verifik-zh/ocr-engines/scan-agent) — 首选 OCR 引擎（`POST /v2/ocr/scan-agent`）
- [Scan Prompt API 参考](/verifik-zh/ocr-engines/scan-prompt) — 基于自定义提示词的提取（`POST /v2/ocr/scan-prompt`）
- [证件活体检测概览](/verifik-zh/resources/document-liveness)：4 条管线的证件防伪
- [证件验证对象](/verifik-zh/resources/the-document-validation-object)：完整结构，包括 `documentLiveness` 和 `manualReviewLog`
- [套餐与定价](/verifik-zh/plans-and-pricing)：SmartScan 与证件活体检测统一的全球订阅折扣
