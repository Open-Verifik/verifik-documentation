# Smart Scan

> OCR technology for document scanning and text extraction
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-scan/

**OCR** stands for **Optical Character Recognition**. It is a technology that converts different types of documents, such as scanned paper documents, PDF files, or images captured by a digital camera, into editable and searchable data. The primary purpose of OCR is to recognize and extract text from these non-editable formats so that it can be electronically stored, manipulated, and searched.

## Overview

Smart Scan provides powerful OCR (Optical Character Recognition) solutions that transform documents into digital, searchable, and editable content. Our advanced technology supports global document types and offers flexible extraction methods to meet your specific needs.

> **TIP: Pair OCR with Document Liveness**
Before extracting fields or running government database checks, validate that the submitted ID photo is a real physical document—not a screen replay, photocopy, swapped portrait, or digitally edited image—using [Document Liveness](/resources/document-liveness).

## Key Features

        <h3>🔍 High Accuracy</h3>

        Advanced OCR technology with high precision text recognition and extraction capabilities.

        <h3>🌍 Global Support</h3>

        Process documents from any country with support for multiple languages and document formats.

        <h3>⚡ Real-time Processing</h3>

        Fast document processing with real-time text extraction and immediate results.

        <h3>🎯 Flexible Extraction</h3>

        Choose between prompt-based or trained model extraction methods based on your needs.

        <h3>📊 Unlimited Fields</h3>

        Extract unlimited fields from documents without restrictions on data points.

        <h3>🔧 Easy Integration</h3>

        Simple API integration with comprehensive documentation and developer support.

---

## How OCR Works

Here's how OCR typically works:

      <h3>1. Image Acquisition</h3>
      The process begins with capturing the document or image using a scanner, camera, or other imaging devices.

      <h3>2. Preprocessing</h3>
      Before OCR can be applied, the captured image is preprocessed to enhance its quality. This may involve tasks like noise reduction, contrast adjustment, and image straightening to ensure optimal recognition accuracy.

      <h3>3. Text Recognition</h3>
      OCR software analyzes the preprocessed image and attempts to identify patterns and shapes that correspond to individual characters. It compares these patterns to a vast database of known characters and fonts.

      <h3>4. Character Identification</h3>
      The OCR software then matches the recognized patterns with the closest matches in its database and identifies the characters.

      <h3>5. Text Output</h3>
      Once the characters are identified, the OCR software reconstructs the recognized characters into editable and searchable text. This output can be saved in various formats like plain text, Word documents, or PDFs with embedded text.

OCR technology has become an essential tool for digitizing large volumes of printed documents, automating data entry processes, and enabling text-based searches within scanned documents. It is widely used in industries like finance, healthcare, legal, and administrative sectors to improve efficiency and accessibility of information.

---

## Verifik OCR Solutions

        <h3>📝 Scan Prompt</h3>

        Test our **ScanPrompt** API with any document you have. Perfect for flexible, prompt-based text extraction.
        [Learn More](/ocr-engines/scan-prompt)

        <h3>🎨 Scan Studio</h3>

        Test our ScanStudio API with the trained models we have. Ideal for high-accuracy, specialized document processing.
        [Learn More](/ocr-engines/scan-studio)

        <h3>🤖 Scan Agent</h3>

        Project-flow OCR for SmartScan, including optional **Colombian cédula PDF417 barcode** validation on rear captures.
        [Learn More](/ocr-engines/scan-agent)

### OCR Solutions Interface

![Verifik OCR Solutions Interface](/img/smartscan/verifik-ocr-solutions-1.png)

![Verifik OCR Solutions Features](/img/smartscan/verifik-ocr-solutions-2.png)

---

## Service Comparison

In the following table you will find some considerations of each service, this will help you to make a choice in which specific service it's right for you and your project:

<table>
<thead>
<tr>
<th>Properties</th>
<th>**SCANPROMPT**</th>
<th>**SCANSTUDIO**</th>
</tr>
</thead>
<tbody>
<tr>
<td>**Accuracy**</td>
<td>Medium</td>
<td>High</td>
</tr>
<tr>
<td>**Number of Scan fields**</td>
<td>Unlimited Fields</td>
<td>Unlimited Fields</td>
</tr>
<tr>
<td>**Prompt compatible**</td>
<td>✓</td>
<td>✗</td>
</tr>
<tr>
<td>**Training required from Verifik Team**</td>
<td>✗</td>
<td>✓</td>
</tr>
<tr>
<td>**No-code Solution**</td>
<td>✗</td>
<td>✗</td>
</tr>
<tr>
<td>**Supported Documents**</td>
<td>Global</td>
<td>Global (Need training)</td>
</tr>
</tbody>
</table>

