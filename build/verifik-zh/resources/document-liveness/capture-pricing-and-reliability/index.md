# 采集指南、定价、沙盒与可靠性

> 证件活体检测的图像输入规则、拍摄体验最佳实践、质量提示警告、各套餐定价、沙盒模式测试、25 秒快速失败保证以及数据保留。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/document-liveness/capture-pricing-and-reliability/

您的工程、产品和合规团队配置证件活体检测所需的全部信息，助您实现高通过率、可预测的计费和稳健的生产表现。

---

## 1. 图像输入要求与预处理

| 规则 | 规格 | 违反时的错误 |
| :--- | :--- | :--- |
| **输入类型** | 原始 Base64 字符串、`data:image/...;base64,...` 数据 URI，或白名单内的 Verifik HTTPS URL（`cdn.verifik.co`、`storage.verifik.co`、Verifik DigitalOcean Spaces） | `400:invalid_image_url`（为防范 SSRF，非白名单或非 HTTPS 的 URL 会被拒绝） |
| **支持的格式** | `JPEG`, `PNG`, `WebP`, `HEIC` / `HEIF` | `400:INVALID_IMAGE_FORMAT` |
| **最大载荷大小** | 解码后的原始图像字节 **`8 MB`** | `413:IMAGE_TOO_LARGE` |
| **分辨率处理** | 最长边 `<= 1536 px` 的图像会原样保留，以免摩尔纹、半色调和拼接细节变得模糊；更大的照片会自动缩小至 `<= 1536 px` | 自动处理 |
| **URL 下载超时** | 包含连接、响应头和完整响应体的 **10 秒**硬性上限（0 次重定向） | `400:image_fetch_failed` |

### 采集体验最佳实践

高质量采集可在保持高欺诈检出率的同时尽量减少误拒：

- 将证件放在平整、哑光且对比明显的表面上，并**占满画面的 65–85%**（避免在白色卡片后垫白纸）。
- **让 4 个角全部位于画面内**：边缘裁切过紧会触发 `DOCUMENT_CROPPED`，并遮住检测打印件所需的边缘厚度线索。
- **使用均匀的漫射光**：避免相机闪光灯直射肖像或全息图区域。
- **避免即时通讯应用压缩** — 请直接发送相机原始 JPEG，而不要使用 WhatsApp/Telegram 重新压缩的副本，后者会使微观纹理变模糊。
- **切勿指示用户拍摄显示器上的截图或 PDF**：屏幕翻拍检测正是专门为识别这种情况而校准的。

---

## 2. 提示性质量警告与忽略标志

除四项欺诈检查外，证件活体检测还会评估两项拍摄质量检查：

| 警告代码 | 含义 | 抑制标志 |
| :--- | :--- | :--- |
| `DOCUMENT_CROPPED` | 身份证件的一个或多个角/边缘似乎被切掉或裁切过紧 | `ignoreDocumentCroppedValidation: true` |
| `COLORLESS_DOCUMENT` | 图像看似单色/灰度（常见于黑白复印件或低饱和度扫描件） | `ignoreColourLessValidation: true` |
| `FORENSIC_REPORT_UNAVAILABLE` | 请求了 `includeForensicReport: true` 且活体检测判定成功，但取证报告步骤发生软失败（不影响请求） | 不适用（仅供参考） |

> **INFO: 警告仅供参考**
`DOCUMENT_CROPPED` 和 `COLORLESS_DOCUMENT` 会出现在 `aggregateWarnings` 和各流水线的警告数组中，**但其本身不会使 `isLive` 变为 `false`**。您可以据此在界面中温和地提示重新拍摄，或为审核人员标记边缘情况。

---

## 3. 按证件和套餐定价

证件活体检测采用**每份证件统一价格**，涵盖全部四条验证流水线。您启用的每条流水线收取该价格的四分之一（`chargesCount` = `1` 至 `4`）。价格会根据您当前的 Verifik Smart 套餐自动调整：

| 套餐 | 每份证件价格 | 1 项检测 | 2 项检测 | 3 项检测 | 全部 4 项检测 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **按量付费（标价）** | `$0.24` | `$0.06` | `$0.12` | `$0.18` | `$0.24` |
| **SmartBasic** *（月付 / 年付）* | `$0.19` | `$0.0475` | `$0.095` | `$0.1425` | `$0.19` |
| **SmartPlus** *（月付 / 年付）* | `$0.14` | `$0.035` | `$0.07` | `$0.105` | `$0.14` |
| **SmartBusiness** *（月付 / 年付）* | `$0.09` | `$0.0225` | `$0.045` | `$0.0675` | `$0.09` |
| **SmartEnterprise** *（月付 / 年付）* | `$0.04` | `$0.01` | `$0.02` | `$0.03` | `$0.04` |

### 计费规则

- **`includeForensicReport: true` 不单独收费**：您只需为启用的流水线付费。
- **预先余额检查**：在运行评估之前，即使您启用的流水线较少，API 也会核实您的账户额度（以及适用的子团队预算上限）是否足以支付一份完整证件的价格。您只需为启用的流水线付费。若余额不足，将立即以 `409:insufficient_credits` 拒绝（收取 `$0`）。
- **检查无法运行时退还额度**：如果 Verifik 无法查询主数据源（例如 `503` 或 25 秒超时），或请求在到达数据源之前被拒绝（`400`、`409`、`413`、`422`），额度将被退还，因此该次调用费用为 `$0`。一旦已向数据源请求检查，则会扣除额度。
- **至少需要一条流水线**：如果将四个 `validate*` 布尔值全部设为 `false` 调用此接口，将返回 `409:At least one validation must be selected`。

