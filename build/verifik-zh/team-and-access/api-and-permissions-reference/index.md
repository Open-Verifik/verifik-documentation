# API、权限矩阵与 MCP 参考

> 完整的 27 个模块 × 8 个角色 RBAC 权限矩阵、REST API 端点参考、结构化错误目录以及 24 个用于自动化访问控制的 MCP 工具。
> Canonical docs: https://docs.verifik.co/verifik-zh/team-and-access/api-and-permissions-reference/

本参考列出 Verifik Staff RBAC 与 Sub-Teams 的所有资源键、操作代码、REST API 端点、结构化错误响应和 MCP 工具。

---

## 操作代码说明

Verifik 在 **27 个资源**和 **10 个细粒度操作**范围内，按 `(resource, action)` 组合评估权限：

| Code | 操作键 | 含义 |
| --- | --- | --- |
| `R` | `read` | 查看控制台、记录、配置或日志 |
| `C` | `create` | 创建新记录、邀请、团队、预设或运行 |
| `U` | `update` | 编辑现有记录、模板、角色或团队策略 |
| `D` | `delete` | 删除记录、模板、团队或吊销 API 密钥 |
| `E` | `execute` | 触发付费实时查询、SmartScan、生物识别或 SmartBatch 运行 |
| `A` | `approve` | 批准/拒绝 KYC 档案、KYB 公司、告警或 JIT 访问请求 |
| `X` | `export` | 导出 CSV/XLSX 报告，生成/发送/下载 PDF，签发签名链接 |
| `K` | `manageKeys` | 生成/管理 API 密钥、Webhook 密钥或工作区密钥 |
| `L` | `readAll` | 在整个工作区绕过 Sub-Team 读取隔离（`teamScopedVisibility`） |
| `M` | `manageOwnTeam` | 管理所属/下级团队的成员、子团队、预算和 JIT 请求（`team_manager`） |

---

## 完整默认矩阵：27 个资源 × 8 个角色

每一列均与 Verifik 授权引擎中的 `DEFAULT_MATRIX_CODES` 一致：

| 分组 | 资源键 | 管理员 | 团队经理 | 合规 | 开发者 | 财务 | 操作员 | 文档设计者 | 查看者 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **首页** | `home` | `RU` | `RU` | `R` | `R` | `R` | `R` | `R` | `R` |
| **SmartCheck** | `smartCheckPlayground` | `RCUDE` | `RCUDE` | `RE` | `RCUDE` | — | `RCE` | — | — |
| **SmartCheck** | `smartCheckLists` | `RCUDE` | `RCUDE` | `RCE` | `RCUDE` | — | `RCUE` | — | `R` |
| **SmartCheck** | `smartCheckHistory` | `RX` | `RX` | `RX` | `R` | `RX` | `R` | — | `R` |
| **SmartReports** | `smartReportsTemplates` | `RCUDX` | `RCUDX` | `RX` | `RCUDX` | — | `R` | `RCUDX` | `R` |
| **SmartReports** | `smartReportsBatch` | `RCUDEX` | `RCUDEX` | `RCEX` | `RCUDE` | — | `RCEX` | `RCUD` | `R` |
| **SmartReports** | `smartReportsResults` | `RX` | `RX` | `RX` | `R` | — | `RX` | — | `R` |
| **SmartFleet** | `smartFleetAssets` | `RCUDEX` | `RCUDE` | `RX` | `RCUDE` | — | `RCUE` | — | `R` |
| **SmartFleet** | `smartFleetRules` | `RCUDAX` | `RCUDA` | `RAX` | `RCUD` | — | `RA` | — | `R` |
| **SmartEnroll** | `smartEnrollProjects` | `RCUD` | `RCUD` | `R` | `RCUD` | — | `R` | — | `R` |
| **SmartEnroll** | `smartEnrollRecords` | `RUDAX` | `RUAX` | `RUAX` | `RU` | — | `R` | — | `R` |
| **SmartEnroll** | `smartEnrollScan` | `RCUDE` | `RCUDE` | `RE` | `RCUDE` | — | `RCE` | — | `R` |
| **SmartEnroll** | `smartEnrollBiometrics` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `RCE` | — | `R` |
| **SmartBusiness** | `smartBusinessProjects` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `R` | — | `R` |
| **SmartBusiness** | `smartBusinessRecords` | `RUDAX` | `RUAX` | `RUAX` | `R` | — | `R` | — | `R` |
| **HumanAuthn** | `humanAuthn` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `R` | — | `R` |
| **Smart Access** | `smartAccess` | `RCUD` | `RCUD` | `R` | `RCUD` | — | `R` | — | `R` |
| **Smart Link** | `smartLinks` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `RCE` | — | `R` |
| **SmartMonitor** | `smartMonitorStatus` | `RCUD` | `RCUD` | `R` | `RCUD` | — | `R` | — | `R` |
| **SmartMonitor** | `smartMonitorWebhooks` | `RCUDK` | `RCUD` | — | `RCUDK` | — | — | — | — |
| **SmartTools** | `smartTools` | `RCE` | `RCE` | — | `RCE` | — | `RCE` | — | — |
| **账单与套餐** | `billingCredits` | `RCUDX` | — | — | — | `RCUDX` | — | — | — |
| **账单与套餐** | `billingSubscriptions` | `RCUD` | — | — | — | `RCUD` | — | — | — |
| **账单与套餐** | `billingUsage` | `RCUDX` | `RX` | `R` | `R` | `RCUDX` | — | — | `R` |
| **开发者** | `apiKeys` | `RCDK` | — | — | `RCK` | — | — | — | — |
| **工作区与团队** | `team` | `RCUDALM` | `RCUDAM` | — | — | — | — | — | — |
| **工作区与团队** | `workspaceSettings` | `RUK` | `R` | `R` | `R` | `R` | `R` | `R` | `R` |

