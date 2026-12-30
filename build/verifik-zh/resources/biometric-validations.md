# 生物识别验证

> 处理并验证用户生物识别数据的核心验证系统

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/biometric-validations/
### 概述

生物识别验证是 Verifik 的核心验证系统，在身份验证和注册过程中处理并验证用户的生物识别数据。您可以把它看作安全检查点，通过人脸识别和活体检测核验生物特征身份，确保用户就是其声称的本人。

### 生物识别验证的工作原理

每个生物识别验证代表一次处理用户所提交生物识别数据的验证会话。当用户在注册、登录或账户验证过程中拍摄自拍或提供生物识别数据时，Verifik 会创建一个生物识别验证来分析数据并确认用户身份。

目前，生物识别验证支持以下类型：

* **validation** - 标准生物识别验证流程
* **login** - 用于用户身份验证的生物识别验证
* **onboarding** - 用于新用户注册的生物识别验证
* **liveness** - 活体检测与防伪

### 生物识别验证跟踪的内容

生物识别验证是处理生物识别各个方面的综合验证系统：

#### 生物识别信息：
* 人脸识别与身份匹配
* 活体检测与防伪
* 质量评估与图像分析
* 用户身份核验

#### 验证流程：
* 图像采集与处理
* 生物特征模板生成
* 身份匹配与比对
* 活体检测与验证

#### 安全功能：
* 防伪与欺诈检测
* 质量评估与验证
* 模板匹配与比对
* 风险评估与评分

### API 接口

#### 创建生物识别验证
```http
POST https://api.verifik.co/v2/biometric-validations
```

#### 列出所有生物识别验证
```http
GET https://api.verifik.co/v2/biometric-validations
```

#### 获取生物识别验证
```http
GET https://api.verifik.co/v2/biometric-validations/{validationId}
```

### 生物识别验证对象结构

```json
{
  "id": "biometric_validation_123456789",
  "userId": "user_123456789",
  "status": "completed",
  "type": "validation",
  "biometricData": {
    "faceImage": "base64_encoded_image",
    "template": "biometric_template_data",
    "quality": "good"
  },
  "verificationResults": {
    "livenessDetection": "passed",
    "identityMatch": "passed",
    "qualityScore": 0.95,
    "antiSpoofing": "passed"
  },
  "riskScore": 0.05,
  "createdAt": "2024-01-15T10:30:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```

### 使用场景

- **用户身份验证**：通过生物识别验证核实身份
- **账户注册**：在注册时确认用户身份
- **防范欺诈**：检测并防止生物特征伪造攻击
- **安全**：通过生物识别验证增强账户安全
