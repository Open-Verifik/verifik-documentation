# Create Project

> Create a new KYC project with optional project flow configuration
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/projects/projects-create/

### Endpoint

**POST** `https://api.verifik.co/v3/projects`

Create a new KYC project with complete configuration. You can create a basic project with minimal fields or include a complete project flow configuration in a single request.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Project name (max 60 characters) Example: `My KYC Project`. |
| `allowedCountries` | `array` | Yes | — | Countries allowed to enroll. Use country names (for example "United States") or "All" for every country. Document acceptance is still configured per country on the project flow. |
| `defaultLanguage` | `string` | No | `enrollee` | Default enrollee UI / OTP locale when the request omits language (for example en, es). Default: "en". |
| `contactEmail` | `string` | Yes | — | Contact email (valid email format) Example: `admin@example.com`. |
| `privacyUrl` | `string` | Yes | — | Privacy policy URL (valid URL format) Example: `https://example.com/privacy`. |
| `termsAndConditionsUrl` | `string` | Yes | — | Terms and conditions URL (valid URL format) Example: `https://example.com/terms`. |
| `dataProtection` | `object` | Yes | — | Data protection officer information |
| `identifier` | `string` | No | — | Project identifier |
| `currentStep` | `number` | No | — | Current configuration step |
| `lastStep` | `number` | No | — | Last completed step |
| `demoMode` | `boolean` | No | — | Enable demo mode for testing |
| `demoOTP` | `string` | No | — | Demo OTP (6 digits) - auto-generated if not provided |
| `branding` | `object` | No | — | Project branding configuration |
| `projectFlow` | `object` | No | — | Project flow configuration |
| `projectFlowType` | `string` | No | — | Project flow type (required if projectFlow provided) |

### Example Request Body

```json
{
  "name": "My KYC Project",
  "allowedCountries": [
    "United States"
  ],
  "contactEmail": "admin@example.com",
  "privacyUrl": "https://example.com/privacy",
  "termsAndConditionsUrl": "https://example.com/terms",
  "dataProtection": {
    "name": "John Doe",
    "email": "dpo@example.com",
    "address": "123 Main St",
    "city": "New York",
    "country": "United States",
    "postalCode": "10001"
  }
}
```

### Sample Responses

#### 201

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "My KYC Project",
    "identifier": null,
    "contactEmail": "admin@example.com",
    "privacyUrl": "https://example.com/privacy",
    "termsAndConditionsUrl": "https://example.com/terms",
    "status": "draft",
    "currentStep": 0,
    "lastStep": 0,
    "demoMode": false,
    "demoOTP": null,
    "allowedCountries": [
      "United States",
      "Canada"
    ],
    "dataProtection": {
      "name": "John Doe",
      "email": "dpo@example.com",
      "address": "123 Main St",
      "address2": "",
      "city": "New York",
      "country": "United States",
      "postalCode": "10001"
    },
    "branding": {
      "bgColor": "#01236D",
      "tabColor": "#01236D",
      "borderColor": "#B2BDD3",
      "buttonColor": "#B2BDD3",
      "buttonTxtColor": "#FFFFFF",
      "secondaryButtonColor": "#B2BDD3",
      "secondaryButtonTextColor": "#FFFFFF",
      "txtColor": "#8091B6",
      "titleColor": "#000000",
      "logo": null,
      "rightImage": null,
      "rightImagePosition": "center center",
      "rightBackgroundColor": "white"
    },
    "projectFlows": "64a1b2c3d4e5f6789012346",
    "version": 2,
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T10:00:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "Invalid request body",
  "code": "BadRequest",
  "status": 400,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 401,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403 (2)

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 403,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 409

```json
{
  "message": "Country not supported. contact support to help you include your country to our list.",
  "code": "MissingParameter",
  "status": 409,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### Data Protection Object

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | Yes | DPO name |
| `email` | string | Yes | DPO email (valid email format) |
| `address` | string | Yes | Primary address |
| `address2` | string | No | Secondary address |
| `city` | string | Yes | City |
| `country` | string | Yes | Country |
| `postalCode` | string | Yes | Postal code (3-12 characters, alphanumeric with spaces and hyphens) |

#### Project Flow Object

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `target` | string | Yes | Target audience (`personal`) |
| `type` | string | Yes | Flow type (`onboarding`) |
| `signUpForm` | object | No | Sign-up form configuration |
| `documents` | object | No | Document verification settings |
| `liveness` | object | No | Biometric verification settings |
| `steps` | object | No | Step configuration |
| `integrations` | object | No | Integration settings |

### Notes

- **Demo Mode**: When `demoMode: true` without `demoOTP`, the system auto-generates a random 6-digit OTP. In development environments, demo mode is automatically enabled.
- **Project Flow**: For production use, create complete projects with projectFlow configuration in a single request to ensure consistency.
- **Validation**: All fields are validated; missing required fields or invalid values result in validation errors.
- **Data Protection**: The `postalCode` must be 3-12 characters, alphanumeric with spaces and hyphens allowed.
- **Document Types**: When `steps.document` is not "skip", `verificationMethods` and `documentTypes` are required.
- **Liveness**: `minScore` range: 0.52–0.9; `searchMinScore` range: 0.7–0.95.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v3/projects
```

- Body params: `name`, `allowedCountries`, `defaultLanguage`, `contactEmail`, `privacyUrl`, `termsAndConditionsUrl`, `dataProtection`, `identifier`, `currentStep`, `lastStep`, `demoMode`, `demoOTP`, `branding`, `projectFlow`, `projectFlowType`
