# 交互式演示与模拟器

> 在浏览器中体验 Verifik 证件防伪检测阈值校准、探索 SmartCheck 国家覆盖目录，并预览 SmartEnroll、SmartAccess 与 SmartReports 工作流。
> Canonical docs: https://docs.verifik.co/verifik-zh/demos/

在编写第一行集成代码前，直接在浏览器中测试 Verifik 的验证逻辑、校准阈值与签名认证 JSON 响应。

## 证件防伪检测校准实验室

---

## 产品流程导览

    - [SmartEnroll](/verifik-zh/smartenroll/): Email/phone OTP, ID OCR, Document Liveness, iBeta Level 2 Face PAD, and official registry checks in one hosted flow.

    - [SmartAccess](/verifik-zh/smartaccess/): FIDO2/WebAuthn Passkeys, OAuth 2.0 / OIDC with ES256 JWKS, TOTP MFA, biometric step-up, and HumanID login.

    - [SmartReports](/verifik-zh/smart-reports/run-a-smart-report/): Multi-step verification presets, risk scoring, HTML/PDF dossiers, and email delivery via POST /v2/smart-reports/run.

### Smart-Agent 与 MCP 在线测试

    - [SmartCheck API Playground](https://ai.verifik.co/postman): Test live SmartCheck endpoints and inspect real registry payloads in Smart-Agent.

    - [在线生物识别与 HumanID 演示](https://ai.verifik.co/smart-enroll/demos): 在 Smart-Agent 中实时体验 iBeta Level 2 静默人脸活体、1:1 比对、1:N 搜索与零知识 HumanID。

    - [Verifik MCP](/verifik-zh/ai/mcp/): Connect Cursor, Claude Code, or VS Code to https://mcp.verifik.co/mcp with zero-cost schema discovery.

---

## SmartCheck 实时国家覆盖目录
