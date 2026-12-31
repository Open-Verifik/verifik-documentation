# Data Retention Policy 对象

> Data Retention Policy 对象定义各媒体类型的存储时长、模式和清除行为。

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/data-retention/the-data-retention-policy-object/
### 概述

Data Retention Policy 对象表示应用于您的账户、项目或单个项目流程的存储规则。它决定 KYC 图像和个人数据是无限期保留、存储特定时长，还是在验证后立即删除。

### 属性

#### `mode`
**类型：** String
**取值：** `"store"` | `"ephemeral"` | `"none"`
**默认值：** `"store"`

实体的主要存储模式。在顶层指定时，将作为所有子类型的默认模式。

#### `types`
**类型：** Object
**必填：** 是

按媒体细分的保留规则。包含以下子对象：

- **`types.documentImages`**：证件正面和背面照片。
- **`types.faceImages`**：生物识别验证期间采集的人脸照片和自拍。
- **`types.ocrExtraction`**：从证件中提取的文本数据。
- **`types.documentLiveness`**：证件倾斜及活体检测照片。

每个子对象包含：
* `mode`（String）：`"store"` | `"ephemeral"` | `"none"`
* `retentionHours`（Number 或 null）：已存储媒体的保留小时数。`null` 或省略表示无限期保留，直至手动删除。

#### `webhookHoldHours`
**类型：** Number
**默认值：** `24`
**最小值：** `24`
**最大值：** `72`

安全窗口期（以小时计），在此期间会保留 `ephemeral` 或 `none` 模式下的数据，以确保在删除数据前 Webhook 通知及重试能够成功。

#### `allowManualDelete`
**类型：** Boolean
**默认值：** `true`

管理员和获授权的 API 客户端是否可以对单条记录调用手动删除接口。

---

### 策略对象示例

```json
{
  "mode": "store",
  "types": {
    "documentImages": {
      "mode": "store",
      "retentionHours": 720
    },
    "faceImages": {
      "mode": "ephemeral",
      "retentionHours": null
    },
    "ocrExtraction": {
      "mode": "store",
      "retentionHours": null
    },
    "documentLiveness": {
      "mode": "none",
      "retentionHours": null
    }
  },
  "webhookHoldHours": 24,
  "allowManualDelete": true
}
```
