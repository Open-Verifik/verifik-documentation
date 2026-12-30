# Team & Access 概述与系统角色

> Verifik 员工 RBAC 模型完整指南：参与者、评估流程、8 个内置角色、自定义角色、接口策略、JIT 访问请求以及不可篡改的审计日志。
> Canonical docs: https://docs.verifik.co/verifik-zh/team-and-access/overview-and-roles/

Verifik 工作区将账单归属（**工作区所有者**）与受委派的操作人员（**员工**）以及限定范围的机器凭证（**子团队 API 密钥**）分开。每个受保护的 `/v2/...` 请求都会经过确定性的多层访问控制流程，其中结合了**模块与操作级 RBAC**、**接口允许列表/阻止列表**、**子团队范围与月度预算**、**成本中心（CECO）策略**、**即时（JIT）临时授权**以及**不可篡改的审计记录**。

> **INFO: 零影响向后兼容**
尚未配置员工 RBAC 策略、自定义角色或子团队的工作区可继续正常使用，没有任何破坏性变更：
- **工作区所有者**和 **SuperAdmin** 不受任何员工角色上限、团队范围和预算锁定的限制。
- **未配置的账户**（缺少 `ClientSettings` 或未启用 `staffAccessPolicy.teamScopedVisibility`）在读写时不进行任何团队范围过滤。
- **旧版西班牙语角色标识**（`administrador`、`desarrollador`、`contabilidad`、`empleado`）会自动转换为对应的标准系统预设。
- **非员工的最终用户会话 JWT**（例如不含 `staffId` 的 SmartEnroll 或 SmartAccess 申请人会话）可正常通过员工 RBAC 中间件，但在 `owner_only` 接口上仍会被阻止。

---

## 参与者与令牌类型

| 参与者 / 凭证 | JWT 声明特征 | 角色 / 范围行为 | 典型使用场景 |
| --- | --- | --- | --- |
| **工作区所有者** | `clientId`，不含 `staffId` 或 `teamId` | 完整权限（`*`），可删除工作区设置并管理所有团队/角色 | 账户创建者，最高级安全与账单管理员 |
| **员工** | `clientId` + `staffId` | 受有效的角色/覆盖/JIT 权限、接口策略和团队范围约束 | 门户用户、国家经理、审计员 |
| **团队范围 API 密钥** | `clientId` + `teamId` | 绑定到单个子团队的 `monthlyBudget`、`endpointPolicy`、CECO 锁定和所有权 | 后端微服务、国家级工作进程、批处理脚本 |
| **最终用户会话 JWT** | 不含 `staffId` 的会话令牌（`appRegistrationId` 等） | 免于员工权限检查；禁止执行 `owner_only` 管理操作 | 最终用户的 KYC、活体检测和登录流程 |

---

## 访问评估流程

来自已认证员工或团队 API 密钥的每个请求，在访问上游登记机构或计费之前，都会按严格顺序进行评估：

```text
Incoming Request (Authorization: Bearer <JWT>)
   │
   ├─► 1. JWT Verification & Revocation Check
   │      (client JWTPhrase for owner tokens; staff JWTPhrase for staff tokens)
   │
   ├─► 2. Effective Permission Resolution (Staff)
   │      customPermissions || customRole.permissions || DEFAULT_MATRIX[role]
   │      + Active non-revoked temporaryGrants
   │      - Hard Owner-only guardrail (workspaceSettings.delete = false)
   │
   ├─► 3. Route Module/Action RBAC Check
   │      Requires (resource, action) → 403 insufficient_staff_permissions
   │
   ├─► 4. Endpoint Policy Evaluation (Staff > Team > Role)
   │      mode: "all" | "allowlist" | "blocklist" on /v2/... path
   │
   ├─► 5. Sub-Team Budget & CECO Lock Check (API lookups & SmartReports)
   │      - Active & monthly/feature budget OK → 403 team_paused / team_budget_exceeded
   │      - Valid x-cost-center vs allowedCostCenters → 400 cost_center_not_allowed_for_team
   │
   ├─► 6. Team-Scoped Visibility Filter (when teamScopedVisibility = true)
   │      Read union: primary team + additionalTeams + parentTeam descendants
   │      Cross-team mutation → 403 team_out_of_scope
   │
   └─► 7. Immutable Audit Trail (StaffAuditLog)
          Logs actor, action, resourceType, team, IP, userAgent, metadata
```

