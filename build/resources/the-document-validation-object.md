# The Document Validation Object

> Canonical docs: https://docs.verifik.co/resources/the-document-validation-object/
### Overview

The Document Validation object represents the process of verifying documents within your Verifik projects. This object contains all the information needed to track and manage document verification requests, including document scanning, OCR processing, and validation results.

### Attributes

#### `appRegistration`

Type: string (reference id)
Required: No

Reference to the AppRegistration object associated with this document validation.

#### `client`

Type: string (reference id)
Required: No

Reference to the Client object associated with this document validation.

#### `project`

Type: string (reference id)
Required: No

Reference to the Project object associated with this document validation.

#### `projectFlow`

Type: string (reference id)
Required: No

Reference to the ProjectFlow object associated with this document validation.

#### `status`

Type: String
Required: Yes

The current status of the document validation process. Can be:

* `"new"` - Validation request created but not yet processed (default)
* `"pending"` - Document is being processed
* `"completed"` - Document validation completed successfully
* `"failed"` - Document validation failed
* `"expired"` - Validation session has expired

#### `documentType`

Type: String
Required: Yes

The type of document being validated:

* `"id"` - National ID card
* `"passport"` - Passport
* `"driver_license"` - Driver's license
* `"other"` - Other document type

#### `country`

Type: String
Required: Yes

The country code where the document was issued (e.g., "US", "CO", "MX").

#### `documentData`

Type: Object
Required: No

Contains the extracted document data:

* `firstName` - First name from document
* `lastName` - Last name from document
* `middleName` - Middle name from document
* `documentNumber` - Document number
* `birthDate` - Birth date
* `expirationDate` - Document expiration date
* `issueDate` - Document issue date
* `gender` - Gender
* `nationality` - Nationality

#### `ocrResults`

Type: Object
Required: No

Contains OCR processing results:

* `confidence` - OCR confidence score
* `rawText` - Raw extracted text
* `fields` - Structured field extraction results

#### `validationResults`

Type: Object
Required: No

Contains validation results:

* `documentAuthenticity` - Document authenticity check result
* `dataConsistency` - Data consistency check result
* `livenessDetection` - Liveness detection result
* `antiSpoofing` - Anti-spoofing detection result

#### `images`

Type: Object
Required: No

Contains document images:

* `frontImage` - Front side image (base64)
* `backImage` - Back side image (base64)
* `selfieImage` - Selfie image for comparison

#### `riskScore`

Type: Number
Required: No

Risk assessment score for the validation.

#### `age`

Type: String
Required: No

Calculated age from birth date.

#### `backUrl`

Type: String
Required: No

URL to redirect back to after validation.

#### `frontUrl`

Type: String
Required: No

URL to redirect to front after validation.

#### `documentLiveness`

Type: string (reference id) | Object
Required: No

Reference (or populated summary object) to the linked [`DocumentLiveness`](/resources/the-document-liveness-object) record created automatically during SmartEnroll Step 2 (`projectFlow.documents.documentLiveness.enabled`) or attached via a SmartScan re-run (`POST /v2/document-liveness` with `documentValidationId`). Includes `isLive`, `aggregatedScore`, per-pipeline probabilities, `decisionConfidence`, and optional `forensicAnalysis`.

#### `manualReviewLog`

Type: Array of Object
Required: No

Audit history of manual document verification and manual name-review actions (`PUT /v2/document-validations/:id/manual-verification` and `PUT /v2/document-validations/:id/manual-name-review`), recording reviewer, `namesMatch`, `note`, and `reviewedAt`.

#### `createdAt`

Type: Date
Required: Yes

Timestamp when the document validation was created.

#### `updatedAt`

Type: Date
Required: Yes

Timestamp when the document validation was last updated.

#### `completedAt`

Type: Date
Required: No

Timestamp when the document validation was completed successfully.

### Example Object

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

### Features

- **Unique Identification**: Each validation has a unique ID for reference
- **Multiple States**: Support for different validation process states
- **Document Types**: Support for IDs, passports, driver's licenses, and others
- **Extracted Data**: Complete information extracted from the document
- **OCR Processing**: Optical character recognition results
- **Validation Results**: Authenticity and consistency verification
- **Images**: Front, back, and selfie images in base64
- **Risk Assessment**: Risk score for the validation
- **Complete Timestamps**: Record of creation, update, and completion
- **Context Information**: Client, project, and project flow data
