# Create an App Registration Document Validation

> Create a document validation for an app registration to verify identity documents

> Canonical docs: https://docs.verifik.co/resources/document-validations/create-an-app-registration-document-validation/
### Endpoint

```
POST https://api.verifik.co/v2/document-validations/app-registration
```

A Document Validation is an instance within Verifik's system that allows you to process and validate identity documents during the app registration process. This process ensures the authenticity of user documents and provides secure verification through various analysis methods.

> **WARNING**
The JWT Token you should use when creating `App Registration Document Validations` is provided from the `App Registration` in creation. You must use the token returned when creating an [App Registration](/resources/app-registrations/create-an-app-registration) to authenticate this request.

### Headers

| Name | Value |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Params

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `image` | string | No | The base64 encoded image of the document that will be scanned and analyzed. Either `image` or `backImage` is required |
| `backImage` | string | No | The base64 encoded image of the back side of the document that will be scanned and analyzed. Either `image` or `backImage` is required |
| `force` | boolean | No | Use `force` to overwrite values from previous attempts. When set to `true`, this will allow creating a new document validation even if one already exists for the app registration. Defaults to `false` |

### Request

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch("https://api.verifik.co/v2/document-validations/app-registration", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    },
    body: JSON.stringify({
      image: "base64_encoded_document_image",
      backImage: "base64_encoded_back_image",
      force: true
    }),
  });
  console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/document-validations/app-registration");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN")
]);
$body = json_encode([
    "image" => "base64_encoded_document_image",
    "backImage" => "base64_encoded_back_image",
    "force" => true
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, $body);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/document-validations/app-registration"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"
}
payload = {
    "image": "base64_encoded_document_image",
    "backImage": "base64_encoded_back_image",
    "force": True
}
r = requests.post(url, json=payload, headers=headers)
print(r.json())
```

#### Go

```go
package main

import (
    "bytes"
    "encoding/json"
    "fmt"
    "net/http"
    "os"
)

func main() {
    payload := map[string]interface{}{
        "image": "base64_encoded_document_image",
        "backImage": "base64_encoded_back_image",
        "force": true,
    }
    b, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/document-validations/app-registration", bytes.NewBuffer(b))
    req.Header.Set("Content-Type", "application/json")
    req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_TOKEN"))
    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()
    var out map[string]interface{}
    json.NewDecoder(resp.Body).Decode(&out)
    fmt.Println(out)
}
```

### Response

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

This error occurs when a document validation already exists for the app registration and the `force` parameter is not set to `true`.

#### 404 (App Registration Not Found)

```json
{
    "code": "appRegistration_not_found",
    "message": "404:appRegistration_not_found"
}
```

#### 404 (Document Settings Not Set)

```json
{
    "code": "document_settings_not_set",
    "message": "404:document_settings_not_set"
}
```

### Colombian cédula barcode {#colombian-cedula-barcode}

When the SmartEnroll **project** (or project flow) has **`colombianBarcodeValidation`** enabled, sending **`backImage`** for a Colombian **CC** capture triggers PDF417 barcode read and cross-check against OCR / enrollment fields. Results appear on the document validation payload (for example under OCR extraction as **`barcodeValidation`**) with the same verdicts as [Colombia — Cédula barcode](/identity-validation/colombia/colombian-cedula-barcode): `confirmed`, `mismatch`, or `unreadable`.

You do not pass a separate flag on this endpoint—the project setting controls whether the barcode step runs. For direct API access outside hosted enrollment, use `POST /v2/co/cedula/barcode` or enable **`colombianBarcodeValidation`** on [Scan Agent](/ocr-engines/scan-agent).

### Notes

- **App Registration Required**: This endpoint requires an active app registration session. You must use the token returned from creating an App Registration.
- **At Least One Image Required**: Either `image` or `backImage` (or both) must be provided in the request.
- **Document Processing**: Documents are processed using OCR (Optical Character Recognition) to extract and validate information.
- **Status Values**: The document validation status can be `ASSESSING`, `VALIDATED`, `FAILED`, or other status values depending on the validation process.
- **Credit Charging**: This endpoint automatically charges credits from your SmartEnroll plan.
- **Force Flag**: Use the `force` parameter to overwrite existing document validations if needed.
