# Listar todas as validações de documentos

> Obtenha uma lista de todas as validações de documentos, com filtragem e paginação opcionais
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-document-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/document-validations`

Obtenha uma lista paginada e filtrável das validações de documentos do seu cliente autenticado: filtre por status, documentType, validationMethod, type ou inputMethod e popule entidades relacionadas.

- Consulta gratuita (0 créditos)
- Com paginação e filtros

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | Número da página (começa em `1`). |
| `perPage` | `number` | No | `25` | Número de itens por página. Example: `10`. |
| `populates[]` | `string[]` | No | — | Entidades relacionadas a expandir. Values: `appRegistration`, `projectFlow`. |
| `where_status` | `string` | No | — | Filtrar por status da validação. Values: `ASSESSING`, `ACTIVE`, `FAILED`, `NEEDS_MANUAL_VERIFICATION`, `NOT_FOUND`, `EXPIRED`, `ACTIVE_BUT_UNVERIFIED`. Example: `ACTIVE`. |
| `where_documentType` | `string` | No | — | Filtrar por tipo de documento (ex.: `CC`, `driver_license`, `passport`). |
| `where_validationMethod` | `string` | No | — | Filtrar por método de extração/validação. Values: `MANUAL`, `OCR`, `SCAN_PROMPT`, `SCAN_STUDIO`, `SCAN_AGENT`. Example: `OCR`. |
| `where_type` | `string` | No | — | Filtrar por tipo de fluxo de trabalho. Values: `validation`, `login`, `signup`, `ocr`, `demo`. |
| `where_inputMethod` | `string` | No | — | Filtrar por método de captura. Values: `CAMERA`, `FILE_UPLOAD`, `NOT_SET`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_status": "ACTIVE",
  "where_documentType": "driver_license",
  "where_validationMethod": "OCR"
}
```

### Sample Responses

#### 200 OK

Lista paginada de registros de validação de documentos.

```json
{
  "data": [
    {
      "_id": "document_validation_123456789",
      "documentType": "driver_license",
      "status": "ACTIVE",
      "validationMethod": "OCR",
      "country": "US",
      "documentData": {
        "firstName": "John",
        "lastName": "Doe",
        "documentNumber": "123456789"
      },
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 400 Invalid Params

```json
{
  "error": "Invalid query parameters",
  "message": "INVALID_PARAMETERS"
}
```

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/document-validations
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros de consulta: `page`, `perPage`, `populates[]`, `where_status`, `where_documentType`, `where_validationMethod`, `where_type`, `where_inputMethod`.
