# 确认应用登录生物识别验证

> 处理用户提交的生物识别数据，以核验其身份并完成验证流程
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/validate-an-app-login-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/validate`

处理用户提交的生物识别数据，以核验其身份并完成验证流程

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | 用于生物识别验证的用户人脸 Base64 编码图像。 Example: `base64_encoded_image_data`. |

### Example Request Body

```json
{
  "image": "base64_encoded_image_data"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "biometric_validation_123456789",
    "status": "completed",
    "verificationResults": {
      "livenessDetection": "passed",
      "identityMatch": "passed",
      "qualityScore": 0.95,
      "antiSpoofing": "passed"
    },
    "biometricData": {
      "faceImage": "base64_encoded_image",
      "template": "biometric_template_data",
      "quality": "good",
      "livenessScore": 0.95
    },
    "riskScore": 0.05,
    "completedAt": "2024-01-15T10:32:00Z",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 400

```json
{
  "error": "Invalid biometric data",
  "message": "INVALID_BIOMETRIC_DATA"
}
```

#### 400 (Liveness Failed)

```json
{
  "error": "Liveness detection failed",
  "message": "LIVENESS_DETECTION_FAILED"
}
```

#### 400 (Identity Failed)

```json
{
  "error": "Identity verification failed",
  "message": "IDENTITY_VERIFICATION_FAILED"
}
```

### 概述

生物识别验证是 Verifik 系统中的一个实例，可通过人脸识别和活体检测来处理和验证用户身份。此接口处理用户提交的生物识别数据，以核验其身份并完成验证流程，通常在用户完成活体检测会话之后使用。

### 功能

- **生物识别核验**：处理人脸识别和活体检测
- **质量评估**：分析图像质量和生物识别模板质量
- **防伪保护**：针对虚假生物识别尝试的高级安全防护
- **风险评分**：为认证决策计算风险分数
- **认证令牌**：生成用于访问应用的安全令牌
- **多种编程语言**：支持 JavaScript、Python、PHP 和 Swift
- **全面的结果**：详细的核验结果和生物识别数据
- **安全功能**：活体检测会话验证和安全令牌生成

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/biometric-validations/validate
```

- 请求体参数：`image`