---

## 权限解析优先级与保护措施

计算员工的有效权限时（`GET /v2/staff/me/permissions`）：

1. **自定义角色（`customRole`）**：如果员工引用了 `ClientRole`，则以该角色的规范化矩阵为基础；否则使用内置系统预设（`DEFAULT_MATRIX_CODES[role]`）。
2. **单个员工覆盖（`customPermissions`）**：直接在 `Staff` 记录上设置时，`customPermissions` 会取代角色矩阵作为基础。
3. **临时授权（`temporaryGrants`）**：未被撤销且 `expiresAt` 为未来时间（永久授权则为 `null`）的有效授权会以叠加方式合并（`true` 只解锁所授予的 `(resource, action)` 组合，不会扩大其他模块的权限）。
4. **旧版自定义角色兼容性**：在引入 `smartReportsResults` 之前创建的自定义角色会自动继承 `smartReportsBatch` 的标志，除非显式配置了 `smartReportsResults`。
5. **仅限所有者的保护**：对所有员工角色和覆盖设置，`workspaceSettings.delete` 始终强制为 `false`。
6. **防止权限提升**：任何员工（包括 `admin` 或 `team_manager`）都不能创建角色、分配角色或授予覆盖权限以超出其自身的有效权限集，否则会抛出 `403 cannot_escalate_permissions`。

---

## 内置系统角色

每位受邀员工都会获得 **8 个不可变的内置系统预设**之一（或通过 `POST /v2/client-roles` 创建的租户专属自定义角色）：

| 角色标识 | 人员角色 | 核心能力 | 主要限制与边界 |
| --- | --- | --- | --- |
| `admin` | 工作区管理员 | 所有运营模块的完整 CRUD、执行、审批和导出；`team.readAll` + `team.manageOwnTeam`；API 密钥管理 | 不能删除工作区设置（`workspaceSettings.delete`），也不能超出自身权限上限 |
| `team_manager` | 国家 / 部门负责人 | 管理员工、下级子团队、月度预算、访问请求（`team.manageOwnTeam`）、运营以及 CECO 对账单导出（`billingUsage.export`） | 严格限定于自己的 `team`、`additionalTeams` 和 `parentTeam` 下级；无权使用工作区额度/银行卡、创建 API 密钥或访问同级团队 |
| `compliance_officer` | KYC / KYB 与车队审核员 | 批准/拒绝 KYC 与 KYB 档案，确认 SmartFleet 规则/警报，执行检查，导出合规报告 | 不能管理 API 密钥、更改账单或管理团队 |
| `developer` | 集成工程师 | 完整的 SmartCheck Playground、项目/流程、模板、Webhook（`manageKeys`）、API 密钥（`create`/`delete`/`manageKeys`）、技术查询 | 不能手动审批 KYC/KYB，也不能管理账单或团队 |
| `finance` | 账单与会计 | 管理额度、银行卡、订阅、发票、成本中心（`CO`/`CECO`）以及用量/CECO 对账单导出 | 完全无法访问个人信息记录（`SmartEnroll`、`SmartBusiness`）、API Playground 或 API 密钥 |
| `operator` | 日常核验运营 | 执行 API 检查、SmartScan、生物识别、SmartBatch 预设/任务、SmartLinks 以及车队运营更新 | 不能管理团队、账单、API 密钥，也不能删除核心配置 |
| `report_builder` | 文档模板设计者 | 设计 SmartReport 模板和批处理配置（`smartReportsTemplates` 和 `smartReportsBatch`） | 完全无法访问已执行的报告结果（`smartReportsResults`）、申请人个人信息、API 密钥或账单（`allowAccessRequests: false`） |
| `viewer` | 严格只读审计员 | 只读查看控制台、记录、监控状态、用量汇总和不含个人信息的报告 | 不能进行任何更改、执行、导出或管理操作 |

