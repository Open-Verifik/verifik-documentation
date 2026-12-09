# Create an App Registration Document Validation

> Create a document validation for an app registration to verify identity documents
> Canonical docs: https://docs.verifik.co/resources/document-validations/create-an-app-registration-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations/app-registration`

Submit front and/or back document images for an active SmartEnroll App Registration session. Runs OCR extraction, applies project-level Colombian PDF417 barcode cross-checking when enabled, and links the validation to the enrollee.

- Requires App Registration JWT
- Auto Colombian Barcode (Project Flow)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <app_registration_token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Conditional | — | Base64-encoded front document image. Either `image` or `backImage` is required. Example: `base64_encoded_document_image`. |
| `backImage` | `string` | Conditional | — | Base64-encoded rear document image. Either `image` or `backImage` is required. Example: `base64_encoded_back_image`. |
| `force` | `boolean` | No | `false` | Overwrite a previous document validation attempt on the same App Registration. Example: `true`. |
| `barcodeReadAttempts` | `integer` | No | — | Optional barcode decode retry budget (`1`–`20`) when Colombian barcode validation is enabled on the project. |

At least one of `image` or `backImage` must be provided.

### Example Request Body

```json
{
  "image": "base64_encoded_document_image",
  "backImage": "base64_encoded_back_image",
  "force": true
}
```

### Sample Responses

#### 200 OK

Document validation created and linked to the App Registration.

```json
{
  "data": {
    "documentValidation": {
      "_id": "507f1f77bcf86cd799439011",
      "appRegistration": "507f1f77bcf86cd799439012",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439014",
      "projectFlow": "507f1f77bcf86cd799439015",
      "documentType": "Passport",
      "documentCategory": "ID",
      "status": "ASSESSING",
      "validationMethod": "OCR",
      "inputMethod": "FILE_UPLOAD",
      "imageValidated": false,
      "namesMatch": false,
      "type": "validation",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  }
}
```

#### 409 Already Exists

```json
{
  "code": "already_exists",
  "message": "409:already_exists"
}
```

#### 422 Missing Image

```json
{
  "code": "MissingParameter",
  "message": "Either image or backImage must be provided"
}
```

#### 404 Not Found

```json
{
  "code": "appRegistration_not_found",
  "message": "404:appRegistration_not_found"
}
```

> **WARNING: App Registration Token Required**
You must authenticate this endpoint with the JWT `token` returned when creating an [App Registration](/resources/app-registrations/create-an-app-registration).

## Colombian cédula barcode {#colombian-cedula-barcode}

When the SmartEnroll **project** (or project flow) has **`colombianBarcodeValidation`** enabled, sending **`backImage`** for a Colombian **CC** capture triggers PDF417 barcode read and cross-check against OCR / enrollment fields. Results appear on the document validation payload (for example under OCR extraction as **`barcodeValidation`**) with the same verdicts as [Colombia — Cédula barcode](/identity-validation/colombia/colombian-cedula-barcode): `confirmed`, `mismatch`, or `unreadable`.

You do not pass a separate flag on this endpoint—the project setting controls whether the barcode step runs. For direct API access outside hosted enrollment, use `POST /v2/co/cedula/barcode` or enable **`colombianBarcodeValidation`** on [Scan Agent](/ocr-engines/scan-agent).

## Notes

- **At Least One Image Required**: Either `image` or `backImage` (or both) must be provided.
- **Credit Charging**: Automatically charges credits from your SmartEnroll plan.
- **Force Flag**: Set `force: true` to replace an existing document validation attempt on the same App Registration.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/document-validations/app-registration
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <app_registration_token>`
- Body params: `image` (conditional), `backImage` (conditional), `force` (boolean), `barcodeReadAttempts` (1–20).
