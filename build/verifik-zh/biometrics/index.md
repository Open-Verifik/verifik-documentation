# 生物识别、HumanID、证件防伪检测与 OCR

> 集零知识 HumanID、iBeta Level 2 人脸生物识别、证件活体防伪检测（PAD）与 SmartScan OCR 于一体，并提供完整 CRUD API 的端到端反欺诈栈。

> Canonical docs: https://docs.verifik.co/verifik-zh/biometrics/
const palettes = {
    GET: { accent: "#10b981", bg: "rgba(16, 185, 129, 0.14)", border: "rgba(16, 185, 129, 0.34)" },
    POST: { accent: "#3b82f6", bg: "rgba(59, 130, 246, 0.14)", border: "rgba(59, 130, 246, 0.34)" },
    PUT: { accent: "#f59e0b", bg: "rgba(245, 158, 11, 0.14)", border: "rgba(245, 158, 11, 0.36)" },
    DELETE: { accent: "#ef4444", bg: "rgba(239, 68, 68, 0.14)", border: "rgba(239, 68, 68, 0.34)" },
    GUIDE: { accent: "#8b5cf6", bg: "rgba(139, 92, 246, 0.14)", border: "rgba(139, 92, 246, 0.34)" },
    OBJECT: { accent: "#64748b", bg: "rgba(100, 116, 139, 0.14)", border: "rgba(100, 116, 139, 0.32)" },
  };
  const pal = palettes[kind] || palettes.GET;
  return (

      {kind}

  );
};