> **INFO: 仅限所有者**
`workspaceSettings.delete` 在规范化时被移除，任何 Staff 角色（包括 `admin`）都**不能**拥有。删除工作区设置需要 **Workspace Owner** 令牌。

---

## REST API 接口速查

基础 URL：`https://api.verifik.co`（使用 Bearer JWT 时，相同的 `/v2/...` 路由也可用于 `https://ai.verifik.co`）。

### 员工与会话

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `GET` | `/v2/staff/me/permissions` | 查看调用者的有效矩阵、团队、CECO 策略和请求策略 |
| `GET` | `/v2/staff` | 列出工作区员工（`team_manager` 受范围限制） |
| `POST` | `/v2/staff` | 邀请员工（`role`、`customRole`、`team`、`additionalTeams`） |
| `POST` | `/v2/staff/reinvite` | 重新发送员工邀请邮件 |
| `GET` | `/v2/staff/:id` | 查看单个员工 |
| `PUT` | `/v2/staff/:id` | 更新角色、`team`、`additionalTeams` 或 `customPermissions` |
| `POST` | `/v2/staff/:id/revoke-session` | 轮换员工 `JWTPhrase` 以使所有有效令牌失效 |
| `DELETE` | `/v2/staff/:id/grants/:grantId` | 立即撤销员工临时授权 |
| `DELETE` | `/v2/staff/:id` | 移除员工 |

### 自定义角色与系统目录

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `GET` | `/v2/client-roles/resources` | 列出全部 27 个资源定义和 10 个操作 |
| `GET` | `/v2/client-roles/catalog` | 获取资源、内置角色预设和自定义角色 |
| `GET` | `/v2/client-roles` | 列出租户自定义角色 |
| `POST` | `/v2/client-roles` | 创建自定义角色（`permissions`、`endpointPolicy`、`allowAccessRequests`） |
| `POST` | `/v2/client-roles/:id/duplicate` | 克隆任意内置预设或自定义角色 |
| `PUT` | `/v2/client-roles/:id` | 更新自定义角色 |
| `DELETE` | `/v2/client-roles/:id` | 删除自定义角色（可选重新分配） |

