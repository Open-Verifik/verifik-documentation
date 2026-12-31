# 额度

> 额度是访问和使用 Verifik 系列服务的通用货币

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/credits/
### 概述

额度是访问和使用我们系列服务（包括 SmartCheck、SmartAccess、SmartEnroll 等）的通用货币。无论通过 API 还是无代码方案，额度都将所有交互整合到一个易于管理的账户中，从而简化计费和用量跟踪。该体系旨在为客户提供灵活性和可扩展性，让员工和集成系统都能顺畅使用 Verifik 的服务。

### 我们为何使用额度

额度是 Verifik 服务消费模式的基础，原因如下：

* **统一访问：** 客户凭额度即可在一个账户下访问所有 Verifik 服务，例如 SmartCheck（核验）、SmartAccess（安全访问）和 SmartEnroll（注册自动化），无需为每项服务单独计费或跟踪。
* **团队协作：** 客户可以为账户分配员工，所有团队成员都可以通过 API 调用或预构建的无代码方案，将额度用于各自的任务。
* **API 驱动的灵活性：** 与 Verifik 的大多数交互都通过我们的 API 进行，额度按使用量（例如 API 请求）扣除，从而实现随需求扩展的按量付费模式。
* **无代码的简便：** 对于偏好即插即用方案的客户，我们的无代码工具与同一额度体系无缝集成，非技术用户无需定制开发即可使用 Verifik 的功能。
* **透明与可控：** 额度提供了一种清晰的方式来监控用量、管理预算，并跟踪一段时间内的服务消费情况。

### API 接口

#### 列出所有额度记录
```http
GET https://api.verifik.co/v2/credits
```

#### 获取额度记录
```http
GET https://api.verifik.co/v2/credits/{creditId}
```

### 额度对象结构

```json
{
  "id": "credit_123456789",
  "amount": 1000,
  "used": 250,
  "remaining": 750,
  "expiresAt": "2024-12-31T23:59:59Z",
  "service": "smartcheck",
  "description": "SmartCheck verification credits",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### 额度类型

- **SmartCheck 额度**：用于身份和证件核验
- **SmartAccess 额度**：用于安全访问和身份验证
- **SmartEnroll 额度**：用于用户注册和 onboarding
- **API 额度**：用于直接使用 API
- **生物识别额度**：用于生物识别验证服务

### 额度管理

#### 购买额度
额度可通过 Verifik 控制台购买，也可通过与您计费系统的 API 集成购买。

#### 用量跟踪
所有额度使用情况均实时跟踪，可通过以下方式监控：
- 控制台分析
- API 接口
- Webhook 通知

#### 过期
额度设有到期日，以确保积极使用并避免未使用的额度累积。

### 使用场景

- **按量付费**：根据实际需求调整使用规模
- **团队管理**：在团队成员之间共享额度
- **预算控制**：设置限额并监控支出
- **服务集成**：在所有 Verifik 服务中使用额度
- **透明度**：清晰了解服务消耗情况
