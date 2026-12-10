# 交互式演示与模拟器

> 在浏览器中直接运行真实 Verifik API 请求、校准证件防伪检测阈值、探索 SmartCheck 国家覆盖目录，并预览 SmartEnroll、SmartAccess 与 SmartReports 工作流。
> Canonical docs: https://docs.verifik.co/verifik-zh/demos/

在编写第一行集成代码前，直接在浏览器中运行 **真实 Verifik API 请求**。只需连接一次 `ai.verifik.co` 会话（或免令牌免费体验哥伦比亚身份证脱敏预览），即可同时在模拟与实时模式下测试证件防伪检测与认证 JSON 响应。

---

## 证件防伪检测校准实验室（模拟 & 实时）

在 **模拟实验室 (0 额度)** 中体验 `SOFT`（`0.35`）、`REGULAR`（`0.50`）、`HARD`（`0.70`）阈值变化，或切换至 **实时 API (真实调用)** 上传证件照片直接运行 `POST /v2/document-liveness`。

---

## 产品流程导览

    - [SmartEnroll](/verifik-zh/smartenroll/): 在单一托管流程中整合邮箱/短信 OTP、证件 OCR、证件防伪检测、iBeta Level 2 人脸活体与官方数据源核验。

    - [SmartAccess](/verifik-zh/smartaccess/): 提供 FIDO2/WebAuthn 通行密钥、ES256 JWKS 标准 OAuth 2.0/OIDC、TOTP MFA、生物识别阶梯验证与 HumanID 登录。

    - [SmartReports](/verifik-zh/smart-reports/run-a-smart-report/): 通过一次 POST /v2/smart-reports/run 调用完成多步核验、风险评分、HTML/PDF 报告渲染及邮件投递。

### Smart-Agent 与 MCP 在线测试

    - [SmartCheck API Playground](https://ai.verifik.co/postman): 在 Smart-Agent 中在线测试单个 SmartCheck 接口并查看真实官方数据响应。

    - [在线生物识别与 HumanID 演示](https://ai.verifik.co/smart-enroll/demos): 在 Smart-Agent 中实时体验 iBeta Level 2 静默人脸活体、1:1 比对、1:N 搜索与零知识 HumanID。

    - [Verifik MCP](/verifik-zh/ai/mcp/): 将 Cursor、Claude Code 或 VS Code 连接至 https://mcp.verifik.co/mcp，零额度消耗探索接口架构。

---

## SmartCheck 实时国家覆盖目录