### 子团队、预算、API 密钥与分配

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `GET` | `/v2/teams` | 列出 Sub-Teams（`parentTeam`、支出、成员数） |
| `GET` | `/v2/teams/:id` | 显示 Sub-Team 详情 |
| `POST` | `/v2/teams` | 创建子团队（`parentTeam`、`monthlyBudget`、CECO 锁定、`endpointPolicy`） |
| `PUT` | `/v2/teams/:id` | 更新 Sub-Team 设置、成员或层级 |
| `POST` | `/v2/teams/:id/boost` | 添加一次性或每月循环的预算追加 |
| `POST` | `/v2/teams/:id/api-keys` | 生成 Sub-Team 范围的 API 密钥 JWT（`{ clientId, teamId }`） |
| `POST` | `/v2/teams/:id/assign` | 批量分配资源或设置 `visibility: "workspace"`（`team.readAll`） |
| `DELETE` | `/v2/teams/:id` | 删除子团队（下级改挂，并清理 `additionalTeams`） |

### 访问请求、审计日志、CECO 与签名链接

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `POST` | `/v2/staff-access-requests` | 提交 JIT 请求（`resource_access`、`role_upgrade`、`budget_increase`） |
| `GET` | `/v2/staff-access-requests/mine` | 列出调用者自己提交的访问请求 |
| `GET` | `/v2/staff-access-requests` | 列出工作区/团队的待处理和历史请求 |
| `POST` | `/v2/staff-access-requests/:id/approve` | 批准请求并激活授权或预算追加 |
| `POST` | `/v2/staff-access-requests/:id/reject` | 拒绝待处理请求 |
| `POST` | `/v2/staff-access-requests/:id/cancel` | 取消自己的待处理请求 |
| `POST` | `/v2/staff-access-requests/:id/revoke` | 立即撤销已批准的临时授权 |
| `GET` | `/v2/staff-audit-logs` | 查询/导出不可变的 RBAC 与团队审计记录（`json` 或 `csv`） |
| `PUT` | `/v2/client-settings/:id` | 配置 `staffAccessPolicy`（`teamScopedVisibility`、`requireTeamApiKeys`） |
| `GET` / `POST` | `/v2/cost-centers` | 列出或创建成本中心（CECO） |
| `GET` | `/v2/usage/cost-center-statement` | 按 CECO 和子团队的月度用量对账单（`json`、`csv`、`xlsx`） |
| `POST` | `/v2/smart-reports/:id/signed-link` | 签发短期有效的 HMAC 签名 PDF 下载 URL（最长 `86400` 秒） |
| `GET` | `/v2/smart-reports/:id/download` | 下载 PDF（HMAC `sig` + `exp` 查询参数，或 Bearer JWT） |

---

## 结构化错误参考

| HTTP | 错误 `message` / 原因 | 发生情形与解决方法 |
| --- | --- | --- |
| `403` | `insufficient_staff_permissions` | 调用者缺少 `(resource, action)`。包含布尔值 `canRequestAccess`，以便界面/智能体判断是否允许 `POST /v2/staff-access-requests`（`false` 适用于 `report_builder`）。 |
| `403` | `owner_only` | 操作需要 Workspace Owner 或 SuperAdmin（例如删除 `ClientSettings`）。 |
| `403` | `cannot_escalate_permissions` | Staff 操作者试图创建/分配超出自身有效上限的权限。 |
| `403` | `team_out_of_scope` | 在调用者 `team` + `additionalTeams` + `parentTeam` 子树之外进行跨团队读取、写入、员工邀请或请求批准。 |
| `403` | `team_api_key_required` | 工作区设置了 `staffAccessPolicy.requireTeamApiKeys: true`，而调用者使用了普通客户令牌而非 Sub-Team API 密钥。 |
| `403` | `team_paused` | 目标 Sub-Team 的 `status` 为 `"paused"`。恢复该 Sub-Team 以重新启用执行。 |
| `403` | `team_budget_exceeded` | 在 `"hard"` 强制模式下达到团队月度额度上限。响应包含用于请求或执行 `POST /v2/teams/:id/boost` 的元数据。 |
| `403` | `team_feature_budget_exceeded` | 目标团队已达到按端点前缀设置的上限（`featureBudgets`）。 |
| `400` | `cost_center_not_allowed_for_team` | 所请求的 `x-cost-center` 标头不在 Sub-Team 的 `allowedCostCenters` / `defaultCostCenter` 范围内，且 `enforceCostCenter: true`。 |

---

## AI 智能体与 MCP 集成 {#ai-agent--mcp-integration}

所有团队、角色、Staff、访问请求、审计日志、成本中心、CECO 对账单和签名链接操作均以 Bearer 认证的 MCP 工具形式发布在 **`https://ai.verifik.co/mcp`**，使 Claude、Cursor、Gemini 和 Grok 等智能体能够安全地自动完成多国配置。

