# 子团队、层级与限定可见性

> 使用分层子团队（parentTeam）、附加成员关系（additionalTeams）、月度和按接口预算、成本中心锁定以及团队 API 密钥，按国家或业务部门隔离数据。
> Canonical docs: https://docs.verifik.co/verifik-zh/team-and-access/sub-teams-and-visibility/

子团队让跨国家、多品牌或多部门的企业在同一个 Verifik 账单钱包下运营，同时隔离敏感个人信息记录、执行月度支出限额、锁定成本中心（CECO），并签发限定范围的服务器到服务器 API 凭证。

---

## 子团队模型与 `parentTeam` 层级

每个子团队都可以选择关联到一个 **`parentTeam`**，从而实现清晰的区域或部门继承，无需复制工作区：

```text
Workspace (Owner / Global Admin)
 ├── LATAM Regional (parentTeam: null, team_manager sees all children)
 │    ├── Colombia Ops (parentTeam: LATAM Regional, CECO: CO-OPS, $1,500/mo)
 │    └── Mexico Ops   (parentTeam: LATAM Regional, CECO: MX-OPS, $2,000/mo)
 └── Shared Risk Templates (visibility: "workspace" blueprints, no PII results)
```

- **循环检测**：创建或更新团队时会验证上级关系，拒绝直接自引用和传递性循环（`A -> B -> A`）。
- **安全删除（`DELETE /v2/teams/:id`）**：
  - 直接下级团队会自动改挂到被删除团队的 `parentTeam`（如果它是根团队，则为 `null`）。
  - `Staff.additionalTeams` 中的引用会自动移除并清理。
  - 在查询参数或请求体中传入 `reassignToTeamId`，可以原子方式迁移主要归属员工和团队拥有的资源。

---

## 主要（`team`）与附加（`additionalTeams`）成员关系对比

Verifik 将员工的**主要团队**与**附加成员关系**分开：

- **`team`** *（主要子团队）*：唯一的锚定团队，员工在门户中执行操作时，新建的报告、批次、项目和查询均归属于该团队。
- **`additionalTeams`** *（附加数组，最多 20 个团队 ID）*：授予跨部门读取权限（对 `team_manager` 还包括子树管理权限），无需创建重复的员工账户。

对任何员工而言，有效的可见子团队集合（`teamIds`）为以下各项的并集：

`primary team` ∪ `additionalTeams` ∪ `all recursive parentTeam descendants`

> **WARNING: 防止权限提升与写入边界**
`additionalTeams` 授予读取和管理可见性（取决于角色），而通过 `POST`/`PUT` 创建的资源仍归属于操作者允许范围内的团队。分配超出调用者管理范围的团队会返回 `403 team_out_of_scope`。

---

## 月度预算、按接口限额与追加额度

每个子团队按 UTC 计费月实时跟踪额度消耗，并在调用上游核验服务商之前执行限额：

| 字段 | 用途 | 行为 |
| --- | --- | --- |
| `status` | `"active"` or `"paused"` | 已暂停的团队会立即返回 `403 team_paused` |
| `monthlyBudget` | 工作区额度上限（USD），`null` 表示不限 | 在执行 API 查询和计量的 SmartReports 之前评估 |
| `budgetEnforcement` | `"hard"`（默认）或 `"soft"` | `"hard"` 在 `>= 100%` 时以 `403 team_budget_exceeded` 阻止；`"soft"` 允许执行，同时发出警告元数据/提醒 |
| `featureBudgets` | 由 `{ endpointPrefix, monthlyLimit }` 限额组成的数组 | 对高成本来源（例如 `/v2/co/runt/vehiculo`）单独设限，超出时抛出 `403 team_feature_budget_exceeded` |

### 临时与周期性预算追加（`POST /v2/teams/:id/boost`）

当区域团队在活动期间达到月度上限时，`team_manager`（在其子树内）或全局管理员可以追加额度，无需修改团队的基础策略：

```bash
curl -X POST https://api.verifik.co/v2/teams/<TEAM_ID>/boost \
  -H "Authorization: Bearer $MANAGER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 250,
    "mode": "current_month",
    "reason": "Month-end driver onboarding surge"
  }'
```

---

## 成本中心（CECO）锁定与解析顺序

