# 欢迎使用 Verifik

> Verifik 提供无代码身份验证，包括 KYC/KYB、生物识别认证、人脸识别和数据库查询。通过 API 或现成界面，快速安全地完成用户注册。
> Canonical docs: https://docs.verifik.co/verifik-zh/intro/

Verifik 是一个统一的验证平台，涵盖身份、企业、车辆、生物识别、背景调查、认证和报告。您可以从无代码的 Smart-Agent 门户开始，嵌入托管的验证流程，直接调用 REST API，或通过 MCP 将 Verifik 连接到您的编程智能体。

    **正在开发集成？**
    从 API 目录开始，通过 REST 或 MCP 完成第一个请求。

  [从 AI / MCP 开始 →](/verifik-zh/ai/mcp)

## 选择您需要的功能

如果需要已配置好的体验，请使用引导式产品。如果要把 Verifik 集成到自己的产品中，请使用 API 和 MCP。

    - [SmartCheck](/verifik-zh/smartcheck): 搜索 Verifik 的身份、KYB、车辆、专业资质和背景调查目录。一次运行一个数据源，查看结果并测试 API 参数。

    - [SmartEnroll](/verifik-zh/smartenroll): 创建带有您品牌的 KYC 注册流程，包含证件拍摄、OCR、证件活体检测、人脸生物识别、数据库验证、背景调查和审核流程。

    - [SmartAccess](/verifik-zh/smartaccess): 通过邮箱和手机 OTP、通行密钥、魔法链接、TOTP MFA、人脸认证、OIDC、会话和签名 Webhook 创建无密码登录。

    - [SmartScan](/verifik-zh/smart-scan): 通过 OCR、提示词扫描、智能体工作流、条码支持和可直接验证的结构化字段，采集并提取证件数据。

    - [SmartBatch](/verifik-zh/smart-batch): 通过文件或 API 批量运行目录查询，串联相互依赖的验证步骤，异步处理，并监控每一行的进度和费用。

    - [SmartReports](/verifik-zh/smart-reports): 将多来源的验证结果转换为带评分的 HTML/PDF 档案，支持可复用模板、验证评分、Webhook、邮件发送和无界面 API。

## 反欺诈与生物识别 API

    - [证件活体检测](/verifik-zh/resources/document-liveness): 一次 API 调用即可检测屏幕翻拍、打印件、照片替换和数字篡改，阈值可配置，并可选取证报告。

    - [生物识别与人脸活体检测](/verifik-zh/biometrics): 使用 iBeta 2 级被动式人脸活体检测、1:1 人脸比对、1:N 人脸搜索和零知识 HumanAuthn 证明。

## 开发者工具

    - [REST API 参考](/verifik-zh/api-reference/overview): 了解托管流程、240 多个有文档的国家端点、SmartBatch 与 SmartReports 编排、管理 API，以及可供 AI 使用的集成提示词。

    - [MCP 与 AI 智能体](/verifik-zh/ai/mcp): 为 Claude、Cursor、VS Code 和其他 MCP 客户端提供限定于您账户的实时目录，在任何消耗额度的调用之前安全地查看模式。

## 各产品如何配合

1. 在 [SmartCheck Playground](https://ai.verifik.co/postman) 中**查找并测试**身份、企业、车辆或背景数据源（在 [API Keys](https://ai.verifik.co/settings/api-key) 中管理密钥）。
2. 使用 [SmartEnroll](https://ai.verifik.co/smart-enroll/projects)、[SmartScan](https://ai.verifik.co/smart-enroll/smart-scan) 或 [SmartAccess](https://ai.verifik.co/smart-access/projects) **采集用户流程**。
3. 使用 [SmartBatch](https://ai.verifik.co/smart-reports/batch) **自动执行重复的验证**。
4. 使用 [SmartReports Builder](https://ai.verifik.co/smart-reports/builder)、验证评分和 [SmartMonitor Webhook](https://ai.verifik.co/smart-monitor/webhooks) **将结果转化为决策**。
5. 通过 REST、托管流程、SDK 或 MCP **集成全部功能**。

> **TIP: 选择起点**
如果要为个人或企业办理注册，请从 [SmartEnroll](/verifik-zh/smartenroll) 开始。如果要让用户登录，请从 [SmartAccess](/verifik-zh/smartaccess) 开始。如果通过代码集成，请从 [API 参考概览](/verifik-zh/api-reference/overview)或 [SmartCheck](/verifik-zh/smartcheck) 开始。
