# Document Validation 对象

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/the-document-validation-object/
### 概述

Document Validation 对象表示您的 Verifik 项目中的证件验证流程。该对象包含跟踪和管理证件验证请求所需的全部信息，包括证件扫描、OCR 处理和验证结果。

### 属性

#### `appRegistration`

类型：string（引用 ID）
必填：否

对与此证件验证关联的 AppRegistration 对象的引用。

#### `client`

类型：string（引用 ID）
必填：否

对与此证件验证关联的 Client 对象的引用。

#### `project`

类型：string（引用 ID）
必填：否

对与此证件验证关联的 Project 对象的引用。

#### `projectFlow`

类型：string（引用 ID）
必填：否

对与此证件验证关联的 ProjectFlow 对象的引用。

#### `status`

类型：String
必填：是

证件验证流程的当前状态。可以是：

* `"new"` - 验证请求已创建但尚未处理（默认）
* `"pending"` - 证件正在处理中
* `"completed"` - 证件验证成功完成
* `"failed"` - 证件验证失败
* `"expired"` - 验证会话已过期

#### `documentType`

类型：String
必填：是

所验证的证件类型：

* `"id"` - 国民身份证
* `"passport"` - 护照
* `"driver_license"` - 驾驶证
* `"other"` - 其他证件类型

#### `country`

类型：String
必填：是

证件签发国家/地区的代码（例如 "US"、"CO"、"MX"）。

#### `documentData`

Type: Object
必填：否

包含提取的证件数据：

* `firstName` - 证件上的名字
* `lastName` - 证件上的姓氏
* `middleName` - 证件上的中间名
* `documentNumber` - 证件号码
* `birthDate` - 出生日期
* `expirationDate` - 证件到期日
* `issueDate` - 证件签发日期
* `gender` - 性别
* `nationality` - 国籍

#### `ocrResults`

Type: Object
必填：否

包含 OCR 处理结果：

* `confidence` - OCR 置信度分数
* `rawText` - 提取的原始文本
* `fields` - 结构化字段提取结果

#### `validationResults`

Type: Object
必填：否

包含验证结果：

* `documentAuthenticity` - 证件真实性检查结果
* `dataConsistency` - 数据一致性检查结果
* `livenessDetection` - 活体检测结果
* `antiSpoofing` - 防伪检测结果

#### `images`

Type: Object
必填：否

包含证件图像：

* `frontImage` - 正面图像（base64）
* `backImage` - 背面图像（base64）
* `selfieImage` - 用于比对的自拍图像

#### `riskScore`

类型：Number
必填：否

验证的风险评估分数。

#### `age`

类型：String
必填：否

根据出生日期计算的年龄。

#### `backUrl`

类型：String
必填：否

验证后返回的重定向 URL。

#### `frontUrl`

类型：String
必填：否

验证后重定向到前端的 URL。

#### `documentLiveness`

Type: string (reference id) | Object
必填：否

对关联的 [`DocumentLiveness`](/verifik-zh/resources/the-document-liveness-object) 记录的引用（或已展开的摘要对象）。该记录在 SmartEnroll 第 2 步（`projectFlow.documents.documentLiveness.enabled`）中自动创建，或通过 SmartScan 重新运行（带 `documentValidationId` 的 `POST /v2/document-liveness`）附加。包括 `isLive`、`aggregatedScore`、各流水线概率、`decisionConfidence` 以及可选的 `forensicAnalysis`。

#### `manualReviewLog`

Type: Array of Object
必填：否

人工证件核验和人工姓名审核操作（`PUT /v2/document-validations/:id/manual-verification` 和 `PUT /v2/document-validations/:id/manual-name-review`）的审计历史，记录审核人、`namesMatch`、`note` 和 `reviewedAt`。

#### `createdAt`

类型：Date
必填：是

证件验证的创建时间。

#### `updatedAt`

类型：Date
必填：是

证件验证的最后更新时间。

#### `completedAt`

类型：Date
必填：否

证件验证成功完成的时间。

### 对象示例

```json
{
  "_id": "document_validation_123456789",
  "appRegistration": "reg_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "status": "VALIDATED",
  "documentType": "CC",
  "country": "CO",
  "documentData": {
    "firstName": "John",
    "lastName": "Doe",
    "middleName": "Michael",
    "documentNumber": "123456789",
    "birthDate": "1990-01-15",
    "expirationDate": "2030-01-15",
    "issueDate": "2020-01-15",
    "gender": "M",
    "nationality": "CO"
  },
  "ocrResults": {
    "confidence": 0.95,
    "rawText": "REPUBLICA DE COLOMBIA...",
    "fields": {
      "firstName": "John",
      "lastName": "Doe"
    }
  },
  "documentLiveness": {
    "_id": "69001b0d3440483cbaae2d68",
    "isLive": true,
    "aggregatedScore": 0.8921,
    "screenReplayScore": 0.9412
  },
  "manualReviewLog": [],
  "riskScore": 0.05,
  "age": "34",
  "createdAt": "2026-10-30T10:30:00Z",
  "updatedAt": "2026-10-30T10:32:00Z",
  "completedAt": "2026-10-30T10:32:00Z"
}
```

### 功能

- **唯一标识**：每个验证都有唯一 ID 供引用
- **多种状态**：支持验证流程的不同状态
- **证件类型**：支持身份证、护照、驾照等
- **提取数据**：从证件中提取的完整信息
- **OCR 处理**：光学字符识别结果
- **验证结果**：真实性与一致性核验
- **图像**：base64 格式的正面、背面和自拍图像
- **风险评估**：验证的风险分数
- **完整时间戳**：创建、更新和完成的记录
- **上下文信息**：客户端、项目和项目流程数据
