# Scan Studio

> The Scan Studio offers a seamless and efficient solution for extracting critical information from scanned documents through state-of-the-art Optical Character Recognition (OCR) technology. Powered by advanced OCR technology, the Scan Studio accurately extracts and interprets data from a wide variety of scanned documents, delivering the extracted information as structured OCR text accompanied by corresponding labels for easy integration and use.
> Canonical docs: https://docs.verifik.co/ocr-engines/scan-studio/

> **WARNING: Deprecated — Migrate to Scan Agent**
**Scan Studio is deprecated and replaced by [Scan Agent](/ocr-engines/scan-agent) (`POST /v2/ocr/scan-agent`).** New integrations should use **Scan Agent** for higher global document accuracy, native MRZ and Colombian PDF417 barcode cross-checks, and seamless SmartScan & Document Liveness integration.

### Endpoint

**POST** `https://api.verifik.co/v3/ocr/scan-studio`

Legacy Scan Studio OCR endpoint. For all new integrations, use Scan Agent (POST /v2/ocr/scan-agent).

- Deprecated — Use Scan Agent
- Normalized fields & confidence scores
- v2 deprecated (removal Nov 25, 2026)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Image in Base64 encoded format or an HTTPS URL where the document image is hosted. Example: `/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=`. |
| `documentType` | `string` | Yes | — | The document type to extract structured OCR fields from. Supported values: `CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`. Values: `CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`. |

### Example Request Body

```json
{
  "image": "/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=",
  "documentType": "CCVE"
}
```

### Sample Responses

#### 200 OK (v3)

Structured v3 OCR extraction with normalized values, bounding polygons, and per-field confidence.

```json
{
  "data": {
    "age": "39",
    "client": "68f18d25aafc7dbd2a0bd416",
    "country": "Venezuela",
    "documentCategory": "ID",
    "documentNumber": "18.016.774",
    "documentType": "CCVE",
    "firstNameMatchPercentage": 0,
    "fullNameMatchPercentage": 0,
    "gender": "Male",
    "imageValidated": false,
    "infoValidationSupported": true,
    "inputMethod": "NOT_SET",
    "lastNameMatchPercentage": 0,
    "namesMatch": false,
    "nationality": "VENEZOLANO",
    "OCRExtraction": {
      "details": {
        "fields": [
          {
            "id": "0",
            "type": "civilStatus",
            "mentionText": "SOLTERO",
            "confidence": 0.999997,
            "textAnchor": {
              "textSegments": [
                {
                  "startIndex": "167",
                  "endIndex": "174"
                }
              ]
            },
            "pageAnchor": {
              "pageRefs": [
                {
                  "boundingPoly": {
                    "normalizedVertices": [
                      {
                        "x": 0.45555556,
                        "y": 0.57798165
                      },
                      {
                        "x": 0.54444444,
                        "y": 0.57798165
                      },
                      {
                        "x": 0.54444444,
                        "y": 0.603211
                      },
                      {
                        "x": 0.45555556,
                        "y": 0.603211
                      }
                    ]
                  }
                }
              ]
            }
          },
          {
            "id": "1",
            "type": "dateOfBirth",
            "mentionText": "15/02/1986",
            "confidence": 0.9999982,
            "normalizedValue": {
              "text": "1986-02-15",
              "dateValue": {
                "year": 1986,
                "month": 2,
                "day": 15
              }
            }
          },
          {
            "id": "2",
            "type": "documentNumber",
            "mentionText": "18.016.774",
            "confidence": 0.99998796
          },
          {
            "id": "5",
            "type": "firstName",
            "mentionText": "JOSE DEL CARMEN",
            "confidence": 0.999974
          },
          {
            "id": "8",
            "type": "lastName",
            "mentionText": "TOVAR RATTIA",
            "confidence": 0.99997365
          },
          {
            "id": "9",
            "type": "nationality",
            "mentionText": "VENEZOLANO",
            "confidence": 0.9999981
          }
        ]
      },
      "documentType": "CCVE",
      "civilStatus": "SOLTERO",
      "gender": "Male",
      "dateOfBirth": "15/02/1986",
      "age": 39,
      "documentNumber": "18.016.774",
      "expeditionDate": "22/02/2023",
      "expireDate": "02/2033",
      "firstName": "JOSE DEL CARMEN",
      "fullName": "JOSE DEL CARMEN TOVAR RATTIA",
      "issuingOffice": "117",
      "lastName": "TOVAR RATTIA",
      "nationality": "VENEZOLANO",
      "country": "Venezuela",
      "category": "ID"
    },
    "requiresBackSide": false,
    "scoreValidated": false,
    "status": "ACTIVE_BUT_UNVERIFIED",
    "type": "ocr",
    "url": "https://cdn.verifik.co/ocr/68f18d25aafc7dbd2a0bd416/1761260917592-png",
    "validationMethod": "SCAN_STUDIO",
    "_id": "68fab57f46bb6a2e90510c8b",
    "updatedAt": "2025-10-23T23:08:47.863Z",
    "createdAt": "2025-10-23T23:08:47.863Z",
    "__v": 0
  },
  "signature": {
    "dateTime": "October 23, 2025 11:08 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "GR48F"
}
```

