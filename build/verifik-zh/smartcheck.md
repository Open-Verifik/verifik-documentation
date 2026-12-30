# SmartCheck

> 按国家搜索并测试 Verifik 当前的验证目录，涵盖身份、企业、车辆、驾驶员、背景、法律、医疗和投票。
> Canonical docs: https://docs.verifik.co/verifik-zh/smartcheck/

**SmartCheck 是 Verifik 的验证目录。** 搜索官方数据源，查看必填字段，在 Smart-Agent 中测试端点，并通过 REST、SmartBatch、SmartReports 或 MCP 使用同一服务。

    **试用目录**
    打开 SmartCheck API Playground，选择一个端点，并使用您账户的凭证进行测试。

  [打开 SmartCheck →](https://ai.verifik.co/postman)

## 一个目录，四种使用方式

    - [SmartCheck](https://ai.verifik.co/postman): 在 SmartCheck API Playground 中搜索、筛选、测试和查看各个验证 API。

    - [REST API](/verifik-zh/api-reference/overview): 了解托管流程、240 多个有文档的国家端点、SmartBatch 和管理 API。

    - [SmartBatch](/verifik-zh/smart-batch): 通过文件或 API 运行重复检查，串联相互依赖的查询，并异步处理。

    - [Verifik MCP](/verifik-zh/ai/mcp): 让 Claude、Cursor、VS Code 和其他 MCP 客户端安全地发现您账户可用的端点。

## SmartCheck 的覆盖范围

- **身份：** 国民身份证、外国居民证件、税号、专业执照和医务人员登记。
- **企业：** 工商登记、税号、破产、制裁以及受益所有权相关查询。
- **车辆：** 登记、车牌、VIN、保险、技术检验、被盗车辆和运输记录。
- **背景：** 犯罪记录、PEP 筛查、制裁、观察名单、警方、法院和合规数据源。
- **专业记录：** 法律、投票、医疗、金融、驾驶员、证书和通信检查。

## 如何使用目录端点

1. 选择国家和验证类型。
2. 打开端点指南，查看所需的证件类型和输入字段。
3. 在 [Smart-Agent 的 Settings → API Keys](https://ai.verifik.co/settings/api-key) 中创建或重复使用令牌。
4. 在 [SmartCheck API Playground](https://ai.verifik.co/postman) 或 [SmartCheck AI Chat](https://ai.verifik.co/chat) 中交互式运行检查。
5. 从后端使用文档中的 REST 路由，或连接 MCP，在智能体协助下进行探索。
6. 上线之前，请检查响应结构、错误、价格信息以及各数据源的限制。

> **TIP: 始终保持最新的目录**
覆盖范围表在构建文档时根据主菜单生成。新的国家端点会自动显示在此处。