### Choosing the Right Service

        <h3>🎯 Choose Scan Prompt When:</h3>

        <ul>
          <li>You need flexibility in text extraction</li>
          <li>You want to use custom prompts</li>
          <li>You're working with diverse document types</li>
          <li>You need quick setup without training</li>
          <li>Medium accuracy is acceptable for your use case</li>
        </ul>

        <h3>🎨 Choose Scan Studio When:</h3>

        <ul>
          <li>You need high accuracy extraction</li>
          <li>You're working with specific document types</li>
          <li>You can invest time in model training</li>
          <li>You have consistent document formats</li>
          <li>Accuracy is critical for your application</li>
        </ul>

---

## Getting Started

### Authentication

All API requests require a valid JWT token. Include the token in the Authorization header:

```bash
Authorization: Bearer <your_jwt_token>
```

### Base URL

```bash
https://api.verifik.co/v2/scan
```

---

## API Endpoints

### Scan Prompt

#### Extract Text with Prompt

```http
POST /prompt/extract
Content-Type: application/json
Authorization: Bearer <your_jwt_token>

{
  "document": "base64_encoded_image",
  "prompt": "Extract all text from this document",
  "fields": ["name", "date", "amount"]
}
```

**Use Cases:**
- Flexible text extraction with custom prompts
- Quick setup for diverse document types
- Dynamic field extraction based on prompts

### Scan Studio

#### Extract Text with Trained Model

```http
POST /studio/extract
Content-Type: application/json
Authorization: Bearer <your_jwt_token>

{
  "document": "base64_encoded_image",
  "model_id": "your_trained_model_id",
  "confidence_threshold": 0.8
}
```

**Use Cases:**
- High-accuracy extraction for specific document types
- Consistent results for standardized documents
- Production-ready applications requiring reliability

---

## Response Format

All API responses follow a consistent format:

### Success Response

```json
{
  "success": true,
  "data": {
    "extractedText": "Complete extracted text content",
    "confidence": 0.95,
    "fields": {
      "name": "John Doe",
      "date": "2024-01-15",
      "amount": "$1,250.00"
    },
    "processing_time": "2.3s",
    "model_used": "scan-prompt-v1"
  },
  "message": "Text extraction completed successfully"
}
```

### Error Response

```json
{
  "success": false,
  "error": "Invalid document format",
  "code": "INVALID_DOCUMENT",
  "details": {
    "supported_formats": ["jpg", "png", "pdf"]
  }
}
```

---

## Best Practices

### Document Preparation

1. **Image Quality**: Ensure documents are clear, well-lit, and high resolution
2. **Format Support**: Use supported formats (JPG, PNG, PDF) for optimal results
3. **Document Orientation**: Ensure documents are properly oriented before processing
4. **File Size**: Keep file sizes reasonable (under 10MB) for faster processing

### API Usage

1. **Batch Processing**: Process multiple documents in batches for efficiency
2. **Error Handling**: Implement proper error handling for failed extractions
3. **Confidence Thresholds**: Set appropriate confidence thresholds based on your needs
4. **Rate Limiting**: Respect API rate limits to avoid service interruptions

### Security

1. **Data Privacy**: Ensure sensitive documents are handled securely
2. **Token Management**: Keep JWT tokens secure and rotate them regularly
3. **HTTPS Only**: Always use HTTPS for API communications
4. **Data Retention**: Implement proper data retention policies

---

## Rate Limits

- **Scan Prompt**: 50 requests per minute
- **Scan Studio**: 30 requests per minute

> **TIP: Pro Tip**
Start with Scan Prompt for quick testing and prototyping, then move to Scan Studio for production applications requiring high accuracy.

> **WARNING: Important**
Always test your OCR implementation with sample documents before deploying to production to ensure accuracy meets your requirements.

---

## Support

For technical support and API documentation, contact our support team or visit our developer portal.

---

## Use Cases

### Financial Services
- **Invoice Processing**: Extract data from invoices for automated accounting
- **Bank Statement Analysis**: Process bank statements for financial analysis
- **Receipt Digitization**: Convert paper receipts to digital records

### Healthcare
- **Medical Records**: Digitize patient records and forms
- **Insurance Claims**: Process insurance claim documents
- **Prescription Processing**: Extract information from prescription forms

### Legal
- **Contract Analysis**: Extract key terms and dates from legal documents
- **Court Documents**: Process legal filings and court records
- **Compliance Forms**: Digitize regulatory compliance documents

### Administrative
- **Form Processing**: Extract data from various administrative forms
- **Document Archiving**: Convert paper documents to searchable digital files
- **Data Entry Automation**: Reduce manual data entry with automated extraction

---

> **TIP: Getting Started**
Ready to start using Smart Scan? Check out our [Scan Prompt API](/ocr-engines/scan-prompt), [Scan Studio API](/ocr-engines/scan-studio), and [Scan Agent API](/ocr-engines/scan-agent) (including [Colombian cédula barcode validation](/ocr-engines/scan-agent#colombian-barcode-validation)) to get started quickly.
