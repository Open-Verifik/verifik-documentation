# Create an App Registration Document Validation

> Create a document validation for an app registration to verify identity documents
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-registrations/create-an-app-registration-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations/app-registration`

A Document Validation is an instance within Verifik's system that allows you to process and validate identity documents during the app registration process. This process ensures the authenticity of user documents and provides secure verification through various analysis methods.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | No | — | The base64 encoded image of the document that will be scanned and analyzed. Either image or backImage is required Example: `base64_encoded_document_image`. |
| `backImage` | `string` | No | — | The base64 encoded image of the back side of the document that will be scanned and analyzed. Either image or backImage is required Example: `base64_encoded_back_image`. |
| `force` | `boolean` | No | `s` | Use force to overwrite values from previous attempts. When set to true, this will allow creating a new document validation even if one already exists for the app registration. Defaults to false |

### Example Request Body

```json
{
  "image": "base64_encoded_document_image",
  "backImage": "base64_encoded_back_image",
  "force": true
}
```

### Sample Responses

#### 200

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
      "fullNameMatchPercentage": 0,
      "firstNameMatchPercentage": 0,
      "lastNameMatchPercentage": 0,
      "type": "validation",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  }
}
```

#### 422

```json
{
  "code": "MissingParameter",
  "message": "missing image"
}
```

#### 422 (Missing Image or BackImage)

```json
{
  "code": "MissingParameter",
  "message": "Either image or backImage must be provided"
}
```

#### 409

```json
{
  "code": "already_exists",
  "message": "409:already_exists"
}
```

#### 404 (App Registration Not Found)

```json
{
  "code": "appRegistration_not_found",
  "message": "404:appRegistration_not_found"
}
```

> **WARNING**
The JWT Token you should use when creating `App Registration Document Validations` is provided from the `App Registration` in creation. You must use the token returned when creating an [App Registration](/resources/app-registrations/create-an-app-registration) to authenticate this request.

### Notes

- **App Registration Required**: This endpoint requires an active app registration session. You must use the token returned from creating an App Registration.
- **At Least One Image Required**: Either `image` or `backImage` (or both) must be provided in the request.
- **Document Processing**: Documents are processed using OCR (Optical Character Recognition) to extract and validate information.
- **Status Values**: The document validation status can be `ASSESSING`, `VALIDATED`, `FAILED`, or other status values depending on the validation process.
- **Credit Charging**: This endpoint automatically charges credits from your SmartEnroll plan.
- **Force Flag**: Use the `force` parameter to overwrite existing document validations if needed.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/document-validations/app-registration
```

- Body params: `image`, `backImage`, `force`
