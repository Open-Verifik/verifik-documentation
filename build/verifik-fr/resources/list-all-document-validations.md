# Lister toutes les validations de documents

> Récupérer la liste de toutes les validations de documents, avec filtrage et pagination facultatifs
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/list-all-document-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/document-validations`

Récupérez une liste paginée et filtrable des validations de documents appartenant à votre client authentifié : filtrez par status, documentType, validationMethod, type ou inputMethod, et développez les entités associées.

- Lecture gratuite (0 crédit)
- Pagination et filtres

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | Numéro de page (à partir de `1`). |
| `perPage` | `number` | No | `25` | Nombre d'éléments par page. Example: `10`. |
| `populates[]` | `string[]` | No | — | Entités associées à développer. Values: `appRegistration`, `projectFlow`. |
| `where_status` | `string` | No | — | Filtrer par statut de validation. Values: `ASSESSING`, `ACTIVE`, `FAILED`, `NEEDS_MANUAL_VERIFICATION`, `NOT_FOUND`, `EXPIRED`, `ACTIVE_BUT_UNVERIFIED`. Example: `ACTIVE`. |
| `where_documentType` | `string` | No | — | Filtrer par type de document (par ex. `CC`, `driver_license`, `passport`). |
| `where_validationMethod` | `string` | No | — | Filtrer par méthode d'extraction ou de validation. Values: `MANUAL`, `OCR`, `SCAN_PROMPT`, `SCAN_STUDIO`, `SCAN_AGENT`. Example: `OCR`. |
| `where_type` | `string` | No | — | Filtrer par type de flux. Values: `validation`, `login`, `signup`, `ocr`, `demo`. |
| `where_inputMethod` | `string` | No | — | Filtrer par mode de capture. Values: `CAMERA`, `FILE_UPLOAD`, `NOT_SET`. |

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

Liste paginée des validations de documents.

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

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/document-validations
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres de requête : `page`, `perPage`, `populates[]`, `where_status`, `where_documentType`, `where_validationMethod`, `where_type`, `where_inputMethod`.
