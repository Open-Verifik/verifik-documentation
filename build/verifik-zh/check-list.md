# Check List

> 在 Smart-Agent 中保存人员、车辆和企业查询组合，试跑一项，或发送到 SmartBatch
> Canonical docs: https://docs.verifik.co/verifik-zh/check-list/

你在一个或多个国家运营，却总在重复挑选同一批 SmartCheck 服务。**把这套组合存成 Check List。** 可以从列表里试跑一项，或发给 SmartBatch。

在 Smart-Agent 打开 **Check List**：[ai.verifik.co/check-list](https://ai.verifik.co/check-list)。保存列表不收费。执行查询会像其他 API 一样消耗积分。

![Check List 流程：选择国家、添加人员车辆企业、试跑查询或创建 SmartBatch](/img/check-list/check-list-flow.png)

保存列表不收费。执行查询会像其他 API 一样消耗积分。

## 你可以做什么

        <h3>选择国家</h3>

        创建列表时选择运营国家。目录随后显示这些国家的服务。

        <h3>人员、车辆、企业</h3>

        添加身份、车牌、企业登记等，并按领域筛选目录。

        <h3>试跑一项查询</h3>

        打开服务、填写字段并执行。积分在这次调用上扣除，保存列表不扣。

        <h3>创建 SmartBatch</h3>

        把已保存的服务交给 SmartBatch，用于文件或队列。列表有多个国家时先选一个。

---

## 在 Smart-Agent 中

使用 Verifik 客户账号登录。Check List 把列表存在该账号上，而不是 SmartEnroll 项目上。

### 1. 你的列表

仪表盘显示列表数量、覆盖国家和已保存服务数。打开卡片进行编辑，或新建列表。

![带统计和已保存列表的 Check List 仪表盘](/img/check-list/dashboard.png)

还没有列表时，先从一个国家开始。

> **TIP**
创建后会回到此仪表盘。打开新卡片再添加服务。

---

### 2. 创建清单

选择一个或多个国家，然后命名（例如 **KYC Colombia** 或 **Fleet Chile**）。

![用国家和名称创建清单](/img/check-list/create.png)

国家在创建时确定。之后不能在工作区里改。

---

### 3. 添加服务

打开列表。已保存的服务在上方。下方搜索目录，并按 **人员**、**车辆**、**企业** 筛选。国际背景调查在最底部。

![带已保存服务和目录的 Check List 工作区](/img/check-list/workspace.png)

用 **选择** 添加，用 **打开** 试跑。草稿 / 启用只是整理标签，行为相同。

---

### 4. 试跑查询

打开服务。抽屉有 **关于**、**请求**、**结果**。填好必填项后点击 **执行**。

![执行查询抽屉](/img/check-list/run-check.png)

结果与该目录 API 的响应相同。调用后积分余额会更新。

---

### 5. 发送到 SmartBatch

要用文件或队列跑同一批服务时，点击 **创建 SmartBatch**。SmartBatch 只用 **一个国家**。列表有多个国家时，先选从哪个开始。

![创建 SmartBatch 前选择国家](/img/check-list/smartbatch-handoff.png)

SmartBatch 会带上该国家、列表名称和所选服务。在 [SmartBatch](/verifik-zh/smart-batch) 向导中继续。

---

## Check List 不是什么

| 不要当成 | 实际情况 |
| --- | --- |
| 批处理引擎 | Check List **保存**组合。[SmartBatch](/verifik-zh/smart-batch) 才跑文件或队列。 |
| 托管 KYC | SmartEnroll 是另一套 enrollment 产品。 |
| 每次试跑都是新注册 | 执行调用的是该服务已有的目录 API。 |

---

## 相关

- [Check List API 指南](/verifik-zh/check-list/api-companion) — 在后端保存和读取列表
- [SmartBatch](/verifik-zh/smart-batch) — 把保存的组合作为文件或队列运行
