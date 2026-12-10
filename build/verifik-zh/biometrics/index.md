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

| Method | Endpoint / Guide | Resource |
| :--- | :--- | :--- |
|  | HumanAuthn Overview | [HumanAuthn Overview](/verifik-zh/biometrics/humanauthn/) |
|  | HumanAuthn vs UR Codes | [HumanAuthn vs UR Codes](/verifik-zh/biometrics/humanauthn-vs-ur-codes/) |
|  | `POST /v2/human-id/encrypt` | [Encrypt HumanID](/verifik-zh/biometrics/humanID-encrypt/) |
|  | `POST /v2/human-id/encrypt-qr-code` | [Encrypt HumanID QR Code](/verifik-zh/biometrics/humanID-encrypt-qr-code/) |
|  | `POST /v2/human-id/decrypt` | [Decrypt HumanID](/verifik-zh/biometrics/humanID-decrypt/) |
|  | `POST /v2/human-id/preview` | [Preview HumanID](/verifik-zh/biometrics/humanID-preview/) |

### 人脸活体、1:1 比对与 1:N 检索

| Method | Endpoint / Guide | Resource |
| :--- | :--- | :--- |
|  | Capture Rules | [Face Image Requirements](/verifik-zh/biometrics/face-image-requirements/) |
|  | `POST /v2/face-recognition/liveness` | [Face Liveness Detection](/verifik-zh/biometrics/liveness/) |
|  | `POST /v2/face-recognition/liveness-score` | [Face Liveness Score](/verifik-zh/biometrics/liveness-score/) |
|  | `POST /v2/face-recognition/compare` | [Compare Faces (1:1)](/verifik-zh/biometrics/compare/) |
|  | `POST /v2/face-recognition/compare-live` | [Compare Live Face](/verifik-zh/biometrics/compare-live/) |
|  | `POST /v2/face-recognition/compare-with-liveness` | [Compare with Liveness](/verifik-zh/biometrics/compare-with-liveness/) |
|  | `POST /v2/face-recognition/search` | [Search Faces (1:N)](/verifik-zh/biometrics/search/) |
|  | `POST /v2/face-recognition/search-live-face` | [Search Live Face](/verifik-zh/biometrics/search-live-face/) |
|  | `POST /v2/face-recognition/search-active-user` | [Search Active User](/verifik-zh/biometrics/search-active-user/) |
|  | `POST /v2/face-recognition/search/crops` | [Search Face Crops](/verifik-zh/biometrics/search-crops/) |
|  | `POST /v2/face-recognition/verify` | [Verify Face](/verifik-zh/biometrics/verify-face/) |
|  | `POST /v2/face-recognition/face-validation` | [Face Validation](/verifik-zh/biometrics/face-validation/) |

### Persons CRUD

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | Overview | [Persons](/verifik-zh/resources/persons/) |
|  | Schema | [The Person Object](/verifik-zh/resources/the-person-object/) |
|  | `POST /v2/face-recognition/persons` | [Create a Person](/verifik-zh/resources/create-a-person/) |
|  | `POST /v2/face-recognition/persons/search-live-face` | [Create a Person with Liveness](/verifik-zh/resources/create-a-person-with-liveness/) |
|  | `GET /v2/face-recognition/persons/{id}` | [Retrieve a Person](/verifik-zh/resources/retrieve-a-person/) |
|  | `GET /v2/face-recognition/persons` | [List All Persons](/verifik-zh/resources/list-all-persons/) |
|  | `GET /v2/face-recognition/persons/lookup` | [Lookup a Person](/verifik-zh/resources/lookup-a-person/) |
|  | `PUT /v2/face-recognition/persons/{id}` | [Update a Person](/verifik-zh/resources/persons/update-a-person/) |
|  | `DELETE /v2/face-recognition/persons/{id}` | [Delete a Person](/verifik-zh/resources/persons/delete-a-person/) |

### Collections CRUD

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | Schema | [The Collection Object](/verifik-zh/resources/the-collection-object/) |
|  | `POST /v2/face-recognition/collections` | [Create a Collection](/verifik-zh/resources/create-a-collection/) |
|  | `GET /v2/face-recognition/collections/{id}` | [Retrieve a Collection](/verifik-zh/resources/retrieve-a-collection/) |
|  | `GET /v2/face-recognition/collections` | [List All Collections](/verifik-zh/resources/list-all-collections/) |
|  | `PUT /v2/face-recognition/collections/{id}` | [Update a Collection](/verifik-zh/resources/update-a-collection/) |
|  | `DELETE /v2/face-recognition/collections/{id}` | [Delete a Collection](/verifik-zh/resources/delete-a-collection/) |

### Biometric Validations CRUD

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | Overview | [Biometric Validations](/verifik-zh/resources/biometric-validations/) |
|  | Schema | [The Biometric Validation Object](/verifik-zh/resources/the-biometric-validation-object/) |
|  | `POST /v2/biometric-validations` | [Create a Biometric Validation](/verifik-zh/resources/create-a-biometric-validation/) |
|  | `GET /v2/biometric-validations/{id}` | [Retrieve a Biometric Validation](/verifik-zh/resources/retrieve-a-biometric-validation/) |
|  | `GET /v2/biometric-validations` | [List All Biometric Validations](/verifik-zh/resources/list-all-biometric-validations/) |
|  | `PUT /v2/biometric-validations/{id}` | [更新生物识别验证](/verifik-zh/resources/update-a-biometric-validation/) |
|  | `DELETE /v2/biometric-validations/{id}` | [删除生物识别验证](/verifik-zh/resources/delete-a-biometric-validation/) |