- Base URL: https://api.verifik.co | Header: Authorization: Bearer  (server-side only)
- Layer 1 (HumanID & Face): POST /v2/face-recognition/liveness, /compare-with-liveness, /search, /v2/human-id/encrypt|decrypt, Persons/Collections/Biometric Validations CRUD
- Layer 2 (Document Liveness): POST /v2/document-liveness (SOFT 0.35 / REGULAR 0.50 / HARD 0.70, includeForensicReport with no separate charge, credits returned if the source can't be reached (4xx/503/timeout)) + GET/DELETE
- Layer 3 (OCR): POST /v3/ocr/scan-studio, POST /v2/ocr/scan-agent, POST /v2/ocr/scan-prompt (+ template CRUD) + Document Validations CRUD
- Inspect schemas & credit costs free via Verifik MCP (verifik_list_catalog -> verifik_get_feature at https://mcp.verifik.co/mcp) before live calls.`;

# 生物识别、HumanID、证件防伪检测与 OCR

将零知识 **HumanID 与 iBeta Level 2 人脸生物识别**、**4 通道证件防伪检测（Document Liveness）** 以及 **SmartScan OCR** 与完整 CRUD 生命周期 API 融为一体，全面拦截翻拍攻击、深度伪造、人像替换与合成证件。

    - [HumanID 与人脸生物识别](/verifik-zh/biometrics/humanauthn/): 零知识 HumanAuthn 人脸证明（不存储生物模板）、iBeta Level 2 静默人脸活体、1:1 比对、1:N 去重检索，以及 Persons、Collections 与 Biometric Validations 完整 CRUD。

    - [证件防伪检测 (Document Liveness)](/verifik-zh/resources/document-liveness/): 通过 SOFT/REGULAR/HARD 独立阈值、可选 AI 取证报告（无额外费用）及无法查询数据源时退还额度，精准识别屏幕翻拍、纸质复印件、人像替换与数字篡改。

    - [证件扫描与 OCR (SmartScan)](/verifik-zh/ocr-engines/scan-studio/): 通过 Scan Studio v3、Scan Agent 与 Scan Prompt 提取标准化证件字段、MRZ 与哥伦比亚 PDF417 防伪条码，并配套完整 Document Validations CRUD。

---

## 为什么团队会组合使用这三层？

欺诈团伙很少只依赖单一攻击手段。将 OCR、证件防伪检测与人脸生物识别协同运行，可闭合从采集到持续认证的每一处安全缺口。

| 防御层 | 拦截的攻击向量 | 核心保障 |
| :--- | :--- | :--- |
| **1. HumanID 与人脸生物识别** | 自拍翻拍、打印面具、视频回放、冒名顶替、批量养号以及生物特征库泄露风险 | **iBeta Level 2** 单帧静默 PAD (`ISO 30107 L1/L2`)、1:1/1:N 比对，以及零中心化模板存储的 **零知识 HumanID** |
| **2. 证件防伪检测 (Document Liveness)** | 手机/显示器翻拍、彩色复印件、物理贴换或 PS 替换人像、文字数字篡改 | 独立 `SOFT` (`0.35`) / `REGULAR` (`0.50`) / `HARD` (`0.70`) 阈值、**AI 取证报告**（无额外费用），无法查询数据源时（`4xx`/`503`/超时）**退还额度** |
| **3. 证件扫描与 OCR** | 手动录入错误、正面文字与背面条码不一致、日期与证件类型不规范 | 精调 **Scan Studio v3**、带 PDF417 条码核验的 **Scan Agent**、灵活 **Scan Prompt** 模板及完整 `DocumentValidation` CRUD |

### 端到端反欺诈验证流水线

```mermaid
flowchart LR
  A["1. 采集: 证件正反面 + 实时自拍"] --> B["2. SmartScan OCR: Scan Studio v3 / Scan Agent"]
  B["2. SmartScan OCR: Scan Studio v3 / Scan Agent"] --> C["3. 证件防伪检测: 4 通道 PAD + AI 取证分析"]
  C["3. 证件防伪检测: 4 通道 PAD + AI 取证分析"] --> D["4. 人脸生物识别: iBeta L2 PAD + 1:1 / 1:N 比对"]
  D["4. 人脸生物识别: iBeta L2 PAD + 1:1 / 1:N 比对"] --> E["5. HumanID / 已验证身份"]
```

---

## 第 1 层 — HumanID 与人脸生物识别

### HumanID / HumanAuthn（零知识人脸证明）

| 方法 | 接口 / 指南 | 资源 |
| :--- | :--- | :--- |
|  | HumanAuthn 概述 | [HumanAuthn 概述](/verifik-zh/biometrics/humanauthn/) |
|  | HumanAuthn 与 UR Codes 对比 | [HumanAuthn 与 UR Codes 对比](/verifik-zh/biometrics/humanauthn-vs-ur-codes/) |
|  | `POST /v2/human-id/encrypt` | [Encrypt HumanID](/verifik-zh/biometrics/humanID-encrypt/) |
|  | `POST /v2/human-id/encrypt-qr-code` | [加密 HumanID 二维码](/verifik-zh/biometrics/humanID-encrypt-qr-code/) |
|  | `POST /v2/human-id/decrypt` | [Decrypt HumanID](/verifik-zh/biometrics/humanID-decrypt/) |
|  | `POST /v2/human-id/preview` | [Preview HumanID](/verifik-zh/biometrics/humanID-preview/) |

### 人脸活体、1:1 比对与 1:N 检索

| 方法 | 接口 / 指南 | 资源 |
| :--- | :--- | :--- |
|  | Capture Rules | [人脸图像要求](/verifik-zh/biometrics/face-image-requirements/) |
|  | `POST /v2/face-recognition/liveness` | [人脸活体检测](/verifik-zh/biometrics/liveness/) |
|  | `POST /v2/face-recognition/liveness-score` | [人脸活体检测分数](/verifik-zh/biometrics/liveness-score/) |
|  | `POST /v2/face-recognition/compare` | [人脸比对（1:1）](/verifik-zh/biometrics/compare/) |
|  | `POST /v2/face-recognition/compare-live` | [实时人脸比对](/verifik-zh/biometrics/compare-live/) |
|  | `POST /v2/face-recognition/compare-with-liveness` | [带活体检测的比对](/verifik-zh/biometrics/compare-with-liveness/) |
|  | `POST /v2/face-recognition/search` | [人脸搜索（1:N）](/verifik-zh/biometrics/search/) |
|  | `POST /v2/face-recognition/search-live-face` | [Search Live Face](/verifik-zh/biometrics/search-live-face/) |
|  | `POST /v2/face-recognition/search-active-user` | [搜索活跃用户](/verifik-zh/biometrics/search-active-user/) |
|  | `POST /v2/face-recognition/search/crops` | [搜索人脸裁剪图](/verifik-zh/biometrics/search-crops/) |
|  | `POST /v2/face-recognition/verify` | [核验人脸](/verifik-zh/biometrics/verify-face/) |
|  | `POST /v2/face-recognition/face-validation` | [人脸验证](/verifik-zh/biometrics/face-validation/) |

### 人员 CRUD

| 方法 | Endpoint | 资源 |
| :--- | :--- | :--- |
|  | 概述 | [Persons](/verifik-zh/resources/persons/) |
|  | 模式 | [Person 对象](/verifik-zh/resources/the-person-object/) |
|  | `POST /v2/face-recognition/persons` | [创建人员](/verifik-zh/resources/create-a-person/) |
|  | `POST /v2/face-recognition/persons/search-live-face` | [通过活体检测创建人员](/verifik-zh/resources/create-a-person-with-liveness/) |
|  | `GET /v2/face-recognition/persons/{id}` | [获取人员](/verifik-zh/resources/retrieve-a-person/) |
|  | `GET /v2/face-recognition/persons` | [列出所有人员](/verifik-zh/resources/list-all-persons/) |
|  | `GET /v2/face-recognition/persons/lookup` | [查找人员](/verifik-zh/resources/lookup-a-person/) |
|  | `PUT /v2/face-recognition/persons/{id}` | [更新人员](/verifik-zh/resources/persons/update-a-person/) |
|  | `DELETE /v2/face-recognition/persons/{id}` | [删除人员](/verifik-zh/resources/persons/delete-a-person/) |

### 集合 CRUD

| 方法 | Endpoint | 资源 |
| :--- | :--- | :--- |
|  | 模式 | [Collection 对象](/verifik-zh/resources/the-collection-object/) |
|  | `POST /v2/face-recognition/collections` | [创建集合](/verifik-zh/resources/create-a-collection/) |
|  | `GET /v2/face-recognition/collections/{id}` | [获取集合](/verifik-zh/resources/retrieve-a-collection/) |
|  | `GET /v2/face-recognition/collections` | [列出所有集合](/verifik-zh/resources/list-all-collections/) |
|  | `PUT /v2/face-recognition/collections/{id}` | [更新集合](/verifik-zh/resources/update-a-collection/) |
|  | `DELETE /v2/face-recognition/collections/{id}` | [删除集合](/verifik-zh/resources/delete-a-collection/) |

### 生物识别验证 CRUD

| 方法 | Endpoint | 资源 |
| :--- | :--- | :--- |
|  | 概述 | [Biometric Validations](/verifik-zh/resources/biometric-validations/) |
|  | 模式 | [生物识别验证对象](/verifik-zh/resources/the-biometric-validation-object/) |
|  | `POST /v2/biometric-validations` | [创建生物识别验证](/verifik-zh/resources/create-a-biometric-validation/) |
|  | `GET /v2/biometric-validations/{id}` | [获取生物识别验证](/verifik-zh/resources/retrieve-a-biometric-validation/) |
|  | `GET /v2/biometric-validations` | [列出所有生物识别验证](/verifik-zh/resources/list-all-biometric-validations/) |
|  | `PUT /v2/biometric-validations/{id}` | [更新生物识别验证](/verifik-zh/resources/update-a-biometric-validation/) |
|  | `DELETE /v2/biometric-validations/{id}` | [删除生物识别验证](/verifik-zh/resources/delete-a-biometric-validation/) |

---

## 第 2 层 — 证件防伪检测 (Document Liveness CRUD)

| 方法 | 接口 / 指南 | 资源 |
| :--- | :--- | :--- |
|  | 概述 | [Document Liveness](/verifik-zh/resources/document-liveness/) |
|  | Scoring & Forensics | [评分与取证分析](/verifik-zh/resources/document-liveness/scoring-and-forensics/) |
|  | 定价与可靠性 | [采集、定价与可靠性](/verifik-zh/resources/document-liveness/capture-pricing-and-reliability/) |
|  | 模式 | [证件活体检测对象](/verifik-zh/resources/the-document-liveness-object/) |
|  | `POST /v2/document-liveness` | [创建证件活体检测验证](/verifik-zh/resources/create-a-document-liveness/) |
|  | `GET /v2/document-liveness/{id}` | [获取证件活体检测验证](/verifik-zh/resources/retrieve-a-document-liveness/) |
|  | `GET /v2/document-liveness` | [列出所有证件活体检测验证](/verifik-zh/resources/list-all-document-liveness/) |
|  | `DELETE /v2/document-liveness/{id}` | [删除证件活体检测验证](/verifik-zh/resources/delete-a-document-liveness/) |

---

## 第 3 层 — 证件扫描与 OCR (SmartScan)

### OCR 引擎与 Scan Prompt 模板 CRUD

| 方法 | Endpoint | 资源 |
| :--- | :--- | :--- |
|  | `POST /v3/ocr/scan-studio` | [Scan Studio (OCR v3)](/verifik-zh/ocr-engines/scan-studio/) |
|  | `POST /v2/ocr/scan-agent` | [Scan Agent](/verifik-zh/ocr-engines/scan-agent/) |
|  | `POST /v2/ocr/scan-prompt` | [Scan Prompt](/verifik-zh/ocr-engines/scan-prompt/) |
|  | `POST /v2/ocr/scan-prompt/template` | [创建 Scan Prompt 模板](/verifik-zh/ocr-engines/scan-prompt/create-a-scan-prompt-template/) |
|  | `GET /v2/ocr/scan-prompt/templates` | [列出 Scan Prompt 模板](/verifik-zh/ocr-engines/scan-prompt/list-of-scan-prompt-templates/) |
|  | `PUT /v2/ocr/scan-prompt/template/{id}` | [更新 Scan Prompt 模板](/verifik-zh/ocr-engines/scan-prompt/update-a-scan-prompt-template/) |
|  | `DELETE /v2/ocr/scan-prompt/template/{id}` | [删除 Scan Prompt 模板](/verifik-zh/ocr-engines/scan-prompt/delete-a-scan-prompt-template/) |

### 证件验证 CRUD

| 方法 | Endpoint | 资源 |
| :--- | :--- | :--- |
|  | 概述 | [Document Validations](/verifik-zh/resources/document-validations/) |
|  | 模式 | [证件验证对象](/verifik-zh/resources/the-document-validation-object/) |
|  | `POST /v2/document-validations` | [创建证件验证](/verifik-zh/resources/create-a-document-validation/) |
|  | `POST /v2/document-validations/app-registration` | [Create an App Registration Document Validation](/verifik-zh/resources/app-registrations/create-an-app-registration-document-validation/) |
|  | `GET /v2/document-validations/{id}` | [获取证件验证](/verifik-zh/resources/retrieve-a-document-validation/) |
|  | `GET /v2/document-validations` | [列出所有证件验证](/verifik-zh/resources/list-all-document-validations/) |
|  | `PUT /v2/document-validations/{id}` | [更新证件验证](/verifik-zh/resources/update-a-document-validation/) |
|  | `PUT /v2/document-validations/{id}/validate` | [Create a Name Validation](/verifik-zh/resources/create-a-name-validation/) |
|  | `DELETE /v2/document-validations/{id}` | [删除证件验证](/verifik-zh/resources/delete-a-document-validation/) |

---

## AI 代理快速开始与交互式实验室

将下方提示词复制到 **Cursor**、**Claude Code**、**VS Code Copilot** 或 **Codex**，即可零幻觉脚手架式集成 3 层生物识别 + 证件防伪 + OCR 流水线。

    - [证件防伪检测校准实验室](/verifik-zh/demos/): 切换 4 个防伪检测通道与 SOFT/REGULAR/HARD 阈值，即时查看 AI 取证 JSON 响应。

    - [在线生物识别与 HumanID 演示](https://ai.verifik.co/smart-enroll/demos): 在 Smart-Agent 中实时体验 iBeta Level 2 静默人脸活体、1:1 比对、1:N 搜索与零知识 HumanID。

    - [在 IDE 中连接 Verifik MCP](/verifik-zh/ai/mcp/): 在消耗任何积分前，直接在 Cursor 或 Claude Code 中免费查询生物识别、防伪与 OCR 接口 Schema 与计费。
