# 证件验证

> 处理并验证用户身份证件的核心验证系统

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/document-validations/
### 概述

证件验证是 Verifik 的核心验证系统，在应用注册过程中处理并验证用户的身份证件。您可以把它看作质量控制系统，确保证件真实、可读，并与用户声称的身份相符。

### 证件验证的工作原理

每个证件验证代表一次处理用户所提交身份证件的验证会话。当用户上传或扫描其身份证、护照或驾照时，Verifik 会创建一个证件验证来分析证件、提取信息并验证其真实性。

目前，证件验证支持以下类型：

* **validation** - 标准证件验证流程
* **login** - 用于登录流程的证件验证
* **signup** - 用于新用户注册的证件验证
* **ocr** - 光学字符识别处理
* **demo** - 用于演示和测试

### 证件验证跟踪的内容

证件验证是处理身份证件各个方面的综合验证系统：

#### 证件信息

* 证件类型和类别（身份证、护照、驾照）
* 证件号码和身份识别详情
* 国家和国籍核验
* 年龄和性别信息提取

#### 核验流程

* 输入方式（相机、文件上传或未设置）
* 证件质量和可读性评估
* OCR 文本提取与验证
* 安全特征核验

#### 验证结果

* 证件真实性核验
* 信息准确性验证
* 防伪特征检测
* 风险评估与评分

### API 接口

#### 创建证件验证

`POST https://api.verifik.co/v2/document-validations`

#### 列出所有证件验证

`GET https://api.verifik.co/v2/document-validations`

#### 获取证件验证

`GET https://api.verifik.co/v2/document-validations/{validationId}`

#### 更新证件验证

`PUT https://api.verifik.co/v2/document-validations/{validationId}`

#### 删除证件验证

`DELETE https://api.verifik.co/v2/document-validations/{validationId}`

### Document Validation 对象结构

```json
{
  "id": "validation_123456789",
  "documentType": "passport",
  "status": "completed",
  "documentInfo": {
    "documentNumber": "123456789",
    "country": "US",
    "nationality": "American",
    "firstName": "John",
    "lastName": "Doe",
    "dateOfBirth": "1990-01-15",
    "gender": "Male"
  },
  "verificationResults": {
    "authenticity": "passed",
    "quality": "good",
    "ocrAccuracy": 0.98,
    "securityFeatures": "detected"
  },
  "riskScore": 0.15,
  "createdAt": "2024-01-15T10:30:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```

### 使用场景

* 身份核验 - 通过证件验证核实用户身份
* 合规 - 满足证件核验的监管要求
* 防范欺诈 - 检测伪造或篡改的证件
* 数据提取 - 从身份证件中提取结构化数据
}
```

## Use Cases

- **Identity Verification**: Verify user identity through document validation
- **Compliance**: Meet regulatory requirements for document verification
- **Fraud Prevention**: Detect fraudulent or manipulated documents
- **Data Extraction**: Extract structured data from identity documents
