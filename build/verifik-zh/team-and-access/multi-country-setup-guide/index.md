# 多国与多部门企业设置

> 企业分步指南：成本中心（CECO）、分层 Sub-Teams、国家经理、隔离的文档创建者、签名 PDF 链接、月度 CECO 对账单和 MCP 自动化。
> Canonical docs: https://docs.verifik.co/verifik-zh/team-and-access/multi-country-setup-guide/

本指南介绍如何配置拥有多个国家或业务单元（例如哥伦比亚、墨西哥、秘鲁和智利）并共用一个 Verifik 计费账户的组织，实现严格的 PII 隔离、预算控制、签名报告共享以及按成本中心（CECO）的月度财务对账。

---

## 第 1 步：按国家或单元创建成本中心（CECO）

为每个会计分类创建成本中心（`POST /v2/cost-centers`）：

#### cURL

```bash
curl -X POST https://api.verifik.co/v2/cost-centers \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "code": "CO-OPS",
    "name": "Colombia Driver Operations",
    "country": "CO"
  }'
```

#### JavaScript

```javascript
for (const ceco of [
  { code: "CO-OPS", name: "Colombia Driver Operations", country: "CO" },
  { code: "MX-OPS", name: "Mexico Driver Operations", country: "MX" },
  { code: "PE-OPS", name: "Peru Driver Operations", country: "PE" },
]) {
  await fetch("https://api.verifik.co/v2/cost-centers", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OWNER_JWT}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(ceco),
  });
}
```

---

## 第 2 步：构建区域与国家 Sub-Team 层级

1. 可选择创建区域上级团队（`LATAM Regional`），使拥有 `team_manager` 角色的区域负责人可同时管理所有下属国家。
2. 创建国家下级团队，并设置 `parentTeam`、`defaultCostCenter`、`allowedCostCenters`、`enforceCostCenter: true` 和 `monthlyBudget`。

```bash
# 1. Parent regional team
curl -X POST https://api.verifik.co/v2/teams \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "LATAM Regional",
    "color": "indigo",
    "description": "Umbrella team for Latin America operations"
  }'

# 2. Country child team locked to CO-OPS with $1,500/mo hard budget
curl -X POST https://api.verifik.co/v2/teams \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Colombia Ops",
    "color": "emerald",
    "parentTeam": "<LATAM_TEAM_ID>",
    "defaultCostCenter": "<CO_OPS_CECO_ID>",
    "allowedCostCenters": ["<CO_OPS_CECO_ID>"],
    "enforceCostCenter": true,
    "monthlyBudget": 1500,
    "budgetEnforcement": "hard"
  }'
```

---

## 步骤 3：启用严格隔离并发布共享蓝图

在 **Team & Access → Access Policy** 中或通过 `PUT /v2/client-settings/:id` 更新工作区的访问策略：

```bash
curl -X PUT https://api.verifik.co/v2/client-settings/<CLIENT_SETTINGS_ID> \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "staffAccessPolicy": {
      "teamScopedVisibility": true,
      "requireTeamApiKeys": true
    }
  }'
```

- 将中央报告蓝图（`SmartReportTemplates`、`BatchConfigurations`、`Projects`、`ProjectFlows`）标记为工作区共享，让每个国家都能执行同一蓝图，无需复制定义：

```bash
curl -X POST https://api.verifik.co/v2/teams/<TEMPLATE_TEAM_ID>/assign \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "resourceType": "smartReportTemplates",
    "ids": ["<TEMPLATE_ID_1>", "<TEMPLATE_ID_2>"],
    "visibility": "workspace"
  }'
```

> **CAUTION: 在生产环境启用 `requireTeamApiKeys` 之前**
在切换为 `requireTeamApiKeys: true` **之前**，请为每个服务器到服务器的服务签发并部署子团队 API 密钥。一旦开始强制执行，不含 `teamId` 声明的旧版客户端 API 密钥会立即收到 `403 team_api_key_required`。

---

## 步骤 4：添加经理、审计员和文档设计者

- **国家/区域负责人（`team_manager`）**：使用 `"role": "team_manager"` 和 `"team": ""`（或 `""`）邀请。他们可以在自己的子树内邀请操作员、调整下级团队和预算、批准访问请求、导出 CECO 对账单，并查看本团队的审计日志。
- **跨国审核人员（`additionalTeams`）**：在 `POST /v2/staff` 或 `PUT /v2/staff/:id` 中传入 `"additionalTeams": ["", ""]`，即可让后备负责人或区域审计员查看多个国家，而无需授予 `team.readAll`。
- **模板设计者（`report_builder`）**：分配 `"role": "report_builder"`，让模板工程师维护 PDF 版式和批处理预设，同时完全无法访问执行结果、申请人个人信息或 API 密钥。

