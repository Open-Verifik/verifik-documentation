# 证件活体检测

> 实时证件呈现攻击检测（PAD）与篡改分析。一次 API 调用即可检测屏幕翻拍、打印件、肖像替换和数字编辑。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/document-liveness/

**证件活体检测验证所提交的身份证件图像来自真实、未经篡改的实体证件**，而不是屏幕翻拍照片、复印件或打印件、粘贴了肖像的实体卡片，或经过数字编辑的模板。

在单次 `POST /v2/document-liveness` 请求中，您可以任意组合**四条独立的防伪流水线**，调整每条流水线的灵敏度（`SOFT`、`REGULAR`、`HARD`），获得经过校准的 `0–1` 概率和置信度分数，并可免费附加结构化的 AI **取证分析**报告（`includeForensicReport: true`）。

    **准备好运行您的第一次检查了吗？**
    将单张 base64 图像或白名单内的 URL 发送到 <code>POST /v2/document-liveness</code>，或通过 Verifik MCP 安全地了解其模式。

  [创建检查 →](/verifik-zh/resources/create-a-document-liveness)

## 证件活体检测可检测的内容

每次请求会使用一至四条独立的检测流水线评估所提交的证件图像。您**只需为启用的流水线付费**。

| 检测流程 | 参数 | 攻击方式 | 检测器检查的内容 |
| :--- | :--- | :--- | :--- |
| **屏幕翻拍** | `validateScreenReplay` | 拍摄显示在手机、平板电脑、笔记本电脑或显示器上的证件 | 摩尔干涉纹、RGB 子像素网格、LCD/OLED 背光光晕、屏幕刷新条纹、显示器边框以及屏幕表面反光 |
| **打印副本** | `validatePrintedCopy` | 出示彩色/黑白复印件或家用打印的复制品，而非原始卡片 | 半色调网点、纸张纤维纹理、喷墨/碳粉条纹、未覆膜平面的镜面反射特征、缺少卡片厚度/边缘，以及扫描痕迹 |
| **人像替换** | `validatePortraitSubstitution` | 在真实证件上实体粘贴、覆盖或以数字方式替换头像 | 肖像框周围的边缘接缝、人脸与背景之间噪点/分辨率/压缩不一致、照片边界处断裂的水印/全息图，以及光照方向不一致 |
| **数字篡改** | `validateDigitalManipulation` | 编辑文本字段（姓名、出生日期、证件号码、有效期）或生成合成证件模板 | 字体/字距/基线不一致、复制移动/克隆涂抹痕迹、被修改文字背后不自然的背景平滑、对齐偏移，以及被篡改的防伪底纹 |

> **TIP: 单张图像多攻击检测**
所有已启用的流水线会在 **约 0.5–1.5 秒**内对单张提交图像一并运行（请求 `includeForensicReport: true` 时为 **约 5–6.5 秒**）。无需录制视频，也无需用户进行主动挑战。

## 如何融入端到端 KYC 流程

证件活体检测可在您将额度用于后续的政府数据库查询或人工合规审查**之前**，拦截伪造或翻拍的证件：

```text
  [1. Capture ID Photo]
            │
            ▼
  [2. Document Liveness] ──► Rejects screen replays, printouts, swapped portraits & edits
            │                (optional Forensic Analysis for REVIEW / audit queues)
            ▼
  [3. SmartScan / OCR]   ──► Extracts structured fields (name, ID number, DOB, MRZ)
            │
            ▼
  [4. Face Liveness &    ──► Confirms live selfie (iBeta Level 2) matches ID portrait
      1:1 Comparison]
            │
            ▼
  [5. SmartCheck / Gov   ──► Validates extracted identity against official registries
      Registry Lookup]
```