---

## 4. 沙盒模式（零成本集成测试）

当您的账户或令牌处于**沙盒模式**（`sandboxMode` / `mode: "sandbox"`）时，`POST /v2/document-liveness` 会跳过实际处理，直接返回确定性结果：

- **扣除额度 `$0.00`** — 无需余额，也不会创建额度账目记录。
- **不写入数据库或对象存储** — 不保存 `DocumentLiveness` 文档，也不上传图像。
- **完全符合接口约定** — 返回逼真的 `200 OK` 分数、校准值、`chargesCount`、`decisionConfidence`、`rawResponse.sandbox: true`，并在传入 `includeForensicReport: true` 时返回完整的结构化 `forensicAnalysis` 载荷。
- 仍会校验必填参数（`image`、至少一个 `validate*` 标志，以及提供 HTTP/HTTPS URL 时的白名单 URL 格式），以便您的 CI 测试发现真正的集成缺陷。

---

## 5. 延迟、快速失败上限与重试策略

证件活体检测强制执行严格的实际耗时上限，因此上游服务性能下降时，绝不会让您的结账或 onboarding 页面停滞：

| 指标 / 上限 | 值 | 行为 |
| :--- | :--- | :--- |
| **典型延迟（仅判定）** | `~0.5–1.5 s` | 在一次请求中评估所有已启用的流水线 |
| **典型延迟（含取证报告）** | `~5.0–6.5 s` | 先进行判定调用，再执行结构化取证分析 |
| **图像 URL 获取上限** | `10 s` 强制中止 | 涵盖连接、响应头以及缓慢传输的响应体 |
| **端到端检查时限** | 硬性上限 `25 s` | 远低于边缘代理的超时时间；会以 `503:document_liveness_unavailable` 明确失败 |
| **客户端断连保护** | 立即中止 | 如果您的客户端在完成前关闭 HTTP 连接，则不会保存记录，也不会扣除额度 |

### 推荐的客户端重试策略

- 遇到 `503`（`document_liveness_unavailable`）时，请使用带抖动的指数退避**重试**（例如在 1 秒 / 3 秒后重试 1–2 次）。由于失败的调用从不计费，重试 `503` 不会造成重复扣费。
- 遇到 `400`、`401`、`403`、`409`、`413` 或 `422` 时**请勿重试**，请先修正输入、图像大小、令牌或额度余额。
- 请将 HTTP 客户端超时时间设置为：标准检查至少 **`15 s`**，使用 `includeForensicReport: true` 时至少 **`30 s`**。

---

## 6. 隐私、数据保留与图像存储

- **`saveImage: false`（默认）**：证件图像仅在内存中分析，**绝不会上传**到对象存储。
- **`saveImage: true`**：图像**仅在评估成功后**才会上传到私有对象存储（避免出错时遗留个人身份信息），并受您账户的[数据保留](/verifik-zh/smartenroll/data-retention)策略约束。
- **私有预签名 URL**：已存储的 `imageUrl` 值会在 `GET /v2/document-liveness` 和 `GET /v2/document-liveness/{id}` 中以限时预签名 URL 的形式提供。
- **删除权**：调用 [`DELETE /v2/document-liveness/{id}`](/verifik-zh/resources/delete-a-document-liveness) 会同时删除数据库记录及其在存储中的图像对象。
- **租户与 RBAC 隔离**：记录严格限定于其所属客户端（或活动流程的 `appRegistration`）。员工需具备 `document-liveness` / SmartEnroll / SmartCheck 权限才能执行检查。

---

## 7. 通过 AI 智能体（MCP）使用证件活体检测

Verifik 的托管 MCP 服务器（`https://mcp.verifik.co/mcp`，支持 OAuth 2.1 或 Bearer 认证）和本地包（`npx -y @verifik/mcp`）提供精选的证件活体检测工具，具备完整的模式校验和账户级定价元数据：

- **`verifik_document_liveness`**：运行证件活体检测，支持规范的 `screenReplayCalibration`、各流水线校准（`printedCopyCalibration`、`portraitSubstitutionCalibration`、`digitalManipulationCalibration`）、质量标志（`ignoreDocumentCroppedValidation`、`ignoreColourLessValidation`）、`saveImage`、可选的 `includeForensicReport`，以及用于对现有 SmartScan 记录重新运行活体检测的 `documentValidationId`。
- **`verifik_list_document_liveness`**、**`verifik_get_document_liveness`** 和 **`verifik_delete_document_liveness`**：列出历史检查、查看详细分数/取证结果，或永久删除记录（`confirm: true`）。
- 请先免费调用 `verifik_account_status` 和 `verifik_get_feature`（`code: "document-liveness"`），确认您当前套餐的每份证件价格，并在执行正式调用前获得人工批准。

请参阅 [AI 与 MCP 设置指南](/verifik-zh/ai/mcp)，以连接 Antigravity、Cursor、Claude Code、VS Code 或 Zed。
