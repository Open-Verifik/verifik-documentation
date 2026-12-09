# Listar proyectos

> Recupera todos los proyectos del usuario autenticado
> Canonical docs: https://docs.verifik.co/verifik-es/resources/proyectos/listar-todos-los-proyectos/

### Endpoint

**GET** `https://api.verifik.co/v3/projects`

Recupera una lista paginada de todos los proyectos asociados al usuario autenticado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `integer` | No | — | Número de página (defecto: 1) |
| `limit` | `integer` | No | — | Elementos por página (defecto: 10, máx: 100) |
| `likename` | `string` | No | — | Búsqueda por nombre de proyecto |
| `wherestatus` | `string` | No | — | Filtra por estado (draft, active, paused) |
| `wheretarget` | `string` | No | — | Filtra por objetivo (personal, business) |
| `wherecreatedAt` | `string` | No | — | Filtra por fecha (ISO 8601) |
| `instatus` | `array` | No | — | Filtra por múltiples estados (["active", "paused"]) |

### Example Query

```json
{
  "page": 1,
  "limit": 10
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "64a1b2c3d4e5f6789012345",
      "name": "My KYC Project",
      "identifier": "my-kyc-project",
      "contactEmail": "admin@example.com",
      "privacyUrl": "https://example.com/privacy",
      "termsAndConditionsUrl": "https://example.com/terms",
      "status": "active",
      "currentStep": 6,
      "lastStep": 6,
      "demoMode": false,
      "allowedCountries": [
        "United States",
        "Canada"
      ],
      "dataProtection": {
        "name": "John Doe",
        "email": "dpo@example.com",
        "address": "123 Main St",
        "address2": "Suite 100",
        "city": "New York",
        "country": "United States",
        "postalCode": "10001"
      },
      "branding": {
        "backgroundColor": "#01236D",
        "buttonColor": "#B2BDD3",
        "buttonTextColor": "#FFFFFF",
        "textColor": "#8091B6",
        "titleColor": "#000000",
        "logo": "https://example.com/logo.png",
        "image": "https://example.com/hero-image.png",
        "imageBackgroundColor": "white",
        "backgroundImage": null,
        "backgroundImageColor": ""
      },
      "projectFlows": [
        {
          "_id": "64a1b2c3d4e5f6789012346",
          "type": "onboarding",
          "target": "personal",
          "status": "active",
          "version": 3,
          "redirectUrl": "https://example.com/success",
          "webhookUrl": "https://example.com/webhook",
          "signUpForm": {
            "fullName": true,
            "fullNameStyle": "separate",
            "email": true,
            "emailGateway": "mailgun",
            "phone": true,
            "phoneGateway": "whatsapp",
            "countryCode": "US",
            "showTermsAndConditions": true,
            "showPrivacyNotice": true,
            "allowAdditionalFields": false,
            "additionalFields": []
          },
          "documents": {
            "attemptLimit": 3,
            "criminalHistoryVerification": true,
            "informationVerification": true,
            "screening": true,
            "verificationMethods": [
              "SCAN_PROMPT"
            ],
            "documentTypes": [
              {
                "country": "United States",
                "configurations": [
                  {
                    "active": true,
                    "documentCategory": "government_id",
                    "documentTemplates": []
                  }
                ]
              }
            ]
          },
          "liveness": {
            "attemptLimit": 3,
            "minScore": 0.65,
            "searchMinScore": 0.8,
            "searchMode": "FAST"
          },
          "steps": {
            "document": "mandatory",
            "liveness": "mandatory"
          },
          "integrations": {
            "redirectUrl": "https://example.com/success",
            "webhook": "64a1b2c3d4e5f6789012347",
            "source": "NONE",
            "strategy": "none",
            "apiUrl": "",
            "apiTestType": "email",
            "apiTestValue": ""
          }
        }
      ],
      "version": 2,
      "createdAt": "2023-07-01T10:00:00.000Z",
      "updatedAt": "2023-07-01T15:30:00.000Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "Invalid parameter: limit must be between 1 and 100",
  "code": "MissingParameter"
}
```

### Notas

- Paginación: usa `page` y `limit`. Máximo 100 por página.
- Filtrado: combina parámetros (ej. `?where_status=active&like_name=kyc`).
- Búsqueda: `like_name` hace búsqueda insensible a mayúsculas.
- Múltiples estados: `in_status[]=active&in_status[]=paused`.
- Metadatos: `total`, `limit`, `page`, `pages`.
- Flujos: cada proyecto incluye su arreglo `projectFlows`.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v3/projects
```

- Query params: `page`, `limit`, `likename`, `wherestatus`, `wheretarget`, `wherecreatedAt`, `instatus`