### 旧版角色标识转换

| 旧版标识 | 对应的标准角色 |
| --- | --- |
| `administrador` | `admin` |
| `desarrollador` | `developer` |
| `contabilidad` | `finance` |
| `empleado` | `operator` |
| *任何无法识别的字符串* | `viewer`（安全兜底，最小权限） |

> **TIP: 需要完整的 27 个模块矩阵？**
有关每个模块的资源键、操作代码（`RCUDEAXKLM`）、接口列表、错误目录和全部 24 个 MCP 工具，请参阅 [API、权限矩阵与 MCP 参考](/verifik-zh/team-and-access/api-and-permissions-reference)。

---

## 自定义角色与接口策略

工作区管理员和所有者可以查看所有内置预设、复制其中一个作为起点，或创建带有按接口 URL 策略（`mode: "all" | "allowlist" | "blocklist"`）的自定义角色。

#### cURL

```bash
# 1. Inspect the live catalog (resources, actions, built-in presets, custom roles)
curl -X GET https://api.verifik.co/v2/client-roles/catalog \
  -H "Authorization: Bearer $VERIFIK_JWT"

# 2. Duplicate a built-in role preset (for example report_builder or operator)
curl -X POST https://api.verifik.co/v2/client-roles/report_builder/duplicate \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Senior Template Designer",
    "slug": "senior-template-designer",
    "description": "Designs SmartReport templates with export preview access"
  }'

# 3. Create a custom role with an endpoint allowlist policy
curl -X POST https://api.verifik.co/v2/client-roles \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Colombia KYC Reviewer",
    "basedOn": "compliance_officer",
    "allowAccessRequests": true,
    "requestableResources": ["smartReportsResults", "smartBusinessRecords"],
    "endpointPolicy": {
      "mode": "allowlist",
      "features": ["/v2/co/cedula", "/v2/co/runt/vehiculo", "/v2/smart-reports"]
    }
  }'
```

#### JavaScript

```javascript
const headers = {
  Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
  "Content-Type": "application/json",
};

// Create a country-restricted KYC Reviewer custom role
const response = await fetch("https://api.verifik.co/v2/client-roles", {
  method: "POST",
  headers,
  body: JSON.stringify({
    name: "Colombia KYC Reviewer",
    basedOn: "compliance_officer",
    allowAccessRequests: true,
    requestableResources: ["smartReportsResults", "smartBusinessRecords"],
    endpointPolicy: {
      mode: "allowlist",
      features: ["/v2/co/cedula", "/v2/co/runt/vehiculo", "/v2/smart-reports"],
    },
  }),
});

const { data } = await response.json();
console.log("Created role:", data._id);
```

---

## 即时（JIT）访问请求与撤销

当员工访问受限资源或子团队预算用尽时，Verifik 会返回 `403` 和 `canRequestAccess: true`（角色已禁用该功能时除外，例如 `report_builder` 的 `allowAccessRequests` 默认为 `false`）。

1. **提交请求（`POST /v2/staff-access-requests`）**：`type` 支持 `"resource_access"`、`"role_upgrade"` 或 `"budget_increase"`，申请时长可为 `"24h"`、`"7d"`、`"30d"` 或 `"permanent"`。
2. **查看自己的请求（`GET /v2/staff-access-requests/mine`）** 或 **取消（`POST /v2/staff-access-requests/:id/cancel`）**。
3. **限定范围的批准/拒绝**：
   - 工作区所有者和拥有 `team.readAll` 的管理员可审核工作区的所有请求。
   - `team_manager` 负责人**只能**批准或拒绝属于其本身、附加或下级子团队的员工请求（否则返回 `403 team_out_of_scope`）。
