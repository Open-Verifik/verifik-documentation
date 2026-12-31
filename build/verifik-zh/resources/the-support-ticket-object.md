# 支持工单对象

> 支持工单对象表示客户支持工单及其会话

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/the-support-ticket-object/
### 概述

支持工单对象表示用于客户支持和问题跟踪的工单及其会话，包含管理和跟踪支持请求所需的全部信息。

### 属性

#### `title`

**类型：** String
**必填：** 是

支持工单的标题或主题。

#### `description`

**类型：** String
**必填：** 是

问题或请求的详细描述。

#### `status`

**类型：** String
**必填：** 是

支持工单的当前状态，可为：

* `open` - 工单已打开，等待响应
* `pending` - 工单等待处理
* `in_progress` - 工单处理中
* `resolved` - 工单已解决
* `closed` - 工单已关闭

#### `priority`

**类型：** String
**必填：** 是

工单优先级，可为：

* `low` - 低优先级
* `medium` - 中优先级
* `high` - 高优先级
* `urgent` - 紧急优先级

#### `category`

**类型：** String
**必填：** 是

支持工单类别，可为：

* `technical` - 技术问题
* `billing` - 账单和付款问题
* `account` - 账户相关问题
* `feature_request` - 功能请求
* `general` - 一般咨询

#### `client`

**类型：** string（引用 ID）
**必填：** 是

创建工单的客户的引用。

#### `assignedTo`

**类型：** string（引用 ID）
**必填：** 否

负责处理工单的支持人员的引用。

#### `threads`

**类型：** Array
**必填：** 否

工单中消息会话的数组：

* `author` - 消息作者
* `message` - 消息内容
* `timestamp` - 消息发送时间
* `type` - 消息类型（user、agent、system）

#### `attachments`

**类型：** Array
**必填：** 否

文件附件数组：

* `filename` - 文件名
* `url` - 访问文件的 URL
* `size` - 文件大小（字节）
* `type` - 文件类型/MIME 类型

#### `tags`

**类型：** Array
**必填：** 否

用于对工单分类和筛选的标签数组。

#### `resolution`

**类型：** String
**必填：** 否

工单解决后的解决详情。

#### `createdAt`

**类型：** Date
**必填：** 是

支持工单创建时间。

#### `updatedAt`

**类型：** Date
**必填：** 是

支持工单最后更新时间。

#### `resolvedAt`

**类型：** Date
**必填：** 否

工单解决时间。

#### `slaAnchorAt`

**类型：** Date
**必填：** 否

服务级别协议（ANS / SLA）开始计时的时间。客户发起的工单默认为 `createdAt`。员工发起的工单（Verifik 或 Pam AI 主动发送的消息）在客户首次回复前保持为 `null`。

#### `firstResponseDueAt`

**类型：** Date
**必填：** 否

员工首次响应的目标截止时间。根据工单优先级和工作时间计算（紧急工单为连续值班计时）。

#### `resolutionDueAt`

**类型：** Date
**必填：** 否

工单解决的目标截止时间。

#### `firstRespondedAt`

**类型：** Date
**必填：** 否

员工首次有效响应发送给客户的时间。

#### `slaBreached`

**类型：** Boolean
**必填：** 否
**默认值：** `false`

表示是否错过首次响应截止时间或解决截止时间。

#### `slaContinuous`

**类型：** Boolean
**必填：** 否
**默认值：** `false`

表示 SLA 是否 24/7 连续计时（如紧急优先级或 Enterprise Premium Support 合同），而不是在非工作时间暂停。

### 对象示例

```json
{
  "_id": "671e549f2b84260012e84c91",
  "number": 1678,
  "title": "API Integration Issue",
  "subject": "401 Unauthorized on Biometrics",
  "status": "pending",
  "priority": "high",
  "category": "technical",
  "client": "62e92c64b1f63b9e8fc92c64",
  "assignee": "6abf38677f9941c247005c81",
  "source": "client",
  "threads": [
    {
      "client": "62e92c64b1f63b9e8fc92c64",
      "message": "We are getting 401 errors when calling the biometric validation endpoint.",
      "createdAt": "2026-10-27T14:30:00.000Z",
      "updatedAt": "2026-10-27T14:30:00.000Z"
    }
  ],
  "slaAnchorAt": "2026-10-27T14:30:00.000Z",
  "firstResponseDueAt": "2026-10-27T18:30:00.000Z",
  "resolutionDueAt": "2026-10-29T17:00:00.000Z",
  "firstRespondedAt": null,
  "slaBreached": false,
  "slaContinuous": false,
  "createdAt": "2026-10-27T14:30:00.000Z",
  "updatedAt": "2026-10-27T14:30:00.000Z",
  "resolvedAt": null
}
```
