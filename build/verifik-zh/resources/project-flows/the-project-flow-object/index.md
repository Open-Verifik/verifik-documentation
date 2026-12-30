# Project Flow 对象

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/project-flows/the-project-flow-object/
### 概述

Project Flow 对象表示 Verifik 中项目的流程配置。项目流程定义了 Verifik 使用无密码和活体检测技术执行验证时所需的各种数据项。

### 属性

#### `project`
**类型：** string（引用 ID）
**必填：** 是

project 是成功创建项目时生成的 `_id`。

#### `type`
**类型：** String
**必填：** 是

类型决定您要在此项目流程中生成何种服务。可以是：
* `"login"` - 供现有用户访问您的系统
* `"onboarding"` - 供新用户注册并创建账户

#### `status`
**类型：** String
**必填：** 是

项目流程的当前状态。可以是：
* `"draft"` - 项目流程处于草稿状态
* `"active"` - 项目流程处于活动状态，可以使用
* `"paused"` - 项目流程已暂停

只有 "active" 状态的项目才能使用。

#### `version`
**类型：** Number
**必填：** 否

项目流程的版本号。默认为 1。

#### `name`
**类型：** String
**必填：** 是

用于识别的项目流程名称。

#### `description`
**类型：** String
**必填：** 否

项目流程及其用途的描述。

#### `configuration`
**类型：** Object
**必填：** 是

包含流程专属设置的配置对象：
* `emailVerification` - 邮箱验证设置
* `phoneVerification` - 电话验证设置
* `biometricVerification` - 生物识别验证设置
* `documentVerification` - 证件验证设置
* `securityThresholds` - 安全阈值设置
* `searchModes` - 搜索模式配置

#### `steps`
**类型：** Array
**必填：** 是

定义流程顺序的步骤数组：
* `stepType` - 步骤类型（例如 "email"、"phone"、"biometric"、"document"）
* `order` - 步骤在流程中的顺序
* `required` - 该步骤是否必需
* `config` - 步骤专属配置

#### `client`
**类型：** string（引用 ID）
**必填：** 是

对拥有此项目流程的客户端的引用。

#### `createdAt`
**类型：** Date
**必填：** 是

项目流程的创建时间。

#### `updatedAt`
**类型：** Date
**必填：** 是

项目流程的最后更新时间。

#### `documents`
**类型：** Object
**必填：** 否

证件采集和验证设置，包括 `attemptLimit`、`verificationMethods`、`documentTypes`、`informationVerification`、`criminalHistoryVerification`、`screening`、`colombianBarcodeValidation` 和 **`documentLiveness`**（`{ enabled, validateScreenReplay, validatePrintedCopy, validatePortraitSubstitution, validateDigitalManipulation, screenReplayCalibration, printedCopyCalibration, portraitSubstitutionCalibration, digitalManipulationCalibration, includeForensicReport, saveImage }`）。

#### `liveness`
**类型：** Object
**必填：** 否

生物识别活体检测设置：`attemptLimit`（`1`–`5`）、`minScore`（`0.52`–`0.9`）、`searchMinScore`（`0.7`–`0.95`）、`searchMode`（`"FAST" | "ACCURATE"`），以及 **`kycType`**（控制使用标准生物识别 KYC 还是统一的 HumanID 生物识别采集）。

#### `humanAuthn`
**类型：** Object
**必填：** 否

合并到 SmartEnroll 流程中的统一 **HumanID（HumanAuthn）** 配置：
* `enabled`（`Boolean`）— 开户完成后启用零知识 HumanID 凭证签发。
* `mode`（`String`）— 凭证模式（例如 `"human_id"`、`"zk_face_proof"`）。
* `outputFormat`（`String`）— 输出格式（例如 `"qr_code"`、`"raw"`）。
* `tolerance`（`String`）— 生物特征解密容差（`"REGULAR"`、`"SOFT"`、`"HARD"`）。
* `publicDataKeys`（`String[]`） — 作为公开元数据嵌入 HumanID 凭证文件的非敏感字段。
* `livenessAtCreation`（`Boolean`） — 在生成 HumanID 凭证之前强制进行生物识别活体检测。