- 在真实性检查通过后，搭配 **[SmartScan](/verifik-zh/smart-scan)** 进行结构化 OCR 提取；或在 `POST /v2/document-liveness` 中传入 `documentValidationId`，直接对任何已存储的 SmartScan 记录重新运行证件活体检测（这会关联并更新 `DocumentValidation.documentLiveness`，并可发出独立的 `document_liveness_completed` / `document_liveness_failed` Webhook）。
- 搭配**[人脸活体检测](/verifik-zh/biometrics/liveness)**和**[人脸比对](/verifik-zh/biometrics/compare-with-liveness)**，证明持证人与真实证件上的肖像一致。
- 或使用 **[SmartEnroll](/verifik-zh/smartenroll)** 开箱即用地运行整个流程。在 SmartEnroll 第 2 步中开启 `projectFlow.documents.documentLiveness.enabled` 后：
  - 未通过的检查会在返回 HTTP `409 document_liveness_failed` **之前**发出 **`onboarding_document_liveness_failed`** Webhook（附取证摘要）。
  - 通过的检查会将已填充的 **`documentLiveness`** 摘要附加到 `DocumentValidation` 记录和 `onboarding_document_validation_created` Webhook 载荷中。

## 深入指南

    - [评分、校准与取证分析](/verifik-zh/resources/document-liveness/scoring-and-forensics): 了解 0–1 活体概率、SOFT/REGULAR/HARD 阈值、decisionConfidence 以及可选的 forensicAnalysis 报告。

    - [采集、定价、沙盒与可靠性](/verifik-zh/resources/document-liveness/capture-pricing-and-reliability): 图像要求（上限 8 MB）、质量警告、各套餐定价（每份证件 $0.04–$0.24）、沙盒模式、25 秒快速失败保证以及数据保留。

## API 参考

| 端点 | 方法 | 用途 |
| :--- | :--- | :--- |
| `https://api.verifik.co/v2/document-liveness` | `POST` | 使用 1–4 条已启用的流水线运行证件活体检测，可选取证报告 |
| `https://api.verifik.co/v2/document-liveness/{id}` | `GET` | 获取单条已存储的证件活体检测记录（如已保存图像，则附预签名 URL） |
| `https://api.verifik.co/v2/document-liveness` | `GET` | 分页列出并筛选您租户的证件活体检测验证 |
| `https://api.verifik.co/v2/document-liveness/{id}` | `DELETE` | 删除证件活体检测记录，并从对象存储中清除其已保存的图像 |

    - [Document Liveness 对象](/verifik-zh/resources/the-document-liveness-object): 分数、概率、校准、质量警告、置信度和 forensicAnalysis 的完整逐字段参考。

    - [创建验证](/verifik-zh/resources/create-a-document-liveness): 参考 cURL、Node.js、Python、PHP 和 Go 示例及完整错误代码，运行正式或沙盒活体检测。

    - [获取验证](/verifik-zh/resources/retrieve-a-document-liveness): 通过 24 位 ID 获取单条验证，限定在租户范围内，并提供限时预签名图像 URL。

    - [列出所有验证](/verifik-zh/resources/list-all-document-liveness): 查询历史验证，支持分页、状态/判定结果筛选以及可选的关联数据展开。

    - [删除验证](/verifik-zh/resources/delete-a-document-liveness): 永久删除记录，并自动从私有存储中移除所有已保存的证件图像。

    - [配合 Verifik MCP 使用](/verifik-zh/ai/mcp): 调用前，可通过 verifik_get_feature 安全查看 document-liveness 的输入项及您账户对应的套餐定价。

## 真实响应示例

以下是启用全部四条流水线并设置 `includeForensicReport: true` 时，`POST /v2/document-liveness` 返回的真实 `200 OK` 载荷节选：

```json
{
  "id": "DL9X2",
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "isLive": true,
    "aggregatedScore": 0.7764,
    "chargesCount": 4,
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "aggregateWarnings": [],
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": {
      "summary": "Document surface exhibits natural physical card texture, consistent typography, and an intact portrait region with no signs of screen replay or digital tampering.",
      "suspiciousRegions": [],
      "visualIndicators": [
        "Natural paper/polycarbonate specular reflections",
        "Consistent typography and baseline alignment across fields"
      ],
      "recommendation": "APPROVE"
    }
  },
  "signature": {
    "dateTime": "December 8, 2026 5:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```