---

## 步骤 5：通过签名链接安全分享生成的 PDF

当合规或运营团队需要对外分享单份报告 PDF 而不暴露长期有效的 Bearer 令牌时，可签发短期有效的 HMAC 签名 URL（`ttlSeconds` 上限为 `86400` / 24 小时）：

```bash
curl -X POST https://api.verifik.co/v2/smart-reports/<REPORT_ID>/signed-link \
  -H "Authorization: Bearer $STAFF_OR_OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "ttlSeconds": 3600,
    "rowIndex": 0
  }'
```

任何持有返回的签名 `url` 的人都可以在过期前下载该 PDF；过期或被篡改的签名会返回 `401` / `403`。不带 `sig` / `exp` 的普通 `GET /v2/smart-reports/:id/download` 请求仍执行标准的 Bearer JWT + RBAC 认证。

---

## 步骤 6：导出按 CECO 的月度财务对账单

按**成本中心 + 子团队**分组核对所有 API 请求支出和计量的 SmartReport 额度（包括每个 CECO 的前 5 个接口），不消耗额度：

#### cURL

```bash
# JSON breakdown
curl -X GET "https://api.verifik.co/v2/usage/cost-center-statement?period=2026-11&format=json" \
  -H "Authorization: Bearer $FINANCE_OR_MANAGER_JWT"

# Multi-sheet Excel workbook (CECO Statement + Top Endpoints)
curl -L -X GET "https://api.verifik.co/v2/usage/cost-center-statement?period=2026-11&format=xlsx" \
  -H "Authorization: Bearer $FINANCE_OR_MANAGER_JWT" \
  -o verifik-ceco-2026-11.xlsx
```

#### JavaScript

```javascript
const url = new URL("https://api.verifik.co/v2/usage/cost-center-statement");
url.searchParams.set("period", "2026-11");
url.searchParams.set("format", "json");

const res = await fetch(url, {
  headers: { Authorization: `Bearer ${process.env.FINANCE_OR_MANAGER_JWT}` },
});

const { data } = await res.json();
console.log("Total spend USD:", data.totals.totalSpendUsd);
console.table(data.rows);
```

JSON 输出示例：

```json
{
  "data": {
    "period": "2026-11",
    "totals": {
      "apiRequests": 18420,
      "apiSpendUsd": 921.5,
      "smartReportCreditsUsd": 142.25,
      "totalSpendUsd": 1063.75
    },
    "rows": [
      {
        "costCenterCode": "CO-OPS",
        "teamName": "Colombia Ops",
        "apiRequests": 12100,
        "apiSpendUsd": 605.0,
        "smartReportCreditsUsd": 95.0,
        "totalSpendUsd": 700.0,
        "topEndpoints": [
          { "endpoint": "/v2/co/cedula", "requests": 8400, "spendUsd": 420.0 }
        ]
      }
    ]
  }
}
```

您也可以在 Smart-Agent 门户的 [Settings → Usage Report](https://ai.verifik.co/settings/usage-report) 中直观地查看并导出月度 CECO 对账单。

---

## 企业部署最佳实践清单

1. 在通过 `POST /v2/teams/:id/assign` 整理资源期间，**先创建 CECO 和子团队**（`teamScopedVisibility` 关闭）。
2. 为每个服务**签发子团队 API 密钥**，并在 `GET /v2/usage/cost-center-statement?format=json` 中核实 CECO 归属。
3. 通过 `GET /v2/staff/me/permissions` 和 `GET /v2/staff-audit-logs` **核实角色分配和审计记录**。
4. **启用 `teamScopedVisibility: true`**，验证跨国隔离；当自动化任务中不再有活跃的旧版客户端密钥时，最后启用 **`requireTeamApiKeys: true`**。

---

## 通过 MCP 自动化设置（`https://ai.verifik.co/mcp`）

AI 编码和运维助手（Claude、Cursor、Gemini）可通过 Verifik 的 MCP 服务器，使用 **24 个专用 Team/RBAC 工具**直接搭建完整层级、签发团队 API 密钥、查看审计日志、创建签名链接并下载 CECO 对账单。客户端设置和完整工具目录请参阅 [API、完整权限矩阵与 MCP 参考](/verifik-zh/team-and-access/api-and-permissions-reference#ai-agent--mcp-integration)。
