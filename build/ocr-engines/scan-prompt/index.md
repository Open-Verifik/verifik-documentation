# Scan Prompt

> OCR API with prompt-based text extraction for legal documents
> Canonical docs: https://docs.verifik.co/ocr-engines/scan-prompt/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-prompt`

Prompt-driven AI OCR extraction for identity and legal documents. Automatically detects document types, applies system or custom prompt templates, supports back-side capture, and classifies Colombian CC vs DRCC mismatches.

- Custom Prompt Templates
- Auto Document Classification

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Front document image in Base64 encoded format (data URI or raw Base64) or an HTTPS URL. Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `backImage` | `string` | No | — | Optional rear document image for two-sided IDs. |
| `documentType` | `string` | No | — | Specify the document type (e.g. `CC`, `DRCC`, `DNI`) so the AI validates and extracts without guessing. |
| `template` | `string` | No | — | Optional 24-hex Scan Prompt Template ObjectId created via `POST /v2/ocr/scan-prompt/template`. |
| `cropFace` | `boolean` | No | `false` | Pass `true` to crop the portrait face out of the document. |

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "cropFace": true,
  "documentType": "DNI"
}
```

### Sample Responses

#### 200 OK

Extracted structured fields and validation metadata.

```json
{
  "id": "xjicp",
  "data": {
    "__v": 0,
    "_id": "64d3ed6aed1c7d7ea391e617",
    "url": "https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1691610471704-image.jpeg",
    "type": "ocr",
    "client": "64404b1f9856cc8cebd762e7",
    "status": "ACTIVE_BUT_UNVERIFIED",
    "deleted": false,
    "createdAt": "2023-08-09T19:47:54.214Z",
    "updatedAt": "2023-08-09T19:47:54.214Z",
    "requires2FA": false,
    "documentType": "CUSTOM",
    "OCRExtraction": {
      "fullName": "Juan Miguel Rodríguez López",
      "lastName": "Rodríguez López",
      "firstName": "Juan Miguel",
      "documentNumber": "01101101 01100001"
    },
    "documentNumber": "01101101 01100001",
    "imageValidated": false,
    "validationMethod": "SCAN_GPT"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 9, 2023 7:47 PM"
  }
}
```

#### 404 Not Found

Document could not be extracted.

```json
{
  "message": "Document not found",
  "code": "DOCUMENT_NOT_FOUND"
}
```

#### 409 MissingParameter

Required image parameter missing.

```json
{
  "code": "MissingParameter",
  "message": "\"image\" is required"
}
```

## Features

1. **AI-Powered Document Type Extraction**: Automatically identifies the type of legal document.
2. **Precise data extraction**: Employs custom technology to extract relevant information with high accuracy.
3. **Flexible prompt templates**: Uses pre-designed system prompts for efficient out-of-the-box extraction. Also allows users to create custom templates to refine logic, adjust extracted fields, or enhance the process by adding/removing data points.

## Document match

When `documentType` is `CC` (Colombian cédula) or `DRCC` (Colombian driver's license), `OCRExtraction` includes `documentClassification`:

```json
"documentClassification": {
  "requestedDocumentType": "CC",
  "detectedDocumentType": "DRCC",
  "detectedDocumentName": "Licencia de Conducción",
  "isMatch": false,
  "confidence": 1,
  "reason": "El documento es una licencia de conducción del Ministerio de Transporte."
}
```

- `detectedDocumentType` is `CC`, `DRCC`, or `UNKNOWN`.
- `isMatch` is true only when the photo is the document you asked for.
- A driver's license sent as `CC` still returns HTTP 200, and `documentType` stays `CC`. `isMatch` is false. Refuse that photo in your app.
- A cédula sent as `DRCC` is the same in the other direction.
- A passport, a vehicle card (`TLCC`), or a classification that could not run is `UNKNOWN`, with `isMatch` false.

The same scan can continue into a SmartCheck from [SmartScan in Smart-Agent](https://ai.verifik.co/smart-enroll/smart-scan). The photo is read, and a check configured on that document type, such as the Colombian cédula lookup, can run from the number OCR extracted.

## Notes

- Use Base64 encoded images or direct URLs for the `image` parameter.
- The `cropFace` parameter helps improve accuracy by focusing on document content.
- Specify `documentType` when you know the document type for better results.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/ocr/scan-prompt
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `image`. Optional: `backImage`, `documentType`, `template`, `cropFace`.