#### `storage`
**类型：** Object
**必填：** 否

所生成 HumanID 凭证的存储后端：
* `provider`（`"ipfs" | "cloud" | "none"`） — 将加密证明保存在 IPFS（`"ipfs"`）或 Verifik 托管的云存储（`"cloud"`）中，或仅临时返回而不存储（`"none"`）。

#### `onboardingSettings`
**类型：** Object
**必填：** 否

托管 onboarding 的体验行为、跳过 KYC 选项、续接链接以及完成后的重定向偏好设置。

#### `emailTemplates`
**类型：** Object（以语言代码为键的映射）
**必填：** 否

按语言覆盖 OTP 邮件文案（例如 `en`、`es`）。每个条目可包含 `subject`、`message` 和 `greeting` 等字段。在控制台邮件模板编辑器中编辑某种语言时，覆盖内容会保存在该键下，但**不会**设置默认发送语言。实际 OTP 邮件使用注册/邮箱验证请求中的 `language`（托管 SDK 会发送注册者的界面语言）。预览和**发送测试**使用编辑器中选定的语言。

#### `emailTemplateDesign`
**类型：** String
**必填：** 否

OTP 邮件布局变体（例如 `standard` 或 `custom`）。它决定模板字段的呈现方式；语言选择仍取自请求中的 `language`。

### 对象示例

```json
{
  "_id": "project_flow_123456789",
  "project": "project_123456789",
  "type": "onboarding",
  "status": "active",
  "version": 3,
  "name": "Complete Onboarding Flow",
  "description": "Full onboarding flow with email, phone, and biometric verification",
  "configuration": {
    "emailVerification": {
      "enabled": true,
      "required": true,
      "method": "verificationCode"
    },
    "phoneVerification": {
      "enabled": true,
      "required": true,
      "method": "sms",
      "countryCode": "+1"
    },
    "biometricVerification": {
      "enabled": true,
      "required": true,
      "livenessDetection": true,
      "antiSpoofing": true
    },
    "documentVerification": {
      "enabled": true,
      "required": true,
      "documentTypes": ["id", "passport", "driver_license"]
    },
    "securityThresholds": {
      "livenessScore": 0.8,
      "biometricScore": 0.85,
      "documentScore": 0.9
    }
  },
  "steps": [
    {
      "stepType": "email",
      "order": 1,
      "required": true,
      "config": {
        "verificationMethod": "verificationCode"
      }
    },
    {
      "stepType": "phone",
      "order": 2,
      "required": true,
      "config": {
        "verificationMethod": "sms"
      }
    },
    {
      "stepType": "biometric",
      "order": 3,
      "required": true,
      "config": {
        "livenessDetection": true
      }
    },
    {
      "stepType": "document",
      "order": 4,
      "required": true,
      "config": {
        "documentTypes": ["id", "passport"]
      }
    }
  ],
  "documents": {
    "attemptLimit": 3,
    "documentLiveness": {
      "enabled": true,
      "validateScreenReplay": true,
      "validatePrintedCopy": true,
      "validatePortraitSubstitution": true,
      "validateDigitalManipulation": true,
      "screenReplayCalibration": "REGULAR",
      "includeForensicReport": true
    }
  },
  "liveness": {
    "attemptLimit": 3,
    "minScore": 0.7,
    "kycType": "standard"
  },
  "humanAuthn": {
    "enabled": true,
    "mode": "human_id",
    "outputFormat": "qr_code",
    "tolerance": "REGULAR",
    "publicDataKeys": ["documentType", "country"],
    "livenessAtCreation": true
  },
  "storage": {
    "provider": "cloud"
  },
  "onboardingSettings": {
    "allowResume": true
  },
  "client": "client_123456789",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```