4. **立即撤销**：
   - 调用 `POST /v2/staff-access-requests/:id/revoke`（或 `DELETE /v2/staff/:id/grants/:grantId`）可立即使临时授权失效。
   - 调用 `POST /v2/staff/:id/revoke-session` 可轮换该员工的 `JWTPhrase`，并立即使其所有有效的员工 JWT 失效。

#### cURL

```bash
# Staff submits a 7-day temporary access request
curl -X POST https://api.verifik.co/v2/staff-access-requests \
  -H "Authorization: Bearer $STAFF_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "resource_access",
    "requestedResource": "smartReportsResults",
    "requestedAction": "read",
    "requestedDuration": "7d",
    "reason": "Temporary incident audit for Colombia November batch"
  }'

# Team Manager or Admin approves or revokes the request
curl -X POST https://api.verifik.co/v2/staff-access-requests/<REQUEST_ID>/approve \
  -H "Authorization: Bearer $MANAGER_JWT" \
  -H "Content-Type: application/json" \
  -d '{"reviewNotes": "Approved for Q4 reconciliation"}'

curl -X POST https://api.verifik.co/v2/staff-access-requests/<REQUEST_ID>/revoke \
  -H "Authorization: Bearer $MANAGER_JWT"
```

#### JavaScript

```javascript
// Approve a pending access request as a Team Manager or Admin
await fetch(
  `https://api.verifik.co/v2/staff-access-requests/${requestId}/approve`,
  {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.MANAGER_JWT}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ reviewNotes: "Approved for Q4 reconciliation" }),
  }
);

// Immediately revoke a staff member's active JWT sessions
await fetch(`https://api.verifik.co/v2/staff/${staffId}/revoke-session`, {
  method: "POST",
  headers: { Authorization: `Bearer ${process.env.MANAGER_JWT}` },
});
```

---

## 不可篡改的 RBAC 与团队审计记录

每次涉及安全的变更都会记录一份不可篡改的 `StaffAuditLog` 文档，包含操作者身份、目标资源、子团队上下文、IP 地址、用户代理和结构化的差异元数据。

- **接口**：`GET https://api.verifik.co/v2/staff-audit-logs`
- **所需权限**：`team.read`
- **限定范围的可见性**：全局管理员（`team.readAll`）可查看工作区的所有日志；`team_manager` 调用者只能看到与其管理的子团队（`team` + `additionalTeams` + 下级）相关或由其本人触发的事件。
- **查询参数**：
  - `team`：按子团队 ObjectId 筛选
  - `action`：按确切的事件操作筛选（例如 `staff.update`、`staff.invite`、`team.create`、`team.api_key_create`、`access_request.approve`、`smart_report.signed_download`）
  - `resourceType`: `staff` | `team` | `clientRole` | `staffAccessRequest` | `clientSettings` | `smartReport` | `smartReportTemplate` | `batchConfiguration`
  - `startDate`、`endDate`：ISO-8601 日期/时间范围
  - `page`、`limit`：分页（`limit <= 200`）
  - `format`：`json`（默认）或 `csv`（会中和电子表格公式前缀 `=`、`+`、`-`、`@`、制表符、CR）

```json
{
  "data": [
    {
      "_id": "6741f09a2b3c4d5e6f708111",
      "client": "674011112222333344445555",
      "team": "6740aaaa1111222233334444",
      "actorType": "staff",
      "actorEmail": "latam-lead@company.com",
      "action": "access_request.approve",
      "resourceType": "staffAccessRequest",
      "resourceId": "6741ef102b3c4d5e6f708001",
      "ipAddress": "198.51.100.12",
      "createdAt": "2026-11-27T18:22:10.412Z"
    }
  ],
  "meta": { "page": 1, "limit": 50, "total": 1 }
}
```

## 后续步骤

- [子团队、层级与限定可见性](/verifik-zh/team-and-access/sub-teams-and-visibility)
- [多国企业设置指南](/verifik-zh/team-and-access/multi-country-setup-guide)
- [API、完整权限矩阵与 MCP 参考](/verifik-zh/team-and-access/api-and-permissions-reference)