子团队直接绑定到 Verifik 成本中心（`POST /v2/cost-centers`），使每次核验调用和 SmartReport 运行都带有准确的会计归属：

- **`defaultCostCenter`**：当该子团队的调用者（员工或团队 API 密钥）省略 `x-cost-center` 请求头时自动填入。
- **`allowedCostCenters`**：该团队允许使用的成本中心 ID 白名单。
- **`enforceCostCenter`**：为 `true` 时，任何指定的 `x-cost-center` 不在 `[defaultCostCenter, ...allowedCostCenters]` 内的请求，都会在上游执行或计费**之前**以 `400 cost_center_not_allowed_for_team` 被拒绝。

---

## 团队范围可见性（`teamScopedVisibility`）与共享蓝图

在旧版账户上，默认情况下所有拥有模块读取权限的员工都能看到整个工作区的记录。要强制执行严格的子团队隔离，请通过 `PUT /v2/client-settings`（或 **Team & Access → Access Policy**）设置 `staffAccessPolicy.teamScopedVisibility: true`。

启用后，没有 `team.readAll` 的调用者在以下 **11 个资源集合**中将受其有效 `teamIds` 限制：

1. `SmartReport`
2. `SmartBatch`
3. `BatchConfiguration`
4. `SmartReportTemplate`
5. `Project`
6. `ProjectFlow`
7. `AppRegistration`
8. `DocumentValidation`
9. `BiometricValidation`
10. `APIRequest`（查询与用量历史）
11. `StaffAuditLog`

### 共享配置蓝图（`visibility: "workspace"`）

适用于由集中的设计者（如 `report_builder`）创建可复用模板、再由各国家团队独立执行的情形：

- `SmartReportTemplate`、`BatchConfiguration`、`Project` 和 `ProjectFlow` 支持 **`visibility: "workspace"`**。
- 任何子团队的员工都可以**读取**并执行这些共享蓝图，而由此产生的**运行记录、PDF 和申请人个人信息（`SmartReport`、`SmartBatch`、`AppRegistration`）则严格限定**在执行团队内部。
- 使用 `POST /v2/teams/:id/assign` 批量分配现有旧资产或切换共享蓝图的可见性。

---

## 团队范围 API 密钥（`POST /v2/teams/:id/api-keys`）

不要在各国微服务之间分发无范围限制的工作区令牌，而应签发专用的子团队 API 密钥（`{ clientId, teamId }`）。

#### cURL

```bash
# 1. Mint a Sub-Team API key
curl -X POST https://api.verifik.co/v2/teams/<CO_TEAM_ID>/api-keys \
  -H "Authorization: Bearer $OWNER_OR_ADMIN_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "colombia-kyc-worker",
    "expiresIn": "1y"
  }'

# 2. Call any lookup or SmartReport endpoint using that Team API Key
curl -X POST https://api.verifik.co/v2/smart-reports/run \
  -H "Authorization: Bearer $CO_TEAM_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "systemKey": "co.citizen.comprehensive",
    "inputs": { "documentType": "CC", "documentNumber": "123456789" },
    "mode": "sync",
    "generatePdf": true
  }'
```

#### JavaScript

```javascript
// Execute a SmartReport run with a Team-Scoped API Key
// Automatically attributes CECO, checks team monthlyBudget, enforces endpointPolicy,
// and tags the resulting SmartBatch + SmartReport with team = <CO_TEAM_ID>.
const res = await fetch("https://api.verifik.co/v2/smart-reports/run", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.CO_TEAM_API_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    systemKey: "co.citizen.comprehensive",
    inputs: { documentType: "CC", documentNumber: "123456789" },
    mode: "sync",
    generatePdf: true,
  }),
});

const payload = await res.json();
```

在工作区设置中启用 **`staffAccessPolicy.requireTeamApiKeys: true`** 后，不含 `teamId` 声明的普通客户端 API 密钥会被 API 执行接口以 `403 team_api_key_required` 拒绝。

> **TIP: 本节后续内容**
- 准备好在多个国家推广了吗？请阅读[多国企业设置指南](/verifik-zh/team-and-access/multi-country-setup-guide)。
- 需要确切的矩阵代码、错误载荷或 MCP 工具名称？请参阅 [API、完整权限矩阵与 MCP 参考](/verifik-zh/team-and-access/api-and-permissions-reference)。
