# The Project Flow Object

> Canonical docs: https://docs.verifik.co/resources/project-flows/the-project-flow-object/
### Overview

The Project Flow object represents flow configurations for projects in Verifik. Project Flows define various data points that Verifik will use to perform validations using passwordless and liveness detection technologies.

### Attributes

#### `project`
**Type:** string (reference id)
**Required:** Yes

The project is the `_id` generated when creating a project correctly.

#### `type`
**Type:** String
**Required:** Yes

The type determines what type of service you want to generate in this project flow. Can be:
* `"login"` - For existing users to access your system
* `"onboarding"` - For new users to enroll and create accounts

#### `status`
**Type:** String
**Required:** Yes

The current status of the project flow. Can be:
* `"draft"` - Project flow is in draft mode
* `"active"` - Project flow is active and can be used
* `"paused"` - Project flow is paused

Only "active" projects can be used.

#### `version`
**Type:** Number
**Required:** No

Version number of the project flow. Defaults to 1.

#### `name`
**Type:** String
**Required:** Yes

Name of the project flow for identification purposes.

#### `description`
**Type:** String
**Required:** No

Description of the project flow and its purpose.

#### `configuration`
**Type:** Object
**Required:** Yes

Configuration object containing flow-specific settings:
* `emailVerification` - Email verification settings
* `phoneVerification` - Phone verification settings
* `biometricVerification` - Biometric verification settings
* `documentVerification` - Document verification settings
* `securityThresholds` - Security threshold settings
* `searchModes` - Search mode configurations

#### `steps`
**Type:** Array
**Required:** Yes

Array of steps that define the flow sequence:
* `stepType` - Type of step (e.g., "email", "phone", "biometric", "document")
* `order` - Order of the step in the flow
* `required` - Whether the step is required
* `config` - Step-specific configuration

#### `client`
**Type:** string (reference id)
**Required:** Yes

Reference to the client who owns this project flow.

#### `createdAt`
**Type:** Date
**Required:** Yes

Timestamp when the project flow was created.

#### `updatedAt`
**Type:** Date
**Required:** Yes

Timestamp when the project flow was last updated.

#### `documents`
**Type:** Object
**Required:** No

Document capture and verification settings, including `attemptLimit`, `verificationMethods`, `documentTypes`, `informationVerification`, `criminalHistoryVerification`, `screening`, `colombianBarcodeValidation`, and **`documentLiveness`** (`{ enabled, validateScreenReplay, validatePrintedCopy, validatePortraitSubstitution, validateDigitalManipulation, screenReplayCalibration, printedCopyCalibration, portraitSubstitutionCalibration, digitalManipulationCalibration, includeForensicReport, saveImage }`).

#### `liveness`
**Type:** Object
**Required:** No

Biometric liveness settings: `attemptLimit` (`1`–`5`), `minScore` (`0.52`–`0.9`), `searchMinScore` (`0.7`–`0.95`), `searchMode` (`"FAST" | "ACCURATE"`), and **`kycType`** (controls standard biometric KYC vs. unified HumanID biometric capture).

#### `humanAuthn`
**Type:** Object
**Required:** No

Unified **HumanID (HumanAuthn)** configuration merged into SmartEnroll flows:
* `enabled` (`Boolean`) — Enables zero-knowledge HumanID credential minting upon onboarding completion.
* `mode` (`String`) — Credential mode (e.g., `"human_id"`, `"zk_face_proof"`).
* `outputFormat` (`String`) — Output format (e.g., `"qr_code"`, `"raw"`).
* `tolerance` (`String`) — Biometric decryption tolerance (`"REGULAR"`, `"SOFT"`, `"HARD"`).
* `publicDataKeys` (`String[]`) — Non-sensitive fields embedded as public metadata on the HumanID artifact.
* `livenessAtCreation` (`Boolean`) — Enforces biometric liveness before generating the HumanID credential.

#### `storage`
**Type:** Object
**Required:** No

Storage backend for generated HumanID credentials:
* `provider` (`"ipfs" | "cloud" | "none"`) — Persist encrypted proof on IPFS (`"ipfs"`), Verifik managed cloud storage (`"cloud"`), or return ephemerally without storage (`"none"`).

#### `onboardingSettings`
**Type:** Object
**Required:** No

Hosted onboarding UX behavior, skip-KYC options, resume links, and completion redirect preferences.

#### `emailTemplates`
**Type:** Object (map keyed by language code)
**Required:** No

Per-locale OTP email copy overrides (for example `en`, `es`). Each entry may include fields such as `subject`, `message`, and `greeting`. Editing a language in the dashboard email template editor stores overrides under that key; it does **not** set a default send language. Live OTP emails use the `language` on the registration / email-validation request (the hosted SDK sends the enrollee UI language). Preview and **Send Test** use the language selected in the editor.

#### `emailTemplateDesign`
**Type:** String
**Required:** No

OTP email layout variant (for example `standard` or `custom`). Applies to how template fields are rendered; language selection still comes from the request `language`.

### Example Object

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