> **WARNING: MCP 需要 Bearer JWT**
`TeamRBAC` MCP 工具需要您自己的 Verifik Bearer JWT（`VERIFIK_JWT`），绝不会在未认证的情况下或通过匿名 x402 计费路由公开。

#### Claude / Cursor / Gemini 的 MCP 配置

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://ai.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_JWT"
      }
    }
  }
}
```

#### 直接 JSON-RPC 调用

```bash
curl -X POST https://ai.verifik.co/mcp \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "usage_cost_center_statement",
      "arguments": { "period": "2026-11", "format": "json" }
    }
  }'
```

### 24 个 Team 与 RBAC MCP 工具完整目录

| 类别 | MCP 工具名称 | HTTP 映射 | 用途 |
| --- | --- | --- | --- |
| **子团队** | `teams_list` | `GET /v2/teams` | 列出 Sub-Teams、月度支出和成员 |
| **子团队** | `teams_create` | `POST /v2/teams` | 创建子团队（`parentTeam`、CECO 锁定、预算、策略） |
| **子团队** | `teams_update` | `PUT /v2/teams/{id}` | 更新 Sub-Team 层级、预算、CECO 锁定或成员 |
| **子团队** | `teams_delete` | `DELETE /v2/teams/{id}` | 删除 Sub-Team（可选重新分配） |
| **子团队** | `teams_assign_resources` | `POST /v2/teams/{id}/assign` | 批量分配资产或设置 `visibility: "workspace"` |
| **子团队** | `teams_create_api_key` | `POST /v2/teams/{id}/api-keys` | 生成 `{ clientId, teamId }` Sub-Team API 密钥 JWT |
| **角色** | `roles_catalog` | `GET /v2/client-roles/catalog` | 获取资源、8 个系统预设和自定义角色 |
| **角色** | `roles_create` | `POST /v2/client-roles` | 创建租户自定义角色 |
| **角色** | `roles_update` | `PUT /v2/client-roles/{id}` | 更新现有自定义角色 |
| **角色** | `roles_duplicate` | `POST /v2/client-roles/{id}/duplicate` | 克隆内置预设或自定义角色 |
| **角色** | `roles_delete` | `DELETE /v2/client-roles/{id}` | 删除自定义角色 |
| **员工** | `staff_list` | `GET /v2/staff` | 列出工作区/团队员工 |
| **员工** | `staff_invite` | `POST /v2/staff` | 邀请员工并指定角色、`team` 和 `additionalTeams` |
| **员工** | `staff_update` | `PUT /v2/staff/{id}` | 更新角色、`team`、`additionalTeams` 或覆盖设置 |
| **员工** | `staff_my_permissions` | `GET /v2/staff/me/permissions` | 查看调用者的有效 RBAC 矩阵和策略 |
| **访问请求** | `access_requests_list` | `GET /v2/staff-access-requests` | 列出待处理和历史 JIT 访问请求 |
| **访问请求** | `access_requests_approve` | `POST /v2/staff-access-requests/{id}/approve` | 批准请求并激活授权或预算追加 |
| **访问请求** | `access_requests_reject` | `POST /v2/staff-access-requests/{id}/reject` | 拒绝待处理的访问请求 |
| **访问请求** | `access_requests_revoke` | `POST /v2/staff-access-requests/{id}/revoke` | 立即撤销有效的临时授权 |
| **成本中心** | `cost_centers_list` | `GET /v2/cost-centers` | 列出有效的 CECO 代码 |
| **成本中心** | `cost_centers_create` | `POST /v2/cost-centers` | 创建成本中心代码 |
| **用量** | `usage_cost_center_statement` | `GET /v2/usage/cost-center-statement` | 导出月度 CECO + 子团队对账单（`json`/`csv`） |
| **审计** | `staff_audit_logs_list` | `GET /v2/staff-audit-logs` | 查询团队范围内不可篡改的 RBAC 审计事件 |
| **SmartReports** | `smart_report_create_signed_link` | `POST /v2/smart-reports/{id}/signed-link` | 签发短期有效的 HMAC 签名 PDF 链接（最长 24 小时） |
