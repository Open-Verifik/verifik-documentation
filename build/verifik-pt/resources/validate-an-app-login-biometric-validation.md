# Validate an App Login Biometric Validation

> Process biometric data submitted by users to verify their identity and complete the validation process
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/validate-an-app-login-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/validate`

Process biometric data submitted by users to verify their identity and complete the validation process

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Base64 encoded image of the user's face for biometric validation. Example: `base64_encoded_image_data`. |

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

### Overview

A Biometric Validation is an instance within Verifik's system that allows you to process and validate user identities through facial recognition and liveness detection. This endpoint processes the biometric data submitted by users to verify their identity and complete the validation process. This is typically used after a user has completed their liveness detection session.

### Features

- **Biometric Verification**: Process facial recognition and liveness detection
- **Quality Assessment**: Analyze image quality and biometric template quality
- **Anti-Spoofing Protection**: Advanced security against fake biometric attempts
- **Risk Scoring**: Calculate risk scores for authentication decisions
- **Authentication Token**: Generate secure tokens for application access
- **Multiple Programming Languages**: Support for JavaScript, Python, PHP, and Swift
- **Comprehensive Results**: Detailed verification results and biometric data
- **Security Features**: Liveness session validation and secure token generation

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/biometric-validations/validate
```

- Body params: `image`