---

## 第 2 层 — 证件防伪检测 (Document Liveness CRUD)

| Method | Endpoint / Guide | Resource |
| :--- | :--- | :--- |
|  | Overview | [Document Liveness](/verifik-zh/resources/document-liveness/) |
|  | Scoring & Forensics | [Scoring & Forensics](/verifik-zh/resources/document-liveness/scoring-and-forensics/) |
|  | Pricing & Reliability | [Capture, Pricing & Reliability](/verifik-zh/resources/document-liveness/capture-pricing-and-reliability/) |
|  | Schema | [The Document Liveness Object](/verifik-zh/resources/the-document-liveness-object/) |
|  | `POST /v2/document-liveness` | [Create a Document Liveness Validation](/verifik-zh/resources/create-a-document-liveness/) |
|  | `GET /v2/document-liveness/{id}` | [Retrieve a Document Liveness Validation](/verifik-zh/resources/retrieve-a-document-liveness/) |
|  | `GET /v2/document-liveness` | [List All Document Liveness Validations](/verifik-zh/resources/list-all-document-liveness/) |
|  | `DELETE /v2/document-liveness/{id}` | [Delete a Document Liveness Validation](/verifik-zh/resources/delete-a-document-liveness/) |

---

## 第 3 层 — 证件扫描与 OCR (SmartScan)

### OCR 引擎与 Scan Prompt 模板 CRUD

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | `POST /v3/ocr/scan-studio` | [Scan Studio (OCR v3)](/verifik-zh/ocr-engines/scan-studio/) |
|  | `POST /v2/ocr/scan-agent` | [Scan Agent](/verifik-zh/ocr-engines/scan-agent/) |
|  | `POST /v2/ocr/scan-prompt` | [Scan Prompt](/verifik-zh/ocr-engines/scan-prompt/) |
|  | `POST /v2/ocr/scan-prompt/template` | [创建 Scan Prompt 模板](/verifik-zh/ocr-engines/scan-prompt/create-a-scan-prompt-template/) |
|  | `GET /v2/ocr/scan-prompt/templates` | [List Scan Prompt Templates](/verifik-zh/ocr-engines/scan-prompt/list-of-scan-prompt-templates/) |
|  | `PUT /v2/ocr/scan-prompt/template/{id}` | [Update a Scan Prompt Template](/verifik-zh/ocr-engines/scan-prompt/update-a-scan-prompt-template/) |
|  | `DELETE /v2/ocr/scan-prompt/template/{id}` | [Delete a Scan Prompt Template](/verifik-zh/ocr-engines/scan-prompt/delete-a-scan-prompt-template/) |

### Document Validations CRUD

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | Overview | [Document Validations](/verifik-zh/resources/document-validations/) |
|  | Schema | [The Document Validation Object](/verifik-zh/resources/the-document-validation-object/) |
|  | `POST /v2/document-validations` | [创建证件验证](/verifik-zh/resources/create-a-document-validation/) |
|  | `POST /v2/document-validations/app-registration` | [Create an App Registration Document Validation](/verifik-zh/resources/app-registrations/create-an-app-registration-document-validation/) |
|  | `GET /v2/document-validations/{id}` | [Retrieve a Document Validation](/verifik-zh/resources/retrieve-a-document-validation/) |
|  | `GET /v2/document-validations` | [List All Document Validations](/verifik-zh/resources/list-all-document-validations/) |
|  | `PUT /v2/document-validations/{id}` | [Update a Document Validation](/verifik-zh/resources/update-a-document-validation/) |
|  | `PUT /v2/document-validations/{id}/validate` | [Create a Name Validation](/verifik-zh/resources/create-a-name-validation/) |
|  | `DELETE /v2/document-validations/{id}` | [Delete a Document Validation](/verifik-zh/resources/delete-a-document-validation/) |

---

## AI 代理快速开始与交互式实验室

将下方提示词复制到 **Cursor**、**Claude Code**、**VS Code Copilot** 或 **Codex**，即可零幻觉脚手架式集成 3 层生物识别 + 证件防伪 + OCR 流水线。

    - [证件防伪检测校准实验室](/verifik-zh/demos/): 切换 4 个防伪检测通道与 SOFT/REGULAR/HARD 阈值，即时查看 AI 取证 JSON 响应。

    - [在线生物识别与 HumanID 演示](https://ai.verifik.co/smart-enroll/demos): 在 Smart-Agent 中实时体验 iBeta Level 2 静默人脸活体、1:1 比对、1:N 搜索与零知识 HumanID。

    - [在 IDE 中连接 Verifik MCP](/verifik-zh/ai/mcp/): 在消耗任何积分前，直接在 Cursor 或 Claude Code 中免费查询生物识别、防伪与 OCR 接口 Schema 与计费。
