# Smart Enroll Project Flow

> Create a project flow specifically configured for Smart Enroll onboarding
> Canonical docs: https://docs.verifik.co/resources/project-flows/create-a-project-flow/smart-enroll-project-flow/

### Endpoint

**POST** `https://api.verifik.co/v2/project-flows`

Create a project flow specifically configured for Smart Enroll onboarding

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | The project ID this flow belongs to Example: `<project>`. |
| `type` | `string` | Yes | — | Flow type: "onboarding" for Smart Enroll Example: `<type>`. |
| `name` | `string` | Yes | — | Name of the project flow Example: `<name>`. |
| `target` | `string` | Yes | — | Target type: "personal" or "business" Example: `<target>`. |
| `status` | `string` | Yes | — | Initial status: "draft" or "active" Example: `<status>`. |

### Example Request Body

```json
{
  "project": "<project>",
  "type": "<type>",
  "name": "<name>",
  "target": "<target>",
  "status": "<status>"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012346",
    "project": "64a1b2c3d4e5f6789012345",
    "type": "onboarding",
    "name": "Smart Enroll Project Flow",
    "target": "personal",
    "status": "draft",
    "version": 3,
    "signUpForm": {
      "fullName": true,
      "fullNameStyle": "separate",
      "email": true,
      "emailGateway": "mailgun",
      "phone": true,
      "phoneGateway": "whatsapp",
      "countryCode": "US",
      "showTermsAndConditions": true,
      "showPrivacyNotice": true
    },
    "documents": {
      "attemptLimit": 3,
      "criminalHistoryVerification": true,
      "informationVerification": true,
      "screening": true,
      "verificationMethods": [
        "SCAN_PROMPT"
      ],
      "documentTypes": [
        {
          "country": "United States",
          "configurations": [
            {
              "active": true,
              "documentCategory": "government_id",
              "documentTemplates": []
            }
          ]
        }
      ]
    },
    "liveness": {
      "attemptLimit": 3,
      "minScore": 0.65,
      "searchMinScore": 0.8,
      "searchMode": "FAST"
    },
    "steps": {
      "document": "mandatory",
      "liveness": "mandatory"
    },
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

#### 400

```json
{
  "message": "Invalid project ID format",
  "code": "BadRequest"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

Create a project flow specifically configured for Smart Enroll onboarding. This flow is optimized for the Smart Enroll system and includes all necessary configurations for a complete onboarding experience.

## Features

- **Smart Enroll Optimized**: Pre-configured for Smart Enroll onboarding flows
- **Complete Configuration**: Includes sign-up form, documents, and liveness settings
- **Flexible Setup**: Customize document types and verification methods
- **Security Features**: Criminal history and information verification included
- **Multiple Countries**: Support for various country configurations

## Notes

- This flow is specifically designed for Smart Enroll onboarding processes
- The flow includes all necessary configurations for a complete verification journey
- Document verification methods can be customized based on your needs
- Liveness detection is configured with appropriate thresholds for security
- Onboarding flows are always stored and served in the version 3 layout shown above. If you send the older layout (`onboardingSettings.signUpForm`), the response returns the flow as you sent it, and later reads return it in the version 3 layout

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/project-flows
```

- Body params: `project`, `type`, `name`, `target`, `status`