#### 400 Invalid Request

Malformed request payload or unreadable image.

```json
{
  "error": "Invalid request"
}
```

#### 409 Invalid Document Type

documentType is missing or not in the supported enum list.

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,RUT,PA,ENSAPA,DNI,CCVE,RIFVE,TLCC]"
}
```

> **WARNING: Deprecation Notice**
**Version 2 of the Scan Studio API is deprecated and will be removed on November 25, 2026.** Please migrate to the new v3 endpoint (`POST https://api.verifik.co/v3/ocr/scan-studio`) for continued support and enhanced features.

## Key Differences Between v2 and v3

| Feature | Version 2 | Version 3 |
|---------|-----------|-----------|
| **Field Structure** | Fields organized in `fields` object with `kind`, `value`, `content`, `confidence` | Fields organized as array with `type`, `mentionText`, `confidence`, `textAnchor`, `pageAnchor` |
| **Bounding Regions** | Uses `polygon` coordinates with absolute pixel values | Uses `normalizedVertices` with relative coordinates (0–1) |
| **Confidence Scores** | Single confidence per field | Enhanced confidence scoring with more precision |
| **Additional Fields** | Basic document fields | Additional fields like `country`, `documentCategory`, `nationality` |
| **Normalized Values** | Raw extracted text only | Includes `normalizedValue` for dates and other structured data |
| **Response Structure** | Includes `age`, `gender` fields | Also includes `age`, `gender` fields plus `country`, `documentCategory` |
| **Field Identification** | Uses field names as keys | Uses `id` and `type` for better field identification |

### Migration Benefits

- **Enhanced Accuracy**: Improved OCR accuracy with better confidence scoring
- **Better Structure**: More organized field data with normalized coordinates
- **Additional Data**: More comprehensive document information extraction
- **Future-Proof**: Active development and support for v3

### Features

- **Pre-trained Models**: Leverages pre-trained models developed by Verifik for exceptional performance
- **High Accuracy**: Superior accuracy in data extraction with confidence scores for each field
- **Structured Data**: Returns organized field data with bounding regions and confidence levels
- **Multiple Document Types**: Supports various government-issued IDs and documents
- **Validation Process**: All extracted information undergoes rigorous validation and verification
- The `cropFace` parameter helps improve accuracy by focusing on document content.

### Examples of IDs

- [Colombian ID Card](https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1690232072151-image.jpeg)
- [Mexico INE](https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1690301869522-image.png)

---

## Version 2 (Deprecated)

> **DANGER: Deprecated**
**This version is deprecated and will be removed on November 25, 2026.** Please migrate to v3 for continued support.

View Legacy Version 2 Endpoint Reference (POST /v2/ocr/scan-studio)

**Endpoint:** `POST https://api.verifik.co/v2/ocr/scan-studio`

The legacy v2 endpoint accepts the same `image` and `documentType` (`CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`) parameters and returns `OCRExtraction.details.fields` keyed by field name along with a `deprecation` notice object pointing to `https://api.verifik.co/v3/ocr/scan-studio`.

#### Node.js (v2)

```javascript
const response = await fetch("https://api.verifik.co/v2/ocr/scan-studio", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
  body: JSON.stringify({
    image: "/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=",
    documentType: "CC",
  }),
});
console.log(await response.json());
```

#### 200 Response (v2)

```json
{
  "data": {
    "age": "39",
    "client": "68f18d25aafc7dbd2a0bd416",
    "documentCategory": "Unknown",
    "documentNumber": "18.016.774",
    "documentType": "CCVE",
    "gender": "Male",
    "nationality": "VENEZOLANO",
    "OCRExtraction": {
      "details": {
        "docType": "VE",
        "confidence": 0.987,
        "fields": {
          "documentNumber": { "kind": "string", "value": "18.016.774", "confidence": 0.941 },
          "lastName": { "kind": "string", "value": "TOVAR RATTIA", "confidence": 0.92 },
          "firstName": { "kind": "string", "value": "JOSE DEL CARMEN", "confidence": 0.915 }
        }
      },
      "documentNumber": "18.016.774",
      "lastName": "TOVAR RATTIA",
      "firstName": "JOSE DEL CARMEN",
      "fullName": "JOSE DEL CARMEN TOVAR RATTIA"
    },
    "status": "ACTIVE_BUT_UNVERIFIED",
    "type": "ocr",
    "validationMethod": "SCAN_STUDIO",
    "_id": "68fab14516e502ba73138dd9"
  },
  "signature": {
    "dateTime": "October 23, 2025 10:50 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "5G4EJ",
  "deprecation": {
    "message": "This endpoint is deprecated. Please use the new endpoint instead.",
    "code": "DEPRECATED",
    "details": {
      "documentation": "https://docs.verifik.co/ocr-engines/scan-studio",
      "endpoint": "https://api.verifik.co/v2/ocr/scan-studio",
      "replacement": "https://api.verifik.co/v3/ocr/scan-studio"
    }
  }
}
```

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v3/ocr/scan-studio
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body params: `image` (Base64 string or HTTPS URL), `documentType` (`CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`).
